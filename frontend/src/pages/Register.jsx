import React from 'react';
import { UserPlus } from 'lucide-react';
// Displays the account registration form.
export default function Register({ form,
  setForm,
  submit,
  busy,
  onLogin
}) {
  return <div className="authCard">
    <div className="authHead">
      <div className="iconBox">
        <UserPlus />
      </div>
      <div>
        <h2>Create an account</h2>
        <p>Join the training platform</p>
      </div>
    </div>
    <form onSubmit={submit}>
      <label>Full name
        <input required minLength="2" maxLength="120" value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} />
      </label>
      <label>Email address
        <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      </label>
      <label>Password (12 characters minimum)
        <input required type="password" minLength="12" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
      </label>
      <button className="primary" disabled={busy}>
        <UserPlus size={18} />
        {busy ? 'Please wait…' : 'Create my account'}
      </button>
    </form>
    <div className="switch">Already have an account?
      <button onClick={onLogin}>Back to sign in</button>
    </div>
  </div>;
}

