import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import { api, money } from '../api.js';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { Icon } from '../components/ui.jsx';

const CATS = [['all', 'STORE'], ['clothing', 'CLOTHING'], ['caps', 'CAPS'], ['bags', 'BAGS'], ['shoes', 'SHOES']];
const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const spacing = () => (innerWidth < 760 ? 180 : 262);

export default function Store() {
  const [params, setParams] = useSearchParams();
  const cat = CATS.some(([k]) => k === params.get('c')) ? params.get('c') : 'clothing';
  const wanted = params.get('p');

  const [products, setProducts] = useState([]);
  const [railCat, setRailCat] = useState(null); // category the current products belong to
  const [status, setStatus] = useState('loading'); // loading | starting | ready | error
  const [errMsg, setErrMsg] = useState('');
  const [cur, setCur] = useState(-1);
  const [sel, setSel] = useState({}); // sku -> colour index
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(null);
  const [email, setEmail] = useState('');

  const cart = useCart();
  const toast = useToast();

  const sceneRef = useRef(null);
  const capRef = useRef(null);
  const slotRef = useRef(null);
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const itemEls = useRef([]);
  const S = useRef({ off: 0, vel: 0, targetOff: null, drag: null, hoverI: -1, moved: 0, SP: spacing(), detail: false, cap: '' });
  const live = useRef({}); // latest values/functions for long-lived listeners

  const P = products;
  const colorIdx = (p) => sel[p.sku] || 0;
  const filterOf = (p) => p.colors?.[colorIdx(p)]?.filter || 'none';

  // ---------- data ----------
  useEffect(() => {
    let alive = true;
    let retry;
    const load = () => {
      api(`/products?category=${cat}`)
        .then((d) => {
          if (!alive) return;
          itemEls.current = [];
          setProducts(d.products);
          setRailCat(cat);
          const SP = S.current.SP;
          const start = Math.min(2, Math.max(0, Math.floor((d.products.length - 1) / 2)));
          Object.assign(S.current, { off: start * SP, vel: 0, targetOff: null });
          setStatus('ready');
        })
        .catch((e) => {
          if (!alive) return;
          if ([0, 500, 502, 503, 504].includes(e.status)) {
            setStatus('starting');
            setErrMsg(e.status === 503 ? 'Warming up the database…' : 'Connecting to the API…');
            retry = setTimeout(load, 2000);
          } else {
            setStatus('error');
            setErrMsg(e.message);
          }
        });
    };
    if (S.current.detail) closeNow();
    setStatus((s) => (s === 'ready' ? 'ready' : 'loading'));
    load();
    return () => { alive = false; clearTimeout(retry); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cat]);

  // ---------- rail motion ----------
  const centreIdx = useCallback(() => {
    const n = live.current.P?.length || 1;
    return Math.max(0, Math.min(n - 1, Math.round(S.current.off / S.current.SP)));
  }, []);

  const goTo = useCallback((i) => {
    const n = live.current.P?.length || 1;
    S.current.targetOff = Math.max(0, Math.min(n - 1, i)) * S.current.SP;
    S.current.vel = 0;
  }, []);

  useEffect(() => {
    if (!P.length) return;
    let raf;
    const s = S.current;
    const maxOff = () => (P.length - 1) * s.SP;
    const layout = () => {
      const ci = centreIdx();
      itemEls.current.forEach((el, i) => {
        if (!el) return;
        const x = i * s.SP - s.off;
        const n = x / (innerWidth * 0.5);
        const z = -(Math.abs(n) ** 1.6) * 420;
        el.style.transform = `translate3d(${x}px,0,${z}px) rotateY(${-n * 24}deg)`;
        el.style.opacity = Math.max(0.15, 1 - Math.abs(n) * 0.55);
        el.style.zIndex = 100 - Math.round(Math.abs(x));
        el.classList.toggle('act', s.hoverI < 0 && i === ci);
      });
      const p = P[s.hoverI >= 0 ? s.hoverI : ci];
      const html = p ? `<b>${escapeHtml(p.name.toUpperCase())}</b><span>${money(p.price)}</span>` : '';
      if (capRef.current && html !== s.cap) { capRef.current.innerHTML = html; s.cap = html; }
    };
    const tick = () => {
      if (!s.drag) {
        if (s.targetOff != null) {
          s.off += (s.targetOff - s.off) * (reduce ? 1 : 0.12);
          if (Math.abs(s.targetOff - s.off) < 0.3) { s.off = s.targetOff; s.targetOff = null; }
        } else if (Math.abs(s.vel) > 0.05) {
          s.off += s.vel;
          s.vel *= 0.92;
        } else {
          const sn = centreIdx() * s.SP;
          if (Math.abs(sn - s.off) > 0.3) s.off += (sn - s.off) * 0.1;
        }
        if (s.off < 0) { s.off *= 0.85; s.vel = 0; }
        if (s.off > maxOff()) { s.off = maxOff() + (s.off - maxOff()) * 0.85; s.vel = 0; }
      }
      layout();
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [P, centreIdx]);

  // ---------- detail ----------
  const pickSize = (p, prev) => {
    const avail = p.sizes.filter((x) => !p.soldOutSizes.includes(x));
    if (avail.includes(prev)) return prev;
    if (avail.includes('M')) return 'M';
    return avail[0] || null;
  };
  const fill = (i) => {
    const p = P[i];
    setCur(i);
    setSize((prev) => pickSize(p, prev));
    setQty(1);
    setAdded(null);
  };

  function flip(fromEl, toEl, src, filter, dur, done) {
    if (!fromEl || !toEl) return done && done();
    const a = fromEl.getBoundingClientRect();
    const b = toEl.getBoundingClientRect();
    const f = document.createElement('div');
    f.className = 'flyer';
    const im = document.createElement('img');
    im.src = src;
    im.style.filter = filter;
    f.appendChild(im);
    Object.assign(f.style, { left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, height: `${b.height}px` });
    document.body.appendChild(f);
    const an = f.animate(
      [{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})` }, { transform: 'none' }],
      { duration: reduce ? 1 : dur, easing: 'cubic-bezier(.2,.8,.2,1)' }
    );
    an.onfinish = () => { f.remove(); done && done(); };
  }

  const open = (i) => {
    const p = P[i];
    if (!p) return;
    goTo(i);
    flushSync(() => fill(i));
    const from = itemEls.current[i]?.querySelector('img');
    slotRef.current.classList.add('out');
    itemEls.current[i].style.visibility = 'hidden';
    document.body.classList.add('detail');
    S.current.detail = true;
    flip(from, slotRef.current, p.image, filterOf(p), 750, () => slotRef.current?.classList.remove('out'));
    setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 400);
  };

  function closeNow() {
    document.body.classList.remove('detail');
    S.current.detail = false;
    slotRef.current?.classList.add('out');
    itemEls.current.forEach((el) => el && (el.style.visibility = ''));
  }

  const close = () => {
    const i = cur;
    const el = itemEls.current[i];
    const p = P[i];
    document.body.classList.remove('detail');
    S.current.detail = false;
    slotRef.current.classList.add('out');
    if (!el || !p) return;
    flip(slotRef.current, el.querySelector('img'), p.image, filterOf(p), 650, () => {
      el.style.visibility = '';
      el.focus({ preventScroll: true });
    });
    if (params.get('p')) setParams({ c: cat }, { replace: true });
  };

  const step = (dir) => {
    const slot = slotRef.current;
    const n = (cur + dir + P.length) % P.length;
    slot.animate(
      [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-dir * 60}px) rotateY(${dir * 25}deg)` }],
      { duration: reduce ? 1 : 220, easing: 'ease-in' }
    ).onfinish = () => {
      if (itemEls.current[cur]) itemEls.current[cur].style.visibility = '';
      if (itemEls.current[n]) itemEls.current[n].style.visibility = 'hidden';
      S.current.off = n * S.current.SP;
      flushSync(() => fill(n));
      slot.animate(
        [{ opacity: 0, transform: `translateX(${dir * 60}px) rotateY(${-dir * 25}deg)` }, { opacity: 1, transform: 'none' }],
        { duration: reduce ? 1 : 380, easing: 'cubic-bezier(.2,.8,.2,1)' }
      );
      panelRef.current?.animate([{ opacity: 0.3, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300 });
    };
  };

  // Open a product requested via ?p=SKU (from search)
  useEffect(() => {
    if (status !== 'ready' || railCat !== cat || !wanted || S.current.detail) return;
    const i = P.findIndex((p) => p.sku === wanted);
    if (i < 0) return;
    S.current.off = i * S.current.SP;
    const t = setTimeout(() => live.current.open(i), 120);
    return () => clearTimeout(t);
  }, [status, wanted, P, railCat, cat]);

  live.current = { P, open, close, step, goTo, centreIdx };

  // ---------- input ----------
  useEffect(() => {
    const s = S.current;
    const scene = sceneRef.current;
    const blocked = () => document.querySelector('.drawer.on, .search.on');
    const onWheel = (e) => {
      if (s.detail || blocked()) return;
      e.preventDefault();
      s.targetOff = null;
      s.vel += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 0.06;
    };
    const onDown = (e) => {
      s.drag = { x: e.clientX, o: s.off, lx: e.clientX };
      s.moved = 0;
      s.targetOff = null;
      s.vel = 0;
      scene.classList.add('drag');
    };
    const onMove = (e) => {
      if (!s.drag) return;
      const dx = e.clientX - s.drag.x;
      s.moved = Math.max(s.moved, Math.abs(dx));
      s.off = s.drag.o - dx;
      s.vel = -(e.clientX - s.drag.lx) * 0.8;
      s.drag.lx = e.clientX;
    };
    const onUp = () => { s.drag = null; scene.classList.remove('drag'); };
    const onKey = (e) => {
      if (blocked() || /input|textarea|select/i.test(e.target.tagName)) return;
      const L = live.current;
      if (e.key === 'ArrowRight') s.detail ? L.step(1) : L.goTo(L.centreIdx() + 1);
      if (e.key === 'ArrowLeft') s.detail ? L.step(-1) : L.goTo(L.centreIdx() - 1);
      if (e.key === 'Escape' && s.detail) L.close();
    };
    const onResize = () => {
      const c = live.current.centreIdx();
      s.SP = spacing();
      s.off = c * s.SP;
    };
    scene.addEventListener('wheel', onWheel, { passive: false });
    scene.addEventListener('pointerdown', onDown);
    addEventListener('pointermove', onMove);
    addEventListener('pointerup', onUp);
    addEventListener('keydown', onKey);
    addEventListener('resize', onResize);
    return () => {
      scene.removeEventListener('wheel', onWheel);
      scene.removeEventListener('pointerdown', onDown);
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerup', onUp);
      removeEventListener('keydown', onKey);
      removeEventListener('resize', onResize);
      document.body.classList.remove('detail');
    };
  }, []);

  // ---------- actions ----------
  const p = cur >= 0 ? P[cur] : null;
  const ci = p ? colorIdx(p) : 0;

  const addToBag = () => {
    if (!p || !size) return;
    cart.add({
      productId: p._id, sku: p.sku, name: p.name, image: p.image, price: p.price,
      colorIndex: ci, colorName: p.colors[ci]?.name, filter: p.colors[ci]?.filter, size, qty,
    });
    setAdded(`ADDED · ${size} × ${qty}`);
    toast(`${p.name} (${size}) added to bag`);
  };

  const subscribe = async (e) => {
    e.preventDefault();
    try {
      const d = await api('/newsletter', { method: 'POST', body: { email, interest: cat } });
      toast(d.message);
      setEmail('');
    } catch (err) {
      toast(err.message, { error: true });
    }
  };

  const pickCat = (k) => {
    if (k === cat) return;
    setParams({ c: k });
  };

  return (
    <>
      <button className="ib back" onClick={close} aria-label="Back to rail"><Icon.left /></button>
      <div className="store-label">VIRTUAL STORE</div>

      <main className="scene" ref={sceneRef} aria-label="Product rail">
        <div className="rig">
          <div className="bar" />
          <div>
            {P.map((it, i) => (
              <div
                key={it._id}
                className="item"
                tabIndex={0}
                role="button"
                aria-label={`${it.name}, ${money(it.price)}`}
                ref={(el) => { itemEls.current[i] = el; }}
                onPointerEnter={() => { S.current.hoverI = i; }}
                onPointerLeave={() => { S.current.hoverI = -1; }}
                onFocus={() => goTo(i)}
                onClick={() => { if (S.current.moved > 6) return; open(i); }}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } }}
              >
                <div className="swing">
                  <img src={it.image} alt="" draggable="false" style={{ filter: filterOf(it) }} />
                  <div className="br"><i /><i /><i /><i /><b>{it.sku}</b></div>
                  {it.stock === 0 && <span className="soldout-tag">SOLD OUT</span>}
                </div>
              </div>
            ))}
          </div>
          <div className="floor" />
        </div>
      </main>

      <div className="caption" ref={capRef} />
      {status === 'ready' && P.length > 0 && <div className="hint">Drag, scroll or use ← → · Click a piece to take it off the rail</div>}

      {(status === 'loading' || status === 'starting') && (
        <div className="rail-state"><span className="pulse" />{status === 'starting' ? errMsg.toUpperCase() : 'LOADING THE RAIL'}</div>
      )}
      {status === 'error' && <div className="rail-state" style={{ color: 'var(--danger)' }}>{errMsg}</div>}
      {status === 'ready' && !P.length && (
        <form className="drop card cut" onSubmit={subscribe}>
          <h3>{cat.toUpperCase()} DROP</h3>
          <p>This rail is empty right now. Leave your email and we&apos;ll ping you when the drop lands.</p>
          <div className="row">
            <input className="inp" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" aria-label="Email" />
            <button className="btn volt">NOTIFY ME</button>
          </div>
        </form>
      )}

      <section className="detail-view" aria-live="polite">
        <div className="stagebox">
          <button className="ib arrow l" onClick={() => step(-1)} aria-label="Previous item"><Icon.left /></button>
          <div className="slot out" ref={slotRef}>
            {p && <img src={p.image} alt={p.name} draggable="false" style={{ filter: filterOf(p) }} />}
          </div>
          <div className="plinth" />
          <button className="ib arrow r" onClick={() => step(1)} aria-label="Next item"><Icon.right /></button>
        </div>
        <aside className="panel" ref={panelRef}>
          {p && (
            <>
              <div className="meta">
                <span>{p.collectionLabel.toUpperCase()} // {p.sku}</span>
                <button className="x" ref={closeRef} onClick={close} aria-label="Close">✕</button>
              </div>
              <h2>{p.name}</h2>
              <div className="price">{money(p.price)}</div>
              <div className="sub">{p.colors[ci]?.name}</div>
              {p.description && <p className="desc">{p.description}</p>}
              {p.stock > 0 && p.stock <= 5 && <div className="stock-note">ONLY {p.stock} LEFT</div>}
              <div className="lbl">COLOUR · {p.colors[ci]?.name?.toUpperCase()}</div>
              <div className="sw">
                {p.colors.map((c, k) => (
                  <button
                    key={c.name}
                    aria-label={c.name}
                    aria-pressed={k === ci}
                    style={{ background: c.metallic ? 'linear-gradient(135deg,#f3f5f7,#8b9199 50%,#e3e6ea)' : c.hex }}
                    onClick={() => { setSel((s) => ({ ...s, [p.sku]: k })); setAdded(null); }}
                  />
                ))}
              </div>
              <div className="lbl">SELECT SIZE</div>
              <div className="sz">
                {p.sizes.map((x) => (
                  <button key={x} aria-pressed={x === size} disabled={p.soldOutSizes.includes(x)} onClick={() => { setSize(x); setAdded(null); }}>{x}</button>
                ))}
              </div>
              <div className="lbl">QUANTITY</div>
              <div className="qty">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">−</button>
                <output>{qty}</output>
                <button onClick={() => setQty((q) => Math.min(9, Math.min(p.stock || 9, q + 1)))} aria-label="Increase">+</button>
              </div>
              <button className={`add${added ? ' done' : ''}`} onClick={addToBag} disabled={!p.stock || !size}>
                {!p.stock ? 'SOLD OUT' : added || 'ADD TO BAG'}
              </button>
              <div className="feat">{p.features.map((f) => <div key={f.label}><b>{f.value}</b>{f.label}</div>)}</div>
            </>
          )}
        </aside>
      </section>

      <nav className="dock" aria-label="Categories">
        {CATS.map(([k, label]) => (
          <button key={k} aria-pressed={k === cat} onClick={() => pickCat(k)}>{label}</button>
        ))}
      </nav>
      <div className="foot">Sample catalogue · Product renders generated for this concept<br />Developed by Syed Muhammad Tayyab</div>
    </>
  );
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
