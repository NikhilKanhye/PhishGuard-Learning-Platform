PHISHGUARD LEARNING PLATFORM
Simulated Phishing Awareness Training Platform
============================================================
Module: SWE6011 - Agile Programming | Assignment 2
Student: Nikhil Kanhye | Student number: 2533968

APPLICATION INSTALLATION AND USER GUIDE
============================================================

CONTENTS
  1. Project overview
  2. Hardware and software requirements / software installation
  3. Application structure
  4. First-time installation (including XAMPP database import)
  5. Starting and stopping an already configured application
  6. Employee demonstration
  7. Administrator demonstration
  8. Password reset demonstration
  9. Troubleshooting
 10. Scope and limitations
 11. Packaging and maintenance

QUICK START (after installing the prerequisite software)
  Extract ZIP > Start Apache and MySQL in XAMPP > Open phpMyAdmin
  > Import backend/database.sql > Configure backend/.env
  > Install Python dependencies > Create administrator
  > Start Flask > Install npm dependencies > Start React
  > Open http://localhost:3000

Follow the full instructions below for the first installation.

1. PROJECT OVERVIEW
------------------------------------------------------------
PhishGuard is a web-based cybersecurity awareness training platform
for employees and administrators. It provides fictional phishing
scenarios, awareness lessons, quizzes, immediate feedback, training
progress tracking and administrative management. No real phishing
emails are sent. The application is intended for local coursework
demonstrations, not production deployment.

2. HARDWARE AND SOFTWARE REQUIREMENTS
------------------------------------------------------------
Recommended: Intel Core i5 or equivalent, 8 GB RAM, 20 GB free
storage, Windows 10/11, 1920 x 1080 display and internet access.
These are recommendations, not measured minimum requirements.

- Windows 10/11 (commands below use PowerShell).
- Python 3 with pip (Python 3.12 is a suggested starting point; exact original version not recorded).
- Node.js 22 (recommended) and npm (compatible with Vite 6).
- XAMPP Control Panel (Apache, MySQL/MariaDB and phpMyAdmin).
- Visual Studio Code and a modern browser.

Verify the installed command-line tools in a new terminal:

    python --version
    python -m pip --version
    node --version
    npm --version

If a command is not recognised, install the relevant software and
restart VS Code. Jira and Zephyr are not required to run the application.

Installation sources (official websites):
Python: https://www.python.org/downloads/
Node.js (includes npm): https://nodejs.org/
XAMPP: https://www.apachefriends.org/download.html
Visual Studio Code: https://code.visualstudio.com/
Google Chrome: https://www.google.com/chrome/

Install the software in this order:

A. XAMPP for Windows
   Download the Windows installer from the XAMPP website. Run it
   and retain Apache, MySQL, PHP and phpMyAdmin in the component
   selection. The default installation folder C:\xampp is suitable.
   Open XAMPP Control Panel after installation. XAMPP provides the
   MySQL-compatible MariaDB service and browser-based phpMyAdmin.
   A separate database server installation is not required.

B. Python
   Download Python 3 (3.12 is recommended for this guide). Select
   Add Python to PATH in the installer and retain pip.

C. Node.js
   Install Node.js 22 with npm and PATH integration.

D. Visual Studio Code
   Install VS Code and use it to open the extracted project folder.
   Its integrated terminal will be used to run the application.

E. Google Chrome
   Install Chrome or use an existing modern browser.

Restart VS Code after installing Python and Node.js. Internet access
is needed to download dependencies. Exact original runtime versions
were not recorded; the suggested versions are not a tested guarantee.

Other project tools (not needed for local execution):
   Jira - Scrum backlog, user stories, sprint planning and tracking.
   Zephyr - test cases, test cycles and execution evidence.
   Microsoft Excel - risk registers and supporting project records.
   Microsoft Word - academic project report and documentation.

Frontend packages: React and React DOM ^18.3.1, lucide-react
^0.468.0, Vite ^6.0.0 (package.json and package-lock.json).
Backend packages: Flask >=3.1,<4; Flask-Cors >=5,<7;
Flask-JWT-Extended >=4.7,<5; mysql-connector-python >=9,<10;
python-dotenv >=1,<2; pytest >=8,<10. pytest is a testing tool;
its presence does not establish that automated tests were run.
HTML, CSS, JavaScript/JSX, Python and SQL are the source languages.
Werkzeug (installed with Flask) provides password hashing.
JWT is used for authentication. No Jira or Zephyr installation
is required to run the local application.

3. APPLICATION STRUCTURE
------------------------------------------------------------
PhishGuard/
    backend/
        app.py              Flask API and database access
        database.sql        Database schema and sample content
        create_admin.py     First administrator creation
        requirements.txt    Python dependencies
        .env.example        Configuration template
        .env                Local configuration (create privately)
    frontend/
        package.json        Dependencies and startup commands
        src/
            main.jsx        Navigation and application logic
            pages/          Employee and administrator interfaces
            components/     Shared visual components
            style.css       Application styling

The React 18 frontend communicates with the Flask backend, which
uses MySQL Connector/Python to access the spatp database.

4. FIRST-TIME INSTALLATION (FOLLOW IN ORDER)
------------------------------------------------------------
4.1 Extract the application
Extract PhishGuard.zip using Extract All in Windows Explorer.
In VS Code, select File > Open Folder and open PhishGuard, so that
backend and frontend are directly visible in the Explorer. If the
archive has extra wrapper folders, open the innermost project folder.

4.2 IMPORTANT: Set up the database using XAMPP and phpMyAdmin

    STEP A - Start the database and web services

    1. Open the Windows Start menu and search for XAMPP Control Panel.
    2. Open XAMPP Control Panel.
    3. Click Start next to Apache.
    4. Click Start next to MySQL.
    5. Wait until both modules are highlighted in green. Apache
       normally uses port 80 and MySQL normally uses port 3306.
    6. Keep XAMPP Control Panel open while running the application.

    STEP B - Open phpMyAdmin

    1. Open Google Chrome.
    2. Enter http://127.0.0.1/ in the address bar.
    3. On the XAMPP dashboard, click phpMyAdmin in the navigation.
    4. Alternatively, open http://127.0.0.1/phpmyadmin/ directly,
       or click Admin beside MySQL in XAMPP Control Panel.
    5. If a login is requested, use your local database credentials.
       A default local XAMPP installation often uses root with an
       empty password; use your actual settings if different.

    STEP C - Import the supplied SQL database (first installation only)

    1. In phpMyAdmin, click the Import tab at the server level.
    2. Under File to import, click Choose File or Browse.
    3. Navigate to the extracted application folder:

           PhishGuard\backend\database.sql

    4. Select database.sql and click Open.
    5. Leave the format as SQL and the remaining settings at their
       defaults. Scroll down and click Import (or Go, depending on
       the phpMyAdmin version).
    6. Wait for the successful import confirmation.
    7. Refresh the left-hand database list and click spatp.

    IMPORTANT: The supplied SQL file already contains CREATE DATABASE
    IF NOT EXISTS spatp and USE spatp. You do not need to manually
    create a database before importing it. Do not import the ZIP
    archive itself; select the extracted database.sql file.

    STEP D - Verify the imported database

    Expand spatp in the left-hand panel. Confirm these tables exist:

        users                  Employee and administrator accounts
        scenarios              Fictional phishing scenarios
        quiz_questions         Knowledge quiz questions
        lessons                Awareness lesson content
        training_records       Saved employee training results
        revoked_tokens         Revoked authentication tokens
        password_reset_tokens  Password recovery tokens

    Open scenarios, quiz_questions or lessons and select Browse to
    verify that sample training content is present. The SQL script
    does not create an administrator account; follow section 4.5.

    Do not reimport the database each time the application starts.
    Back up any existing spatp database before importing. If an
    existing database contains important records, do not delete it.

4.3 Configure the backend
Open Terminal > New Terminal in VS Code and run:

    cd backend

If no .env file exists, run (PowerShell):

    Copy-Item .env.example .env

Open backend/.env and configure these settings:

    MYSQL_HOST=localhost
    MYSQL_PORT=3306
    MYSQL_USER=root
    MYSQL_PASSWORD=<your MySQL password>
    MYSQL_DATABASE=spatp
    JWT_SECRET_KEY=<your own long random secret>
    FRONTEND_ORIGIN=http://localhost:3000
    APP_PUBLIC_URL=http://localhost:3000
    ALLOW_DEV_RESET_LINK=false
    ENABLE_LOCAL_DEMO_PASSWORD_RESET=false

Replace placeholders (including angle brackets) with actual values.
Use your own MySQL username if different from root. Leave the
password blank only if your local MySQL account has no password.
To generate a random JWT secret, run:

    python -c "import secrets; print(secrets.token_hex(32))"

Copy the output into JWT_SECRET_KEY. Keep the .env file private.
The supplied example enables local demo password reset; explicitly
set it to false for normal operation. SMTP settings may remain
blank unless configuring email-based recovery. Set SMTP_PORT=587
and leave SMTP_HOST, SMTP_USER, SMTP_PASSWORD and SMTP_FROM blank
for local operation. Save as .env, not .env.txt. If an existing
.env is supplied, replace its credentials and secret with your own.

4.4 Install backend dependencies
In the same backend terminal, run:

    python -m pip install -r requirements.txt

This installs Flask, Flask-Cors, Flask-JWT-Extended,
mysql-connector-python, python-dotenv and pytest.

4.5 Create the first administrator
Run the following in the backend terminal:

    python create_admin.py

The script requests:
- Administrator full name: enter a fictional demonstration name.
- Administrator email: enter a valid-format fictional address,
  such as admin@example.com.
- Administrator password: choose a private password of 12 to
  128 characters.
- Confirm password: enter exactly the same password.

Password characters are not displayed while typing. On success,
the terminal displays Administrator created successfully.
The account is stored in MySQL with a hashed password. If the
account already exists, the script makes no changes. There is no
need to recreate an existing administrator. Employee accounts
are created using the application's registration page.

4.6 Start the Flask server (Terminal 1)

    python app.py

Backend address: http://127.0.0.1:5000
Leave the terminal running.

4.7 Install and start the frontend (Terminal 2)
Open a second terminal at the PhishGuard root and run:

    cd frontend
    npm install
    npm start

Alternatively, npm ci installs the locked dependencies when the
package-lock.json is present and consistent.

The Vite development server opens http://localhost:3000.
Keep both terminals running. Use the frontend URL, not the Flask
API address, to access the application. The supplied Vite command
binds to all interfaces; use a trusted local machine/network and
do not expose the application to the internet. For a loopback-only
frontend, use the following instead of npm start:

    npx vite --host 127.0.0.1 --port 3000 --strictPort --open

5. STARTING AN ALREADY CONFIGURED APPLICATION
------------------------------------------------------------
Open XAMPP Control Panel and start Apache and MySQL. Confirm both
are green, then open the PhishGuard folder in VS Code.
In Terminal 1 (from the project root):

    cd backend
    python app.py

In Terminal 2 (from the project root):

    cd frontend
    npm start

Open http://localhost:3000 and sign in with an existing account.
Do not recreate the database or administrator, or reinstall
packages unless dependencies are missing.

To shut down: log out, press Ctrl+C in both VS Code terminals, then
stop MySQL and Apache in XAMPP if no other local project needs them.

6. EMPLOYEE DEMONSTRATION
------------------------------------------------------------
1. Open the registration page and create a fictional employee
   account using a unique email and a password of at least
   12 characters. Sign in using the registered details.
2. Open Dashboard and review the training overview.
3. Open Learning Centre > Awareness Lessons and read the content.
4. Select Phishing Scenarios and examine the fictional messages,
   sender details, subjects and phishing warning signs.
5. Open Knowledge quiz, classify messages as Phishing or
   Legitimate and submit the answers. Review the score and feedback.
6. Open My training records and check the saved quiz results.
   Review available training progress and recommendations.
7. Refresh the current page to verify navigation is retained.
8. Verify that administrator-only navigation is not available.
9. Log out using the sidebar.

7. ADMINISTRATOR DEMONSTRATION
------------------------------------------------------------
1. Sign in using the administrator account created in step 4.5.
2. Review Dashboard and the administrator overview.
3. Open Training Management > Manage Scenarios. Add or edit a
   fictional training scenario using the displayed form.
4. Select Manage Quiz and add or edit a question linked to a
   scenario, including the correct classification and explanation.
5. Open Employees and review employee accounts and available
   management controls. Use fictional accounts for changes.
6. Open Performance reports. Review employee counts, quiz attempts,
   average scores and employees requiring improvement.
7. Search by employee name or email and filter by training status.
   Select an employee to inspect detailed training results.
8. Export the filtered report as CSV if required. The download
   is named phishguard_training_report.csv.
9. Review or update training recommendations using the available
   administrative controls. Log out when finished.

8. PASSWORD RESET DEMONSTRATION
------------------------------------------------------------
Normal email-based recovery requires configured SMTP settings.
For a localhost demonstration with fictional accounts only:
1. Stop Flask with Ctrl+C.
2. Set ENABLE_LOCAL_DEMO_PASSWORD_RESET=true in backend/.env.
3. Restart Flask using python app.py.
4. On the login page, select Forgot password?, enter a registered
   fictional employee email and submit.
5. Enter and confirm a new password (12-128 characters).
6. Return to login and verify the new password works.
7. Stop Flask, restore ENABLE_LOCAL_DEMO_PASSWORD_RESET=false,
   and restart Flask.

WARNING: Local demo recovery bypasses proof of account ownership.
Never enable it for real accounts, shared or public deployments.
Do not use real employee information in this demonstration.

9. TROUBLESHOOTING
------------------------------------------------------------
XAMPP Apache or MySQL does not start:
    Check the XAMPP log for the affected module. Another service may
    already occupy port 80, 443 or 3306. Resolve the conflict before
    proceeding; do not delete database files to resolve startup errors.
    If the MySQL port is intentionally changed, update MYSQL_PORT in
    backend/.env to match.
phpMyAdmin does not open:
    Confirm Apache and MySQL are running in XAMPP. Open
    http://127.0.0.1/phpmyadmin/ directly. If Apache uses a different
    port, include that port in the URL.
SQL import fails:
    Confirm that backend/database.sql was extracted and selected,
    that SQL is the selected format, and that the local database user
    can create databases and tables. Read the phpMyAdmin error before
    retrying; do not delete an existing database.

Python or npm not recognised:
    Install the missing software, ensure it is on PATH, restart VS Code.
No requirements.txt or package.json found:
    Check the terminal location with Get-Location and dir. Run pip
    from backend and npm from frontend.
ModuleNotFoundError:
    Run python -m pip install -r requirements.txt in backend using
    the same Python interpreter that starts app.py.
MySQL connection refused:
    Start MySQL in XAMPP and verify MYSQL_HOST and MYSQL_PORT.
MySQL access denied:
    Verify MYSQL_USER and MYSQL_PASSWORD against the local XAMPP
    database account settings.
Unknown database or missing table:
    Verify MYSQL_DATABASE=spatp and the SQL import in step 4.2.
Frontend cannot connect to backend:
    Confirm Flask is running on port 5000 and the frontend is on
    port 3000. Check the backend terminal for errors and ensure
    FRONTEND_ORIGIN matches the browser origin.
Port already in use:
    Stop the earlier server or other process using the port.
    Do not assume a different automatically assigned frontend port
    will work with the configured backend origin.
Login unsuccessful:
    Verify the email and password, database connection and account
    creation. Do not recreate or reset the database to fix login.
Changes to .env not taking effect:
    Stop and restart Flask after saving the configuration.

10. SCOPE AND LIMITATIONS
------------------------------------------------------------
PhishGuard is a local academic prototype. Training messages are
fictional; no real phishing emails are sent and no credentials
are collected through the training scenarios. The platform is not
intended for production deployment. Further security, performance
and user evaluation would be required before production use.

11. PACKAGING AND MAINTENANCE
------------------------------------------------------------
Keep README_Application.txt in the project root alongside backend
and frontend. Retain database.sql, .env.example, requirements.txt,
package.json and package-lock.json. Do not distribute private .env
files, real credentials, node_modules, virtual environments or
__pycache__. Back up MySQL data before changes. The SQL script
provides fictional seed content, not a copy of existing user accounts.
The installation steps have been checked against the supplied source
files; a fresh-device installation has not been executed here.

END OF README
