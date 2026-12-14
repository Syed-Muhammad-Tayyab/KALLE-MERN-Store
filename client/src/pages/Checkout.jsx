import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, money } from '../api.js';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { ProductImg } from '../components/ui.jsx';
import { FREE_FROM, SHIP_FEE } from '../components/BagDrawer.jsx';

export default function Checkout() {
  const { items, subtotal, clear, setQty, remove, lineKey } = useCart();
  const { user } = useAuth();
  const toast = useToast();
  const nav = useNavigate();
  const [f, setF] = useState({
    email: user?.email || '',
    name: user?.name || '',
    phone: user?.phone || '',
    line1: user?.address?.line1 || '',
    city: user?.address?.city || '',
    postalCode: user?.address?.postalCode || '',
    country: user?.address?.country || 'Pakistan',
    paymentMethod: 'cod',
    note: '',
  });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const ship = subtotal >= FREE_FROM || !subtotal ? 0 : SHIP_FEE;

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      const { order } = await api('/orders', {
        method: 'POST',
        body: {
          email: f.email,
          paymentMethod: f.paymentMethod,
          note: f.note,
          shipping: { name: f.name, phone: f.phone, line1: f.line1, city: f.city, postalCode: f.postalCode, country: f.country },
          items: items.map((l) => ({ productId: l.productId, colorIndex: l.colorIndex, size: l.size, qty: l.qty })),
        },
      });
      clear();
      toast(`Order ${order.orderNumber} placed`);
      nav(`/order/${order.orderNumber}?email=${encodeURIComponent(order.email)}&new=1`);
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setBusy(false);
    }
  };

  if (!items.length) {
    return (
      <div className="page">
        <h1>CHECKOUT</h1>
        <p className="lead">Your bag is empty.</p>
        <Link className="btn volt" to="/">BACK TO THE RAIL</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>CHECKOUT</h1>
      <p className="lead">{user ? `Signed in as ${user.email}` : <>Checking out as guest · <Link className="small-link" to="/login?next=/checkout">sign in</Link> to save this order to your account</>}</p>
      <div className="cols">
        <form className="card cut form" onSubmit={submit}>
          <div className="h-label">CONTACT</div>
          <div className="field"><label>EMAIL</label><input type="email" required value={f.email} onChange={set('email')} disabled={!!user} /></div>
          <div className="h-label" style={{ marginTop: 8 }}>SHIPPING</div>
          <div className="two">
            <div className="field"><label>FULL NAME</label><input required value={f.name} onChange={set('name')} /></div>
            <div className="field"><label>PHONE</label><input required value={f.phone} onChange={set('phone')} placeholder="+92 3xx xxxxxxx" /></div>
          </div>
          <div className="field"><label>ADDRESS</label><input required value={f.line1} onChange={set('line1')} placeholder="House, street, area" /></div>
          <div className="two">
            <div className="field"><label>CITY</label><input required value={f.city} onChange={set('city')} /></div>
            <div className="field"><label>POSTAL CODE</label><input value={f.postalCode} onChange={set('postalCode')} /></div>
          </div>
          <div className="field"><label>COUNTRY</label><input value={f.country} onChange={set('country')} /></div>
          <div className="h-label" style={{ marginTop: 8 }}>PAYMENT</div>
          <div className="choice">
            <label><input type="radio" name="pay" checked={f.paymentMethod === 'cod'} onChange={() => setF({ ...f, paymentMethod: 'cod' })} /> Cash on delivery</label>
            <label><input type="radio" name="pay" checked={f.paymentMethod === 'bank'} onChange={() => setF({ ...f, paymentMethod: 'bank' })} /> Bank transfer</label>
          </div>
          <div className="field"><label>ORDER NOTE (OPTIONAL)</label><textarea value={f.note} onChange={set('note')} maxLength={500} /></div>
          {err && <div className="err">{err}</div>}
          <button className="add" disabled={busy}>{busy ? 'PLACING ORDER…' : `PLACE ORDER · ${money(subtotal + ship)}`}</button>
        </form>

        <div className="card">
          <div className="h-label">ORDER SUMMARY</div>
          {items.map((l) => {
            const k = lineKey(l);
            return (
              <div className="line" key={k}>
                <ProductImg src={l.image} filter={l.filter} />
                <div>
                  <h4>{l.name}</h4>
                  <small>{l.colorName} · {l.size}</small>
                  <div className="qty sm" style={{ marginTop: 6 }}>
                    <button type="button" onClick={() => setQty(k, l.qty - 1)}>−</button><output>{l.qty}</output><button type="button" onClick={() => setQty(k, l.qty + 1)}>+</button>
                  </div>
                  <button type="button" className="rm" onClick={() => remove(k)}>REMOVE</button>
                </div>
                <b>{money(l.qty * l.price)}</b>
              </div>
            );
          })}
          <div style={{ display: 'grid', gap: 6, marginTop: 14 }}>
            <div className="row muted"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="row muted"><span>Shipping</span><span>{ship ? money(ship) : 'Free'}</span></div>
            <div className="row total"><span>Total</span><span>{money(subtotal + ship)}</span></div>
            {!!ship && <small className="muted">Free shipping on orders over {money(FREE_FROM)}.</small>}
          </div>
        </div>
      </div>
    </div>
  );
}
