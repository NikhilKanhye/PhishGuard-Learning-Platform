import React from 'react';
import { LockKeyhole, Eye, EyeOff, LogIn } from 'lucide-react';
// Displays the sign-in form and password visibility control.
export default function Login({ form,
  setForm,
  submit,
  busy,
  showPassword,
  setShowPassword,
  onForgot,
  onRegister
}) {

  return <div className="authCard">
    <div className="authHead">
      <div className="iconBox">
        <LockKeyhole />
      </div>
      <div>
        <h2>Welcome back</h2>
        <p>Sign in to PhishGuard</p>
      </div>
    </div>
    <form onSubmit={submit}>
      <label>Email address
        <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="name@company.com" />
      </label>
      <label>Password
        <div className="passwordInput">
          <input required type={showPassword ? 'text' : 'password'} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Enter your password" />
          <button type="button" aria-label="Show or hide password" onClick={() => setShowPassword(v => !v)}>
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </label>
      <button type="button" className="forgotLink" onClick={onForgot}>Forgot password?</button>
      <button className="primary" disabled={busy}>
        <LogIn size={18} />
        {busy ? 'Please wait…' : 'Sign in to PhishGuard'}
      </button>
    </form>
    <div className="switch">New to PhishGuard?
      <button onClick={onRegister}>Create an account</button>
    </div>
  </div>;
}

