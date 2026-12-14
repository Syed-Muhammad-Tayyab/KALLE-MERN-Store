import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [qs] = useSearchParams();
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (f.password !== f.confirm) return setErr('Passwords do not match');
    setErr('');
    setBusy(true);
    try {
      await register(f.name, f.email, f.password);
      nav(qs.get('next') || '/account', { replace: true });
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page auth">
      <h1>JOIN KALLE</h1>
      <p className="lead">Create an account to keep your orders in one place.</p>
      <form className="card cut form" onSubmit={submit}>
        <div className="field"><label>NAME</label><input required value={f.name} onChange={set('name')} autoComplete="name" /></div>
        <div className="field"><label>EMAIL</label><input type="email" required value={f.email} onChange={set('email')} autoComplete="email" /></div>
        <div className="field"><label>PASSWORD (8+ CHARACTERS)</label><input type="password" required minLength={8} value={f.password} onChange={set('password')} autoComplete="new-password" /></div>
        <div className="field"><label>CONFIRM PASSWORD</label><input type="password" required value={f.confirm} onChange={set('confirm')} autoComplete="new-password" /></div>
        {err && <div className="err">{err}</div>}
        <button className="add" disabled={busy}>{busy ? 'CREATING…' : 'CREATE ACCOUNT'}</button>
        <small className="muted">Already have an account? <Link className="small-link" to="/login">Sign in</Link></small>
      </form>
    </div>
  );
}
