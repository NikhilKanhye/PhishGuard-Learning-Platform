"""Secure first-admin creation. Run locally: python create_admin.py"""
import getpass
import re
from werkzeug.security import generate_password_hash
from mysql.connector import IntegrityError
from app import db_connection

# Validates administrator details and creates the account.
if __name__ == '__main__':
    name = input('Administrator full name: ').strip()
    email = input('Administrator email: ').strip().lower()
    password = getpass.getpass('Administrator password (12+ characters): ')
    confirmation = getpass.getpass('Confirm password: ')
    if not (2 <= len(name) <= 120 and re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+', email)
            and 12 <= len(password) <= 128 and password == confirmation):
        raise SystemExit('Invalid details or passwords do not match.')
    conn = db_connection()
    try:
        cur = conn.cursor()
        cur.execute('INSERT INTO users (full_name,email,password_hash,role) VALUES (%s,%s,%s,%s)',
                    (name,email,generate_password_hash(password),'admin'))
        conn.commit()
        print('Administrator created successfully. No credentials were written to files.')
    except IntegrityError:
        conn.rollback()
        print('Account already exists. No changes made.')
    finally: conn.close()
