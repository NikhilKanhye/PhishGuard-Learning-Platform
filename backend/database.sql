CREATE DATABASE IF NOT EXISTS spatp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE spatp;
CREATE TABLE IF NOT EXISTS users (
 id INT AUTO_INCREMENT PRIMARY KEY,
 full_name VARCHAR(120) NOT NULL,
 email VARCHAR(254) NOT NULL UNIQUE,
 password_hash VARCHAR(255) NOT NULL,
 role ENUM('employee','admin') NOT NULL DEFAULT 'employee',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS training_records (
 id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT NOT NULL,
 title VARCHAR(150) NOT NULL,
 score INT NOT NULL DEFAULT 0,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS revoked_tokens (
 jti VARCHAR(64) PRIMARY KEY,
 revoked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS scenarios (
 id INT AUTO_INCREMENT PRIMARY KEY,
 title VARCHAR(150) NOT NULL,
 sender VARCHAR(255) NOT NULL,
 subject VARCHAR(255) NOT NULL,
 body TEXT NOT NULL,
 category VARCHAR(80) NOT NULL,
 lesson TEXT NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS quiz_questions (
 id INT AUTO_INCREMENT PRIMARY KEY,
 scenario_id INT NOT NULL,
 question VARCHAR(500) NOT NULL,
 correct_answer ENUM('Phishing','Legitimate') NOT NULL,
 explanation TEXT NOT NULL,
 FOREIGN KEY (scenario_id) REFERENCES scenarios(id) ON DELETE RESTRICT
);
CREATE TABLE IF NOT EXISTS lessons (
 id INT AUTO_INCREMENT PRIMARY KEY,
 title VARCHAR(150) NOT NULL,
 body TEXT NOT NULL
);
INSERT INTO scenarios (title,sender,subject,body,category,lesson)
SELECT 'Urgent account verification','security-alert@company-check.example','Your account will be disabled','Click the verification link immediately or your account will be disabled.','Suspicious urgency','Check sender domains and verify account warnings through official channels.'
WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Urgent account verification');
INSERT INTO scenarios (title,sender,subject,body,category,lesson)
SELECT 'Routine team update','team@internal.example','Weekly team meeting','The weekly team meeting is scheduled for Thursday at 10:00. See the usual internal calendar.','Normal communication','Routine messages can be legitimate; still verify unusual requests.'
WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Routine team update');
INSERT INTO scenarios (title,sender,subject,body,category,lesson)
SELECT 'Unexpected prize notification','winner@reward-claim.example','You won a gift card','Send your details immediately to claim an unexpected reward.','Suspicious reward','Unexpected prizes and requests for personal information are warning signs.'
WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Unexpected prize notification');
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation)
SELECT s.id,'Is this message phishing or legitimate?','Phishing','Urgency and an unrelated sender domain are warning signs.' FROM scenarios s WHERE s.title='Urgent account verification'
AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation)
SELECT s.id,'Is this message phishing or legitimate?','Legitimate','The message describes an ordinary meeting and does not request credentials.' FROM scenarios s WHERE s.title='Routine team update'
AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation)
SELECT s.id,'Is this message phishing or legitimate?','Phishing','An unexpected reward requesting personal information is suspicious.' FROM scenarios s WHERE s.title='Unexpected prize notification'
AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);
INSERT INTO lessons (title,body)
SELECT 'Recognise phishing signals','Watch for unexpected urgency, spoofed sender addresses, suspicious links, requests for credentials and offers that seem too good to be true.'
WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE title='Recognise phishing signals');
INSERT INTO lessons (title,body)
SELECT 'Verify before you act','Use trusted contact methods, visit official sites directly, and report suspicious messages to your security team. Never share passwords or verification codes.'
WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE title='Verify before you act');

-- Password reset tokens are hashed, time-limited and single-use.
CREATE TABLE IF NOT EXISTS password_reset_tokens (
 id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT NOT NULL,
 token_hash CHAR(64) NOT NULL UNIQUE,
 expires_at DATETIME NOT NULL,
 used_at DATETIME NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

INSERT INTO scenarios (title,sender,subject,body,category,lesson) SELECT 'Payroll update request','payroll-notice@payroll-review.example','Update bank details before Friday','Your salary will be delayed unless you enter your bank details in this new portal.','Financial fraud','Confirm payroll changes through your established HR portal or a known phone number.' WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Payroll update request');
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation) SELECT s.id,'Is this message phishing or legitimate?','Phishing','Unexpected banking requests are a strong warning sign.' FROM scenarios s WHERE s.title='Payroll update request' AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);

INSERT INTO scenarios (title,sender,subject,body,category,lesson) SELECT 'Shared document notification','documents@collab-work.example','A document was shared with you','Open this unfamiliar link to view a confidential document. Sign in using your company password.','Credential theft','Verify shared files through your normal collaboration application.' WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Shared document notification');
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation) SELECT s.id,'Is this message phishing or legitimate?','Phishing','An unfamiliar link requesting credentials is suspicious.' FROM scenarios s WHERE s.title='Shared document notification' AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);

INSERT INTO scenarios (title,sender,subject,body,category,lesson) SELECT 'Monthly IT newsletter','it-news@internal.example','November security newsletter','Here are the scheduled security tips and approved training resources for the month.','Legitimate communication','Expected newsletters without sensitive requests can be legitimate.' WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Monthly IT newsletter');
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation) SELECT s.id,'Is this message phishing or legitimate?','Legitimate','Routine informational updates without urgent requests are usually safe.' FROM scenarios s WHERE s.title='Monthly IT newsletter' AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);

INSERT INTO scenarios (title,sender,subject,body,category,lesson) SELECT 'Fake parcel delivery','dispatch@delivery-alert.example','Package delivery failed','Pay a small redelivery fee using this unfamiliar payment page.','Payment scam','Check tracking numbers on the official courier website.' WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Fake parcel delivery');
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation) SELECT s.id,'Is this message phishing or legitimate?','Phishing','Unexpected delivery fees and unfamiliar payment links are red flags.' FROM scenarios s WHERE s.title='Fake parcel delivery' AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);

INSERT INTO scenarios (title,sender,subject,body,category,lesson) SELECT 'Password expiration warning','helpdesk@password-check.example','Password expires in 10 minutes','Enter your current password in the attached form to avoid account suspension.','Credential theft','Use the official company sign-in portal; never provide passwords in forms received by email.' WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Password expiration warning');
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation) SELECT s.id,'Is this message phishing or legitimate?','Phishing','A password request and extreme urgency are suspicious.' FROM scenarios s WHERE s.title='Password expiration warning' AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);

INSERT INTO scenarios (title,sender,subject,body,category,lesson) SELECT 'Office event reminder','events@internal.example','Team workshop next week','The workplace security workshop is scheduled for Wednesday in the main conference room.','Legitimate communication','Verify event details on your normal company calendar.' WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Office event reminder');
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation) SELECT s.id,'Is this message phishing or legitimate?','Legitimate','An ordinary event reminder with no risky action is generally legitimate.' FROM scenarios s WHERE s.title='Office event reminder' AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);

INSERT INTO scenarios (title,sender,subject,body,category,lesson) SELECT 'Executive gift-card request','ceo-urgent@executive-messages.example','Need gift cards immediately','Buy gift cards and send the codes to me privately. Keep this confidential.','Impersonation','Verify unusual executive requests through a known internal contact method.' WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Executive gift-card request');
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation) SELECT s.id,'Is this message phishing or legitimate?','Phishing','Secret gift-card purchases are a common impersonation tactic.' FROM scenarios s WHERE s.title='Executive gift-card request' AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);

INSERT INTO scenarios (title,sender,subject,body,category,lesson) SELECT 'Multi-factor code request','account-support@verify-code.example','Confirm your security code','Reply with your one-time authentication code so we can finish the security check.','MFA phishing','Never disclose one-time codes, even to someone claiming to be IT.' WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Multi-factor code request');
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation) SELECT s.id,'Is this message phishing or legitimate?','Phishing','A request for an MFA code is a credential-stealing attempt.' FROM scenarios s WHERE s.title='Multi-factor code request' AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);

INSERT INTO scenarios (title,sender,subject,body,category,lesson) SELECT 'Scheduled maintenance notice','service-desk@internal.example','Planned system maintenance','The internal helpdesk will perform scheduled maintenance on Saturday. No action is required.','Legitimate communication','Compare maintenance notices with the internal service calendar.' WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Scheduled maintenance notice');
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation) SELECT s.id,'Is this message phishing or legitimate?','Legitimate','A routine announcement without links or credential requests is not inherently phishing.' FROM scenarios s WHERE s.title='Scheduled maintenance notice' AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);

INSERT INTO scenarios (title,sender,subject,body,category,lesson) SELECT 'Unexpected invoice','billing@vendor-payments.example','Invoice overdue: immediate action','Open the attached invoice and enable macros to see the payment instructions.','Malicious attachment','Do not enable document macros for unexpected attachments.' WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Unexpected invoice');
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation) SELECT s.id,'Is this message phishing or legitimate?','Phishing','Requests to enable macros in unsolicited attachments are suspicious.' FROM scenarios s WHERE s.title='Unexpected invoice' AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);

INSERT INTO scenarios (title,sender,subject,body,category,lesson) SELECT 'Travel reimbursement update','finance@internal.example','Reimbursement policy update','The revised travel reimbursement policy is available on the usual employee intranet.','Legitimate communication','Use known intranet links to check policy updates.' WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Travel reimbursement update');
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation) SELECT s.id,'Is this message phishing or legitimate?','Legitimate','A routine policy notice referring to a known internal resource is generally safe.' FROM scenarios s WHERE s.title='Travel reimbursement update' AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);

INSERT INTO scenarios (title,sender,subject,body,category,lesson) SELECT 'Fake cloud storage warning','storage-team@cloud-limit.example','Storage quota exceeded','Click this external link and enter your work password to avoid losing your files.','Credential theft','Open your cloud storage application directly rather than following email links.' WHERE NOT EXISTS (SELECT 1 FROM scenarios WHERE title='Fake cloud storage warning');
INSERT INTO quiz_questions (scenario_id,question,correct_answer,explanation) SELECT s.id,'Is this message phishing or legitimate?','Phishing','External sign-in links and loss threats indicate phishing.' FROM scenarios s WHERE s.title='Fake cloud storage warning' AND NOT EXISTS (SELECT 1 FROM quiz_questions q WHERE q.scenario_id=s.id);

INSERT INTO lessons (title,body) SELECT 'Spotting spoofed senders','Compare the full email domain with the organisation’s official domain. Display names can be copied. Check unexpected reply-to addresses and avoid relying on logos alone.' WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE title='Spotting spoofed senders');

INSERT INTO lessons (title,body) SELECT 'Links and QR codes','Hover over links on a desktop to inspect their destinations. Treat QR codes like links, especially when they ask for credentials or payment. Open trusted sites directly.' WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE title='Links and QR codes');

INSERT INTO lessons (title,body) SELECT 'Attachments and macros','Do not enable macros or run unexpected files. Verify an attachment with the sender using a separate channel and report suspicious documents.' WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE title='Attachments and macros');

INSERT INTO lessons (title,body) SELECT 'Social engineering and urgency','Scammers create artificial deadlines, fear and secrecy. Slow down, check the request through an established channel and avoid sharing sensitive data.' WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE title='Social engineering and urgency');

INSERT INTO lessons (title,body) SELECT 'Multi-factor authentication safety','Never share one-time codes or approve unexpected authentication prompts. Report repeated prompts to IT and review your account activity.' WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE title='Multi-factor authentication safety');

INSERT INTO lessons (title,body) SELECT 'Business email compromise','Requests to change bank details, buy gift cards or transfer money require independent verification. Use known contact details, not those in the message.' WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE title='Business email compromise');

INSERT INTO lessons (title,body) SELECT 'Reporting suspicious messages','Use your organisation’s reporting button or contact security staff. Include sender details and context; do not forward suspicious attachments to coworkers.' WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE title='Reporting suspicious messages');

INSERT INTO lessons (title,body) SELECT 'Safe passwords and passkeys','Use unique passwords or passkeys and a trusted password manager. Avoid reusing passwords and enable MFA on important accounts.' WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE title='Safe passwords and passkeys');

INSERT INTO lessons (title,body) SELECT 'Mobile phishing and smishing','Text messages and mobile apps can hide full URLs. Treat delivery fee demands and unexpected verification links cautiously.' WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE title='Mobile phishing and smishing');

INSERT INTO lessons (title,body) SELECT 'Recognising legitimate messages','Legitimate communications can still contain links, but normal business context, known channels and absence of urgent credential demands reduce risk. Verify when uncertain.' WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE title='Recognising legitimate messages');
