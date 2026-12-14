import React from 'react';
import { KeyRound } from 'lucide-react';
// Collects an email for account recovery.
export default function ForgotPassword({ email,
  setEmail,
  onSubmit,
  busy,
  onLogin
}) {
  return <div className="authCard">
    <div className="authHead">
      <div className="iconBox">
        <KeyRound />
      </div>
      <div>
        <h2>Forgot password?</h2>
        <p>Enter your registered email</p>
      </div>
    </div>
    <form onSubmit={onSubmit}>
      <label>Email address
        <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@company.com" />
      </label>
      <button className="primary" disabled={busy}>
        {busy ? 'Checking…' : 'Submit'}
      </button>
    </form>
    <div className="switch">
      <button onClick={onLogin}>Back to sign in</button>
    </div>
  </div>;
}

