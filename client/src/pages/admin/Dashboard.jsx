import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, fmtDate, money } from '../../api.js';

export default function Dashboard() {
  const [s, setS] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => { api('/admin/stats').then(setS).catch((e) => setErr(e.message)); }, []);

  if (err) return <div className="err">{err}</div>;
  if (!s) return <p className="muted">Loading dashboard…</p>;
  const peak = Math.max(1, ...s.days.map((d) => d.revenue));

  return (
    <>
      <h1>DASHBOARD</h1>
      <p className="lead">Live numbers from MongoDB.</p>
      <div className="kpis">
        <div className="kpi hl"><small>REVENUE</small><b>{money(s.revenue)}</b></div>
        <div className="kpi"><small>ORDERS</small><b>{s.orders}</b></div>
        <div className="kpi"><small>PENDING</small><b>{s.pending}</b></div>
        <div className="kpi"><small>PRODUCTS</small><b>{s.products}</b></div>
        <div className="kpi"><small>CUSTOMERS</small><b>{s.users}</b></div>
        <div className="kpi"><small>SUBSCRIBERS</small><b>{s.subscribers}</b></div>
      </div>
      <div className="cols">
        <div className="card">
          <div className="h-label">REVENUE · LAST 14 DAYS</div>
          <div className="bars">
            {s.days.map((d) => (
              <div key={d.day} title={`${d.day}: ${money(d.revenue)} · ${d.orders} orders`}>
                <i style={{ height: `${(d.revenue / peak) * 100}%` }} />
                <span>{d.day.slice(8)}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="h-label">LOW STOCK (≤ 5)</div>
          {!s.lowStock.length && <p className="muted">Everything is well stocked.</p>}
          {s.lowStock.map((p) => (
            <div className="row" key={p._id} style={{ padding: '8px 0', borderBottom: '1px solid var(--line)' }}>
              <span>{p.sku} · {p.name}</span><span className={`status ${p.stock ? 'pending' : 'cancelled'}`}>{p.stock} left</span>
            </div>
          ))}
          <div className="h-label" style={{ marginTop: 18 }}>BY CATEGORY</div>
          {s.byCategory.map((c) => (
            <div className="row muted" key={c._id} style={{ padding: '4px 0' }}><span>{c._id.toUpperCase()}</span><span>{c.count} products · {c.sold} sold</span></div>
          ))}
        </div>
      </div>
      <div className="card" style={{ marginTop: 22 }}>
        <div className="row"><div className="h-label">RECENT ORDERS</div><Link className="small-link" to="/admin/orders">All orders →</Link></div>
        <div className="tbl-wrap">
          <table className="t">
            <thead><tr><th>ORDER</th><th>CUSTOMER</th><th>DATE</th><th>TOTAL</th><th>STATUS</th></tr></thead>
            <tbody>
              {s.recent.map((o) => (
                <tr key={o._id}><td>{o.orderNumber}</td><td>{o.shipping?.name}<br /><small className="muted">{o.email}</small></td><td>{fmtDate(o.createdAt)}</td><td>{money(o.total)}</td><td><span className={`status ${o.status}`}>{o.status}</span></td></tr>
              ))}
              {!s.recent.length && <tr><td colSpan={5} className="muted">No orders yet — place one from the store.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
