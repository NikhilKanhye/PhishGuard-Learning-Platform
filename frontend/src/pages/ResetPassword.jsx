import React from 'react';
import { KeyRound } from 'lucide-react';
// Collects and confirms a new password.
export default function ResetPassword({ password,
  setPassword,
  confirm,
  setConfirm,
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
        <h2>Set new password</h2>
        <p>Enter and confirm your new password</p>
      </div>
    </div>
    <form onSubmit={onSubmit}>
      <label>New Password
        <input required type="password" minLength="12" maxLength="128" value={password} onChange={e => setPassword(e.target.value)} />
      </label>
      <label>Confirm New Password
        <input required type="password" minLength="12" maxLength="128" value={confirm} onChange={e => setConfirm(e.target.value)} />
      </label>
      <button className="primary" disabled={busy}>
        {busy ? 'Saving…' : 'Confirm'}
      </button>
    </form>
    <div className="switch">
      <button onClick={onLogin}>Back to sign in</button>
    </div>
  </div>;
}

