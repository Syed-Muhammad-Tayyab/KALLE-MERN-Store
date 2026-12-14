import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, fmtDate, money } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { OrderView } from './OrderPage.jsx';

export default function Account() {
  const { user, setUser, logout } = useAuth();
  const toast = useToast();
  const nav = useNavigate();
  const [orders, setOrders] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [prof, setProf] = useState({
    name: user.name, phone: user.phone || '',
    line1: user.address?.line1 || '', city: user.address?.city || '', postalCode: user.address?.postalCode || '', country: user.address?.country || 'Pakistan',
  });
  const [pw, setPw] = useState({ current: '', next: '' });

  useEffect(() => {
    api('/orders/mine').then((d) => setOrders(d.orders)).catch(() => setOrders([]));
  }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    try {
      const d = await api('/auth/me', { method: 'PUT', body: { name: prof.name, phone: prof.phone, address: { line1: prof.line1, city: prof.city, postalCode: prof.postalCode, country: prof.country } } });
      setUser(d.user);
      toast('Profile saved');
    } catch (err) { toast(err.message, { error: true }); }
  };
  const savePw = async (e) => {
    e.preventDefault();
    try {
      await api('/auth/password', { method: 'PUT', body: pw });
      setPw({ current: '', next: '' });
      toast('Password updated');
    } catch (err) { toast(err.message, { error: true }); }
  };
  const set = (k) => (e) => setProf({ ...prof, [k]: e.target.value });

  return (
    <div className="page">
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div>
          <h1>ACCOUNT</h1>
          <p className="lead">{user.name} · {user.email}{user.role === 'admin' && ' · ADMIN'}</p>
        </div>
        <button className="btn danger" onClick={() => { logout(); nav('/'); }}>SIGN OUT</button>
      </div>
      <div className="cols">
        <div className="card">
          <div className="h-label">YOUR ORDERS</div>
          {orders === null && <p className="muted">Loading…</p>}
          {orders?.length === 0 && <div className="empty">No orders yet.</div>}
          {orders?.map((o) => (
            <div key={o._id} style={{ borderBottom: '1px solid var(--line)', padding: '12px 0' }}>
              <button className="row" style={{ all: 'unset', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', width: '100%', gap: 10 }} onClick={() => setOpenId(openId === o._id ? null : o._id)}>
                <span><b>{o.orderNumber}</b><br /><small className="muted">{fmtDate(o.createdAt)} · {o.items.reduce((s, l) => s + l.qty, 0)} items</small></span>
                <span style={{ textAlign: 'right' }}><span className={`status ${o.status}`}>{o.status}</span><br /><b>{money(o.total)}</b></span>
              </button>
              {openId === o._id && <div style={{ marginTop: 12 }}><OrderView order={o} /></div>}
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gap: 18 }}>
          <form className="card form" onSubmit={saveProfile}>
            <div className="h-label">PROFILE & ADDRESS</div>
            <div className="field"><label>NAME</label><input value={prof.name} onChange={set('name')} required /></div>
            <div className="field"><label>PHONE</label><input value={prof.phone} onChange={set('phone')} /></div>
            <div className="field"><label>ADDRESS</label><input value={prof.line1} onChange={set('line1')} /></div>
            <div className="two">
              <div className="field"><label>CITY</label><input value={prof.city} onChange={set('city')} /></div>
              <div className="field"><label>POSTAL CODE</label><input value={prof.postalCode} onChange={set('postalCode')} /></div>
            </div>
            <button className="btn volt">SAVE</button>
          </form>
          <form className="card form" onSubmit={savePw}>
            <div className="h-label">CHANGE PASSWORD</div>
            <div className="field"><label>CURRENT</label><input type="password" required value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} /></div>
            <div className="field"><label>NEW (8+)</label><input type="password" required minLength={8} value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} /></div>
            <button className="btn">UPDATE PASSWORD</button>
          </form>
        </div>
      </div>
    </div>
  );
}
