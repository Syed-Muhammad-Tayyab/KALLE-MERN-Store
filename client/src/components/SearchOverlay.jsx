import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, money } from '../api.js';
import { ProductImg } from './ui.jsx';

export default function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState('');
  const [res, setRes] = useState([]);
  const [busy, setBusy] = useState(false);
  const input = useRef(null);
  const nav = useNavigate();

  useEffect(() => {
    if (open) input.current?.focus();
    else setQ('');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      setBusy(true);
      api(`/products?q=${encodeURIComponent(q)}`)
        .then((d) => setRes(d.products))
        .catch(() => setRes([]))
        .finally(() => setBusy(false));
    }, 180);
    return () => clearTimeout(t);
  }, [q, open]);

  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [open, onClose]);

  const go = (p) => {
    onClose();
    nav(`/?c=${p.category}&p=${p.sku}`);
  };

  return (
    <>
      <div className={`veil${open ? ' on' : ''}`} onClick={onClose} />
      <div className={`search${open ? ' on' : ''}`} role="dialog" aria-label="Search products" aria-hidden={!open}>
        <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search parka, volt, bags, KX-05…" aria-label="Search" />
        <div className="results">
          {res.map((p) => (
            <button key={p._id} className="res" onClick={() => go(p)}>
              <ProductImg src={p.image} filter={p.colors?.[0]?.filter} />
              <b>{p.name}</b>
              <span>{money(p.price)}</span>
            </button>
          ))}
        </div>
        {open && !busy && q && !res.length && <div className="empty">Nothing on the rail matches “{q}”.</div>}
      </div>
    </>
  );
}
