import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [qs] = useSearchParams();
  const [f, setF] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      const u = await login(f.email, f.password);
      nav(qs.get('next') || (u.role === 'admin' ? '/admin' : '/account'), { replace: true });
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page auth">
      <h1>SIGN IN</h1>
      <p className="lead">Track orders and check out faster.</p>
      <form className="card cut form" onSubmit={submit}>
        <div className="field"><label>EMAIL</label><input type="email" required autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
        <div className="field"><label>PASSWORD</label><input type="password" required autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></div>
        {err && <div className="err">{err}</div>}
        <button className="add" disabled={busy}>{busy ? 'SIGNING IN…' : 'SIGN IN'}</button>
        <small className="muted">New here? <Link className="small-link" to={`/register${qs.get('next') ? `?next=${qs.get('next')}` : ''}`}>Create an account</Link></small>
      </form>
    </div>
  );
}
