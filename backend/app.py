"""Sprint 1 authentication/security API. No phishing campaign functionality yet."""
import os
import secrets
import hashlib
import smtplib
from email.message import EmailMessage
from datetime import datetime, timezone
import re
from datetime import timedelta
from functools import wraps
from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, get_jwt, get_jwt_identity, jwt_required
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv
import mysql.connector
from mysql.connector import IntegrityError

load_dotenv()
EMAIL_RE = re.compile(r'^[^\s@]+@[^\s@]+\.[^\s@]+$')

# Opens a MySQL database connection.
def db_connection():
    return mysql.connector.connect(host=os.getenv('MYSQL_HOST', 'localhost'), port=int(os.getenv('MYSQL_PORT', '3306')),
        user=os.getenv('MYSQL_USER', 'root'), password=os.getenv('MYSQL_PASSWORD', ''),
        database=os.getenv('MYSQL_DATABASE', 'spatp'))

# Initialises Flask and registers API routes.
def create_app(test_config=None):
    app = Flask(__name__)
    app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', '')
    app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=2)
    if test_config: app.config.update(test_config)
    if not app.config['JWT_SECRET_KEY'] or app.config['JWT_SECRET_KEY'] == 'REPLACE_WITH_LONG_RANDOM_SECRET':
        raise RuntimeError('Set a strong JWT_SECRET_KEY in backend/.env')
    CORS(app, origins=list({os.getenv('FRONTEND_ORIGIN', 'http://localhost:5173'), 'http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:3000', 'http://127.0.0.1:3000'}), supports_credentials=False)
    jwt = JWTManager(app)

    # Checks whether a token has been revoked.
    @jwt.token_in_blocklist_loader
    def is_revoked(jwt_header, jwt_payload):
        conn = db_connection()
        try:
            cur = conn.cursor()
            cur.execute('SELECT 1 FROM revoked_tokens WHERE jti=%s', (jwt_payload['jti'],))
            return cur.fetchone() is not None
        finally: conn.close()

    # Adds security headers to responses.
    @app.after_request
    def security_headers(response):
        response.headers['X-Content-Type-Options'] = 'nosniff'
        response.headers['X-Frame-Options'] = 'DENY'
        response.headers['Cache-Control'] = 'no-store'
        return response

    # Retrieves a user by ID.
    def user_from_db(user_id):
        conn = db_connection()
        try:
            cur = conn.cursor(dictionary=True)
            cur.execute('SELECT id,full_name,email,role FROM users WHERE id=%s', (user_id,))
            return cur.fetchone()
        finally: conn.close()

    # Restricts an endpoint to administrators.
    def admin_only(fn):
        # Checks the current user’s administrator role.
        @wraps(fn)
        @jwt_required()
        def wrapper(*args, **kwargs):
            user = user_from_db(get_jwt_identity())
            if not user or user['role'] != 'admin':
                return jsonify(error='Administrator access required'), 403
            return fn(*args, **kwargs)
        return wrapper

    # Returns the API health status.
    @app.get('/api/health')
    def health(): return jsonify(status='ok')

    # Validates and creates an employee account.
    @app.post('/api/auth/register')
    def register():
        data = request.get_json(silent=True)
        if not isinstance(data, dict): return jsonify(error='Valid JSON object required'), 400
        name, email, password = data.get('full_name'), data.get('email'), data.get('password')
        if not isinstance(name, str) or not 2 <= len(name.strip()) <= 120:
            return jsonify(error='Full name must be 2–120 characters'), 400
        if not isinstance(email, str) or len(email) > 254 or not EMAIL_RE.fullmatch(email.strip()):
            return jsonify(error='Valid email required'), 400
        if not isinstance(password, str) or len(password) < 12 or len(password) > 128:
            return jsonify(error='Password must contain 12–128 characters'), 400
        conn = db_connection()
        try:
            cur = conn.cursor()
            cur.execute('INSERT INTO users (full_name,email,password_hash,role) VALUES (%s,%s,%s,%s)',
                        (name.strip(), email.strip().lower(), generate_password_hash(password), 'employee'))
            conn.commit()
            return jsonify(message='Registration successful'), 201
        except IntegrityError:
            conn.rollback()
            return jsonify(error='Email already registered'), 409
        finally: conn.close()

    # Checks credentials and issues an access token.
    @app.post('/api/auth/login')
    def login():
        data = request.get_json(silent=True)
        if not isinstance(data, dict): return jsonify(error='Valid JSON object required'), 400
        email, password = data.get('email'), data.get('password')
        if not isinstance(email, str) or not isinstance(password, str):
            return jsonify(error='Email and password required'), 400
        conn = db_connection()
        try:
            cur = conn.cursor(dictionary=True)
            cur.execute('SELECT id,full_name,email,password_hash,role FROM users WHERE email=%s', (email.strip().lower(),))
            user = cur.fetchone()
        finally: conn.close()
        if not user or not check_password_hash(user['password_hash'], password):
            return jsonify(error='Invalid email or password'), 401
        token = create_access_token(identity=str(user['id']), additional_claims={'role': user['role']})
        return jsonify(access_token=token, user={k:user[k] for k in ('id','full_name','email','role')})

    # Returns the authenticated user.
    @app.get('/api/auth/me')
    @jwt_required()
    def me():
        user = user_from_db(get_jwt_identity())
        if not user: return jsonify(error='User not found'), 401
        return jsonify(user=user)

    # Returns administrator dashboard data.
    @app.get('/api/admin/dashboard')
    @admin_only
    def admin_dashboard():
        conn = db_connection()
        try:
            cur = conn.cursor()
            cur.execute('SELECT COUNT(*) FROM users')
            count = cur.fetchone()[0]
            return jsonify(total_users=count, message='Administrator dashboard')
        finally: conn.close()

    # Returns permitted training history.
    @app.get('/api/training-records/<int:user_id>')
    @jwt_required()
    def training_records(user_id):
        user = user_from_db(get_jwt_identity())
        if not user: return jsonify(error='User not found'), 401
        if user['id'] != user_id: return jsonify(error='Access denied'), 403
        conn = db_connection()
        try:
            cur = conn.cursor(dictionary=True)
            cur.execute('SELECT id,title,score,created_at FROM training_records WHERE user_id=%s ORDER BY id DESC', (user_id,))
            rows = cur.fetchall()
            for row in rows: row['created_at'] = row['created_at'].isoformat()
            return jsonify(records=rows)
        finally: conn.close()

    # Revokes the current access token.
    @app.post('/api/auth/logout')
    @jwt_required()
    def logout():
        conn = db_connection()
        try:
            cur = conn.cursor()
            cur.execute('INSERT IGNORE INTO revoked_tokens (jti) VALUES (%s)', (get_jwt()['jti'],))
            conn.commit()
        finally: conn.close()
        return jsonify(message='Session invalidated')

    # Training content is fictional and remains inside this local learning application.
    # Reads the JSON request body.
    def json_body():
        data = request.get_json(silent=True)
        if not isinstance(data, dict):
            raise ValueError('A JSON object is required')
        return data

    # Executes a database query and returns rows.
    def query_all(sql, args=()):
        conn = db_connection()
        try:
            cur = conn.cursor(dictionary=True)
            cur.execute(sql, args)
            rows = cur.fetchall()
            for row in rows:
                for key, value in row.items():
                    if hasattr(value, 'isoformat'): row[key] = value.isoformat()
            return rows
        finally: conn.close()

    # Executes a database write.
    def write(sql, args=()):
        conn = db_connection()
        try:
            cur = conn.cursor()
            cur.execute(sql, args)
            new_id = cur.lastrowid
            conn.commit()
            return new_id
        except Exception:
            conn.rollback()
            raise
        finally: conn.close()

    # Returns training scenarios.
    @app.get('/api/scenarios')
    @jwt_required()
    def scenarios():
        return jsonify(scenarios=query_all('SELECT id,title,sender,subject,body,category,lesson,created_at FROM scenarios ORDER BY id DESC'))

    # Returns awareness lessons.
    @app.get('/api/lessons')
    @jwt_required()
    def lessons():
        return jsonify(lessons=query_all('SELECT id,title,body FROM lessons ORDER BY id'))

    # Returns quiz questions without answers.
    @app.get('/api/quiz')
    @jwt_required()
    def quiz():
        # Never send correct answers to the client before submission.
        rows = query_all('SELECT q.id,q.scenario_id,q.question,s.title AS scenario_title,s.sender,s.subject,s.body FROM quiz_questions q JOIN scenarios s ON s.id=q.scenario_id ORDER BY q.id')
        for row in rows:
            row['choices'] = ['Phishing', 'Legitimate']
        return jsonify(questions=rows)

    # Scores quiz answers and saves the result.
    @app.post('/api/quiz/submit')
    @jwt_required()
    def submit_quiz():
        data = request.get_json(silent=True)
        if not isinstance(data, dict) or not isinstance(data.get('answers'), dict):
            return jsonify(error='Answers object required'), 400
        rows = query_all('SELECT q.id,q.correct_answer,q.explanation,s.title FROM quiz_questions q JOIN scenarios s ON q.scenario_id=s.id ORDER BY q.id')
        if not rows: return jsonify(error='No quiz questions available'), 409
        answers = data['answers']
        if set(answers) != {str(r['id']) for r in rows} or any(v not in ('Phishing','Legitimate') for v in answers.values()):
            return jsonify(error='Answer every question using the available choices'), 400
        details = [{'question_id':r['id'],'title':r['title'],'answer':answers[str(r['id'])], 'correct_answer':r['correct_answer'], 'correct':answers[str(r['id'])]==r['correct_answer'], 'explanation':r['explanation']} for r in rows]
        score = round(sum(int(d['correct']) for d in details)*100/len(rows))
        record_id = write('INSERT INTO training_records (user_id,title,score) VALUES (%s,%s,%s)', (int(get_jwt_identity()), 'Phishing Identification Quiz', score))
        return jsonify(record_id=record_id,score=score,details=details), 201

    # Returns employee dashboard statistics.
    @app.get('/api/dashboard/summary')
    @jwt_required()
    def employee_summary():
        uid = int(get_jwt_identity())
        rows = query_all('SELECT id,title,score,created_at FROM training_records WHERE user_id=%s ORDER BY id DESC', (uid,))
        total = len(rows)
        return jsonify(completed=total, average_score=round(sum(x['score'] for x in rows)/total,1) if total else 0, recent=rows[:5], recommendations=['Review the awareness lessons before your first quiz'] if not total else (['Review suspicious links and sender addresses'] if rows[0]['score']<80 else ['Great progress: continue practising new scenarios']))

    # Lists user accounts.
    @app.get('/api/admin/users')
    @admin_only
    def admin_users():
        return jsonify(users=query_all('SELECT id,full_name,email,role,created_at FROM users ORDER BY id DESC'))

    # Updates a user’s role.
    @app.patch('/api/admin/users/<int:uid>')
    @admin_only
    def change_user_role(uid):
        data=request.get_json(silent=True) or {}
        if data.get('role') not in ('employee','admin'): return jsonify(error='Invalid role'),400
        if uid==int(get_jwt_identity()) and data['role']!='admin': return jsonify(error='You cannot remove your own administrator role'),400
        if not query_all('SELECT id FROM users WHERE id=%s',(uid,)): return jsonify(error='User not found'),404
        write('UPDATE users SET role=%s WHERE id=%s',(data['role'],uid))
        return jsonify(message='Role updated')

    # Returns employee performance summaries.
    @app.get('/api/admin/reports')
    @admin_only
    def admin_reports():
        return jsonify(reports=query_all('SELECT u.id,u.full_name,u.email,COUNT(r.id) AS completed,COALESCE(ROUND(AVG(r.score),1),0) AS average_score FROM users u LEFT JOIN training_records r ON r.user_id=u.id GROUP BY u.id,u.full_name,u.email ORDER BY u.id'))

    # Returns detailed employee training results.
    @app.get('/api/admin/reports/<int:uid>')
    @admin_only
    def admin_employee_report(uid):
        employees = query_all(
            'SELECT u.id,u.full_name,u.email,COUNT(r.id) AS completed,'
            'COALESCE(ROUND(AVG(r.score),1),0) AS average_score '
            'FROM users u LEFT JOIN training_records r ON r.user_id=u.id '
            'WHERE u.id=%s GROUP BY u.id,u.full_name,u.email', (uid,))
        if not employees:
            return jsonify(error='Employee not found'), 404
        attempts = query_all(
            'SELECT id,title,score,created_at FROM training_records '
            'WHERE user_id=%s ORDER BY created_at DESC,id DESC', (uid,))
        return jsonify(employee=employees[0], attempts=attempts)

    # Lists manageable scenarios.
    @app.get('/api/admin/scenarios')
    @admin_only
    def admin_scenarios():
        return jsonify(scenarios=query_all('SELECT * FROM scenarios ORDER BY id DESC'))

    # Creates a training scenario.
    @app.post('/api/admin/scenarios')
    @admin_only
    def add_scenario():
        try:
            d=json_body()
            for k in ('title','sender','subject','body','category','lesson'):
                if not isinstance(d.get(k),str) or not d[k].strip() or len(d[k])>3000: return jsonify(error='All scenario fields are required (max 3000 characters)'),400
            sid=write('INSERT INTO scenarios (title,sender,subject,body,category,lesson) VALUES (%s,%s,%s,%s,%s,%s)',tuple(d[k].strip() for k in ('title','sender','subject','body','category','lesson')))
            return jsonify(id=sid,message='Scenario created'),201
        except ValueError as e:return jsonify(error=str(e)),400

    # Updates a training scenario.
    @app.put('/api/admin/scenarios/<int:sid>')
    @admin_only
    def edit_scenario(sid):
        try:
            d=json_body()
            for k in ('title','sender','subject','body','category','lesson'):
                if not isinstance(d.get(k),str) or not d[k].strip() or len(d[k])>3000:return jsonify(error='All fields are required (max 3000 characters)'),400
            if not query_all('SELECT id FROM scenarios WHERE id=%s',(sid,)):return jsonify(error='Scenario not found'),404
            write('UPDATE scenarios SET title=%s,sender=%s,subject=%s,body=%s,category=%s,lesson=%s WHERE id=%s',tuple(d[k].strip() for k in ('title','sender','subject','body','category','lesson'))+(sid,))
            return jsonify(message='Scenario updated')
        except ValueError as e:return jsonify(error=str(e)),400

    # Deletes a training scenario.
    @app.delete('/api/admin/scenarios/<int:sid>')
    @admin_only
    def delete_scenario(sid):
        if query_all('SELECT id FROM quiz_questions WHERE scenario_id=%s',(sid,)):
            return jsonify(error='Delete related quiz questions before deleting this scenario'),409
        write('DELETE FROM scenarios WHERE id=%s',(sid,))
        return jsonify(message='Scenario deleted')

    # Lists quiz questions.
    @app.get('/api/admin/questions')
    @admin_only
    def admin_questions():
        return jsonify(questions=query_all('SELECT q.*,s.title AS scenario_title FROM quiz_questions q JOIN scenarios s ON q.scenario_id=s.id ORDER BY q.id'))

    # Creates a quiz question.
    @app.post('/api/admin/questions')
    @admin_only
    def add_question():
        try:
            d=json_body()
            if d.get('correct_answer') not in ('Phishing','Legitimate') or not isinstance(d.get('question'),str) or not d['question'].strip() or not isinstance(d.get('explanation'),str) or not d['explanation'].strip():return jsonify(error='Valid question, correct answer and explanation required'),400
            sid=int(d.get('scenario_id',0))
            if not query_all('SELECT id FROM scenarios WHERE id=%s',(sid,)):return jsonify(error='Scenario not found'),404
            qid=write('INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation) VALUES (%s,%s,%s,%s)',(sid,d['question'].strip()[:500],d['correct_answer'],d['explanation'].strip()[:2000]))
            return jsonify(id=qid,message='Question created'),201
        except (ValueError,TypeError):return jsonify(error='Invalid question'),400

    # Deletes a quiz question.
    @app.delete('/api/admin/questions/<int:qid>')
    @admin_only
    def delete_question(qid):
        write('DELETE FROM quiz_questions WHERE id=%s',(qid,))
        return jsonify(message='Question deleted')

    # LOCAL DEMONSTRATION ONLY: no ownership verification. Never enable on a deployed host.
    # Checks whether local demo reset is enabled.
    def demo_reset_allowed():
        return (os.getenv('ENABLE_LOCAL_DEMO_PASSWORD_RESET', 'false').lower() == 'true'
                and request.remote_addr in ('127.0.0.1', '::1')
                and request.host.split(':')[0] in ('localhost', '127.0.0.1'))

    # Creates a local demo reset ticket.
    @app.post('/api/auth/password/demo/check')
    def demo_password_check():
        if not demo_reset_allowed():
            return jsonify(error='Local demonstration password reset is disabled'), 403
        d=request.get_json(silent=True) or {}
        email=d.get('email','')
        if not isinstance(email,str) or not EMAIL_RE.fullmatch(email.strip()):
            return jsonify(error='Enter a valid email address'),400
        rows=query_all('SELECT id FROM users WHERE email=%s',(email.strip().lower(),))
        if not rows:
            return jsonify(error='No registered account uses this email address'),404
        # Single-use, short-lived demo ticket; stored hashed in the existing reset-token table.
        token=secrets.token_urlsafe(32)
        digest=hashlib.sha256(token.encode()).hexdigest()
        write('INSERT INTO password_reset_tokens (user_id,token_hash,expires_at) VALUES (%s,%s,DATE_ADD(UTC_TIMESTAMP(),INTERVAL 5 MINUTE))',(rows[0]['id'],digest))
        return jsonify(message='Account found. Enter your new password.',demo_ticket=token)

    # Validates the demo ticket and updates the password.
    @app.post('/api/auth/password/demo/confirm')
    def demo_password_confirm():
        if not demo_reset_allowed():
            return jsonify(error='Local demonstration password reset is disabled'),403
        d=request.get_json(silent=True) or {}
        ticket=d.get('demo_ticket')
        new=d.get('new_password')
        confirm=d.get('confirm_password')
        if not isinstance(ticket,str) or not isinstance(new,str) or not 12<=len(new)<=128:
            return jsonify(error='A valid reset session and password of 12–128 characters are required'),400
        if new!=confirm:
            return jsonify(error='Passwords do not match'),400
        digest=hashlib.sha256(ticket.encode()).hexdigest()
        conn=db_connection()
        try:
            cur=conn.cursor(dictionary=True)
            cur.execute('SELECT id,user_id FROM password_reset_tokens WHERE token_hash=%s AND used_at IS NULL AND expires_at>UTC_TIMESTAMP() FOR UPDATE',(digest,))
            row=cur.fetchone()
            if not row:
                conn.rollback()
                return jsonify(error='Reset session expired. Start again.'),400
            cur.execute('UPDATE users SET password_hash=%s WHERE id=%s',(generate_password_hash(new),row['user_id']))
            cur.execute('UPDATE password_reset_tokens SET used_at=UTC_TIMESTAMP() WHERE user_id=%s AND used_at IS NULL',(row['user_id'],))
            conn.commit()
            return jsonify(message='Password updated. Please sign in.')
        except Exception:
            conn.rollback()
            raise
        finally:
            conn.close()

    # Handles a password recovery request.
    @app.post('/api/auth/password/forgot')
    def forgot_password():
        d=request.get_json(silent=True) or {}
        email=d.get('email','')
        if not isinstance(email,str) or not EMAIL_RE.fullmatch(email.strip()):
            return jsonify(error='Enter a valid email address'),400
        rows=query_all('SELECT id,email FROM users WHERE email=%s',(email.strip().lower(),))
        generic='If an account exists, password reset instructions have been sent.'
        if rows:
            token=secrets.token_urlsafe(32)
            digest=hashlib.sha256(token.encode()).hexdigest()
            uid=rows[0]['id']
            write('INSERT INTO password_reset_tokens (user_id,token_hash,expires_at) VALUES (%s,%s,DATE_ADD(UTC_TIMESTAMP(),INTERVAL 30 MINUTE))',(uid,digest))
            url=os.getenv('APP_PUBLIC_URL','http://localhost:3000').rstrip('/')+'/?reset_token='+token
            smtp_host=os.getenv('SMTP_HOST','')
            if smtp_host:
                msg=EmailMessage()
                msg['Subject']='PhishGuard password reset'
                msg['From']=os.getenv('SMTP_FROM',os.getenv('SMTP_USER',''))
                msg['To']=rows[0]['email']
                msg.set_content('A password reset was requested for your PhishGuard account.\n\n'+url+'\n\nThis link expires in 30 minutes. If you did not request it, ignore this email.')
                try:
                    with smtplib.SMTP(smtp_host,int(os.getenv('SMTP_PORT','587')),timeout=10) as smtp:
                        smtp.starttls()
                        smtp.login(os.getenv('SMTP_USER',''),os.getenv('SMTP_PASSWORD',''))
                        smtp.send_message(msg)
                except Exception:
                    app.logger.exception('Unable to deliver password reset email')
            elif os.getenv('ALLOW_DEV_RESET_LINK','false').lower()=='true':
                app.logger.warning('LOCAL DEVELOPMENT ONLY: password reset link for %s: %s',email,url)
        return jsonify(message=generic)

    # Validates a reset token and updates the password.
    @app.post('/api/auth/password/reset')
    def reset_password():
        d=request.get_json(silent=True) or {}
        token,new=d.get('token'),d.get('new_password')
        if not isinstance(token,str) or not isinstance(new,str) or not 12<=len(new)<=128:
            return jsonify(error='Valid reset link and password of 12–128 characters required'),400
        digest=hashlib.sha256(token.encode()).hexdigest()
        conn=db_connection()
        try:
            cur=conn.cursor(dictionary=True)
            cur.execute('SELECT id,user_id FROM password_reset_tokens WHERE token_hash=%s AND used_at IS NULL AND expires_at>UTC_TIMESTAMP() FOR UPDATE',(digest,))
            row=cur.fetchone()
            if not row:
                conn.rollback()
                return jsonify(error='This reset link is invalid or expired'),400
            cur.execute('UPDATE users SET password_hash=%s WHERE id=%s',(generate_password_hash(new),row['user_id']))
            cur.execute('UPDATE password_reset_tokens SET used_at=UTC_TIMESTAMP() WHERE user_id=%s AND used_at IS NULL',(row['user_id'],))
            conn.commit()
            return jsonify(message='Password reset successful. Please sign in.')
        except Exception:
            conn.rollback()
            raise
        finally:conn.close()

    # Changes the authenticated user’s password.
    @app.post('/api/auth/password/change')
    @jwt_required()
    def change_password():
        d=request.get_json(silent=True) or {}
        old,new=d.get('current_password'),d.get('new_password')
        if not isinstance(old,str) or not isinstance(new,str) or not 12<=len(new)<=128:return jsonify(error='Current password and a new password of 12–128 characters are required'),400
        uid=int(get_jwt_identity())
        rows=query_all('SELECT password_hash FROM users WHERE id=%s',(uid,))
        if not rows or not check_password_hash(rows[0]['password_hash'],old):return jsonify(error='Current password is incorrect'),403
        write('UPDATE users SET password_hash=%s WHERE id=%s',(generate_password_hash(new),uid))
        return jsonify(message='Password changed successfully')

    return app

if __name__ == '__main__':
    create_app().run(host='127.0.0.1', port=5000, debug=False)
