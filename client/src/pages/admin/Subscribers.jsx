import { useEffect, useState } from 'react';
import { api, fmtDate } from '../../api.js';
import { useToast } from '../../context/ToastContext.jsx';

export default function Subscribers() {
  const [subs, setSubs] = useState([]);
  const toast = useToast();
  const load = () => api('/admin/subscribers').then((d) => setSubs(d.subscribers)).catch((e) => toast(e.message, { error: true }));
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const exportCsv = () => {
    const csv = ['email,interest,joined', ...subs.map((s) => `${s.email},${s.interest},${new Date(s.createdAt).toISOString()}`)].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'kalle-subscribers.csv';
    a.click();
  };

  return (
    <>
      <div className="row"><div><h1>SUBSCRIBERS</h1><p className="lead">People waiting for the next drop</p></div>
        <button className="btn" onClick={exportCsv} disabled={!subs.length}>EXPORT CSV</button></div>
      <div className="card tbl-wrap">
        <table className="t">
          <thead><tr><th>EMAIL</th><th>INTEREST</th><th>JOINED</th><th /></tr></thead>
          <tbody>
            {subs.map((s) => (
              <tr key={s._id}><td>{s.email}</td><td>{s.interest}</td><td>{fmtDate(s.createdAt)}</td>
                <td><button className="btn sm danger" onClick={async () => { await api(`/admin/subscribers/${s._id}`, { method: 'DELETE' }); load(); }}>REMOVE</button></td></tr>
            ))}
            {!subs.length && <tr><td colSpan={4} className="muted">No subscribers yet. They sign up from an empty category rail.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
