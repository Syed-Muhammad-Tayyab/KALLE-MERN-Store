import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { money } from '../api.js';
import { Icon, ProductImg } from './ui.jsx';

export const FREE_FROM = 300;
export const SHIP_FEE = 15;

export default function BagDrawer() {
  const { items, subtotal, open, setOpen, setQty, remove, lineKey } = useCart();
  const nav = useNavigate();
  const left = Math.max(0, FREE_FROM - subtotal);

  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [open, setOpen]);

  return (
    <>
      <div className={`veil${open ? ' on' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`drawer${open ? ' on' : ''}`} aria-label="Your bag" aria-hidden={!open}>
        <div className="drawer-h">
          <h3>YOUR BAG · {items.reduce((s, l) => s + l.qty, 0)}</h3>
          <button className="ib" onClick={() => setOpen(false)} aria-label="Close bag"><Icon.close /></button>
        </div>
        <div className="drawer-b">
          {!items.length && <div className="empty">Your bag is empty.<br />Pull something off the rail.</div>}
          {items.map((l) => {
            const k = lineKey(l);
            return (
              <div className="line" key={k}>
                <ProductImg src={l.image} filter={l.filter} />
                <div>
                  <h4>{l.name}</h4>
                  <small>{l.colorName} · {l.size} · {money(l.price)}</small>
                  <div className="qty sm" style={{ marginTop: 8 }}>
                    <button onClick={() => setQty(k, l.qty - 1)} aria-label="Decrease">−</button>
                    <output>{l.qty}</output>
                    <button onClick={() => setQty(k, l.qty + 1)} aria-label="Increase">+</button>
                  </div>
                  <button className="rm" onClick={() => remove(k)}>REMOVE</button>
                </div>
                <b>{money(l.price * l.qty)}</b>
              </div>
            );
          })}
        </div>
        {!!items.length && (
          <div className="drawer-f">
            <div className="row muted" style={{ fontSize: 12 }}>
              <span>{left ? `${money(left)} away from free shipping` : 'Free shipping unlocked'}</span>
            </div>
            <div className="free-bar"><i style={{ width: `${Math.min(100, (subtotal / FREE_FROM) * 100)}%` }} /></div>
            <div className="row total"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <button className="add" onClick={() => { setOpen(false); nav('/checkout'); }}>CHECKOUT</button>
          </div>
        )}
      </aside>
    </>
  );
}
