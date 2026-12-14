import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { api, fmtDate, money } from '../api.js';
import { ProductImg } from '../components/ui.jsx';

const FLOW = ['pending', 'confirmed', 'shipped', 'delivered'];

export function OrderView({ order }) {
  const at = FLOW.indexOf(order.status);
  return (
    <div className="card cut">
      <div className="row">
        <div>
          <div className="h-label">ORDER</div>
          <h2 style={{ margin: '4px 0', letterSpacing: '.1em' }}>{order.orderNumber}</h2>
          <small className="muted">{fmtDate(order.createdAt)} · {order.paymentMethod === 'cod' ? 'Cash on delivery' : 'Bank transfer'}</small>
        </div>
        <span className={`status ${order.status}`}>{order.status}</span>
      </div>
      {order.status === 'cancelled' ? (
        <p className="err" style={{ marginTop: 16 }}>This order was cancelled.</p>
      ) : (
        <div className="timeline">{FLOW.map((s, i) => <div key={s} className={i <= at ? 'on' : ''}>{s}</div>)}</div>
      )}
      {order.items.map((l, i) => (
        <div className="line" key={i}>
          <ProductImg src={l.image} filter={l.filter} />
          <div><h4>{l.name}</h4><small>{l.color} · {l.size} · {l.qty} × {money(l.price)}</small></div>
          <b>{money(l.qty * l.price)}</b>
        </div>
      ))}
      <div style={{ display: 'grid', gap: 6, marginTop: 14 }}>
        <div className="row muted"><span>Subtotal</span><span>{money(order.subtotal)}</span></div>
        <div className="row muted"><span>Shipping</span><span>{order.shippingFee ? money(order.shippingFee) : 'Free'}</span></div>
        <div className="row total"><span>Total</span><span>{money(order.total)}</span></div>
      </div>
      <div style={{ marginTop: 16 }} className="muted">
        Ship to: {order.shipping.name}, {order.shipping.line1}, {order.shipping.city} {order.shipping.postalCode} · {order.shipping.phone}
      </div>
    </div>
  );
}

export default function OrderPage() {
  const { number } = useParams();
  const [qs] = useSearchParams();
  const nav = useNavigate();
  const [order, setOrder] = useState(null);
  const [err, setErr] = useState('');
  const [form, setForm] = useState({ number: number || '', email: qs.get('email') || '' });

  useEffect(() => {
    if (!number) return;
    setErr('');
    api(`/orders/track?number=${encodeURIComponent(number)}&email=${encodeURIComponent(qs.get('email') || '')}`)
      .then((d) => setOrder(d.order))
      .catch((e) => setErr(e.message));
  }, [number, qs]);

  const look = (e) => {
    e.preventDefault();
    nav(`/order/${form.number.trim().toUpperCase()}?email=${encodeURIComponent(form.email.trim())}`);
  };

  return (
    <div className="page" style={{ maxWidth: 820 }}>
      {qs.get('new') && order ? (
        <>
          <h1>THANK YOU</h1>
          <p className="lead">Your order is in. A confirmation is saved under <b>{order.email}</b> — keep your order number to track it.</p>
        </>
      ) : (
        <>
          <h1>TRACK ORDER</h1>
          <p className="lead">Enter your order number and the email you used at checkout.</p>
        </>
      )}
      {!order && (
        <form className="card form" onSubmit={look} style={{ marginBottom: 18 }}>
          <div className="two">
            <div className="field"><label>ORDER NUMBER</label><input required value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} placeholder="KL-XXXXXXXXX" /></div>
            <div className="field"><label>EMAIL</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          </div>
          <button className="btn volt">FIND ORDER</button>
          {err && <div className="err">{err}</div>}
        </form>
      )}
      {order && <OrderView order={order} />}
      <p style={{ marginTop: 22 }}><Link className="small-link" to="/">← Back to the rail</Link></p>
    </div>
  );
}
