import { useEffect, useState } from 'react';
import { api, fmtDate, money } from '../../api.js';
import { useToast } from '../../context/ToastContext.jsx';
import { OrderView } from '../OrderPage.jsx';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [view, setView] = useState(null);
  const toast = useToast();

  const load = () =>
    api(`/orders?status=${status}&q=${encodeURIComponent(q)}`)
      .then((d) => { setOrders(d.orders); setStatuses(d.statuses); })
      .catch((e) => toast(e.message, { error: true }));

  useEffect(() => { const t = setTimeout(load, 200); return () => clearTimeout(t); }, [status, q]); // eslint-disable-line react-hooks/exhaustive-deps

  const change = async (o, s) => {
    try {
      await api(`/orders/${o._id}/status`, { method: 'PATCH', body: { status: s } });
      toast(`${o.orderNumber} → ${s}`);
      load();
    } catch (e) { toast(e.message, { error: true }); }
  };

  return (
    <>
      <h1>ORDERS</h1>
      <p className="lead">Update status as orders move. Cancelling returns the stock to the rail.</p>
      <div className="toolbar">
        <input className="inp" placeholder="Order number, email or name" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="inp" style={{ maxWidth: 180 }} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>{statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="card tbl-wrap">
        <table className="t">
          <thead><tr><th>ORDER</th><th>CUSTOMER</th><th>ITEMS</th><th>TOTAL</th><th>PAYMENT</th><th>DATE</th><th>STATUS</th><th /></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id}>
                <td><b>{o.orderNumber}</b></td>
                <td>{o.shipping?.name}<br /><small className="muted">{o.email} · {o.shipping?.city}</small></td>
                <td>{o.items.reduce((s, l) => s + l.qty, 0)}</td>
                <td>{money(o.total)}</td>
                <td>{o.paymentMethod.toUpperCase()}</td>
                <td>{fmtDate(o.createdAt)}</td>
                <td>
                  <select className="inp" style={{ height: 34, width: 130 }} value={o.status} onChange={(e) => change(o, e.target.value)}>
                    {statuses.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td><button className="btn sm" onClick={() => setView(o)}>VIEW</button></td>
              </tr>
            ))}
            {!orders.length && <tr><td colSpan={8} className="muted">No orders match.</td></tr>}
          </tbody>
        </table>
      </div>
      {view && (
        <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && setView(null)}>
          <div style={{ width: 'min(760px,100%)' }}>
            <OrderView order={view} />
            {view.note && <div className="card" style={{ marginTop: 10 }}><div className="h-label">NOTE</div>{view.note}</div>}
            <button className="btn" style={{ marginTop: 10 }} onClick={() => setView(null)}>CLOSE</button>
          </div>
        </div>
      )}
    </>
  );
}
