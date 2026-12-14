import React from 'react';
import PageBackground from '../components/PageBackground.jsx';
import { ShieldCheck, Mail, ShieldAlert, Sparkles } from 'lucide-react';
import Login from './Login.jsx';
import Register from './Register.jsx';
import ForgotPassword from './ForgotPassword.jsx';
import ResetPassword from './ResetPassword.jsx';
// Selects and displays the authentication page.
export default function AuthPages(p) {
  return <div className="authViewport">
    <PageBackground scene={p.mode} />
    <div className="authInner">
      <div className="authIntro">
        <h1>Welcome to PhishGuard</h1>
        <p>Learn to recognise phishing threats.</p>
      </div>
      {p.message && <div className="notice">
        {p.message}
      </div>}
      <div className="authLayout">
        {p.mode === 'register' ? <Register {...p} /> : p.mode === 'forgot' ? <ForgotPassword email={p.resetEmail} setEmail={p.setResetEmail} onSubmit={p.checkEmail} busy={p.busy} onLogin={p.onLogin} /> : p.mode === 'reset' ? <ResetPassword password={p.resetPassword} setPassword={p.setResetPassword} confirm={p.confirmPassword} setConfirm={p.setConfirmPassword} onSubmit={p.confirmReset} busy={p.busy} onLogin={p.onLogin} /> : <Login {...p} />}
        <div className="authIllustration">
          <div className="orbit orbitOne" />
          <div className="orbit orbitTwo" />
          <div className="floatingShield">
            <ShieldCheck size={78} />
          </div>
          <div className="floatingThreat threatOne">
            <Mail size={23} /> Suspicious sender</div>
          <div className="floatingThreat threatTwo">
            <ShieldAlert size={23} /> Threat detected</div>
          <div className="illustrationCopy">
            <Sparkles size={20} /> Train your eye. Protect your team.</div>
        </div>
      </div>
      <div className="authDisclaimer">
        <ShieldCheck size={15} /> Fictional scenarios only. Local demonstration.</div>
    </div>
  </div>;
}

