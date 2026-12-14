import { useEffect, useState } from 'react';
import { api, money } from '../../api.js';
import { useToast } from '../../context/ToastContext.jsx';
import { ProductImg } from '../../components/ui.jsx';

const CATS = ['clothing', 'caps', 'bags', 'shoes'];
const blank = () => ({
  sku: '', name: '', category: 'clothing', collectionLabel: 'Outerwear', description: '', price: 0, stock: 20, image: '',
  colors: [{ name: 'Graphite', hex: '#3a3f45', filter: 'none', metallic: false }],
  sizes: 'XS, S, M, L, XL', soldOutSizes: '', features: [{ value: '', label: '' }, { value: '', label: '' }, { value: '', label: '' }], active: true, sortOrder: 0,
});

export default function Products() {
  const [list, setList] = useState([]);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [edit, setEdit] = useState(null);
  const toast = useToast();

  const load = () => api('/products?all=1').then((d) => setList(d.products)).catch((e) => toast(e.message, { error: true }));
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const shown = list.filter((p) => (!cat || p.category === cat) && (!q || `${p.sku} ${p.name}`.toLowerCase().includes(q.toLowerCase())));

  const toggle = async (p) => {
    await api(`/products/${p._id}`, { method: 'PUT', body: { active: !p.active } });
    load();
  };
  const del = async (p) => {
    if (!window.confirm(`Delete ${p.name}? This cannot be undone.`)) return;
    try { await api(`/products/${p._id}`, { method: 'DELETE' }); toast('Product deleted'); load(); } catch (e) { toast(e.message, { error: true }); }
  };

  return (
    <>
      <div className="row"><div><h1>PRODUCTS</h1><p className="lead">{list.length} products on the rails</p></div>
        <button className="btn volt" onClick={() => setEdit(blank())}>+ NEW PRODUCT</button></div>
      <div className="toolbar">
        <input className="inp" placeholder="Search SKU or name" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="inp" style={{ maxWidth: 180 }} value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="">All categories</option>{CATS.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="card tbl-wrap">
        <table className="t">
          <thead><tr><th /><th>SKU</th><th>NAME</th><th>CATEGORY</th><th>PRICE</th><th>STOCK</th><th>SOLD</th><th>STATUS</th><th /></tr></thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p._id}>
                <td><ProductImg src={p.image} filter={p.colors?.[0]?.filter} className="th" /></td>
                <td>{p.sku}</td><td>{p.name}</td><td>{p.category}</td><td>{money(p.price)}</td>
                <td style={{ color: p.stock <= 5 ? 'var(--warn)' : undefined }}>{p.stock}</td><td>{p.sold}</td>
                <td><button className={`pill${p.active ? ' on' : ''}`} style={{ background: 'none', cursor: 'pointer' }} onClick={() => toggle(p)}>{p.active ? 'LIVE' : 'HIDDEN'}</button></td>
                <td style={{ whiteSpace: 'nowrap' }}>
                  <button className="btn sm" onClick={() => setEdit({ ...p, sizes: p.sizes.join(', '), soldOutSizes: p.soldOutSizes.join(', ') })}>EDIT</button>{' '}
                  <button className="btn sm danger" onClick={() => del(p)}>DELETE</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <style>{'.t .th{width:48px;height:48px}'}</style>
      </div>
      {edit && <ProductForm initial={edit} onClose={() => setEdit(null)} onSaved={() => { setEdit(null); load(); }} />}
    </>
  );
}

function ProductForm({ initial, onClose, onSaved }) {
  const [f, setF] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const toast = useToast();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const isNew = !f._id;

  const upload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append('image', file);
    try {
      const d = await api('/products/upload', { method: 'POST', form });
      setF((s) => ({ ...s, image: d.url }));
    } catch (e2) { setErr(e2.message); }
  };

  const setColor = (i, k, v) => setF({ ...f, colors: f.colors.map((c, j) => (j === i ? { ...c, [k]: v } : c)) });
  const setFeat = (i, k, v) => setF({ ...f, features: f.features.map((c, j) => (j === i ? { ...c, [k]: v } : c)) });
  const split = (s) => String(s).split(',').map((x) => x.trim()).filter(Boolean);

  const save = async (e) => {
    e.preventDefault();
    if (!f.image) return setErr('Upload a product image');
    setBusy(true);
    setErr('');
    const body = {
      ...f,
      price: Number(f.price), stock: Number(f.stock), sortOrder: Number(f.sortOrder) || 0,
      sizes: split(f.sizes), soldOutSizes: split(f.soldOutSizes),
      features: f.features.filter((x) => x.value || x.label),
      colors: f.colors.filter((c) => c.name),
    };
    try {
      await api(isNew ? '/products' : `/products/${f._id}`, { method: isNew ? 'POST' : 'PUT', body });
      toast(isNew ? 'Product created' : 'Product saved');
      onSaved();
    } catch (e2) { setErr(e2.message); } finally { setBusy(false); }
  };

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="card cut form" onSubmit={save}>
        <div className="row"><div className="h-label">{isNew ? 'NEW PRODUCT' : `EDIT ${f.sku}`}</div><button type="button" className="x" onClick={onClose}>✕</button></div>
        <div className="two">
          <div className="field"><label>SKU</label><input required value={f.sku} onChange={set('sku')} placeholder="KX-10" /></div>
          <div className="field"><label>NAME</label><input required value={f.name} onChange={set('name')} /></div>
        </div>
        <div className="two">
          <div className="field"><label>CATEGORY</label><select value={f.category} onChange={set('category')}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div className="field"><label>COLLECTION LABEL</label><input value={f.collectionLabel} onChange={set('collectionLabel')} /></div>
        </div>
        <div className="two">
          <div className="field"><label>PRICE (USD)</label><input type="number" min="0" step="1" required value={f.price} onChange={set('price')} /></div>
          <div className="field"><label>STOCK</label><input type="number" min="0" required value={f.stock} onChange={set('stock')} /></div>
        </div>
        <div className="field"><label>DESCRIPTION</label><textarea value={f.description} onChange={set('description')} /></div>
        <div className="two">
          <div className="field"><label>SIZES (COMMA SEPARATED)</label><input value={f.sizes} onChange={set('sizes')} /></div>
          <div className="field"><label>SOLD-OUT SIZES</label><input value={f.soldOutSizes} onChange={set('soldOutSizes')} placeholder="XS, XL" /></div>
        </div>

        <div className="field">
          <label>IMAGE (DARK BACKGROUND, SQUARE WORKS BEST)</label>
          <div className="row" style={{ justifyContent: 'flex-start' }}>
            <input type="file" accept="image/*" onChange={upload} />
            {f.image && <small className="muted">{f.image}</small>}
          </div>
        </div>

        <div className="field">
          <label>COLOURWAYS — NAME · SWATCH · CSS FILTER APPLIED TO THE IMAGE</label>
          <div style={{ display: 'grid', gap: 8 }}>
            {f.colors.map((c, i) => (
              <div className="color-row" key={i}>
                <input className="inp" placeholder="Colour name" value={c.name} onChange={(e) => setColor(i, 'name', e.target.value)} />
                <input type="color" value={c.hex} onChange={(e) => setColor(i, 'hex', e.target.value)} />
                <input className="inp" placeholder="none / hue-rotate(90deg)" value={c.filter} onChange={(e) => setColor(i, 'filter', e.target.value)} />
                <button type="button" className="btn sm danger" onClick={() => setF({ ...f, colors: f.colors.filter((_, j) => j !== i) })} disabled={f.colors.length < 2}>✕</button>
              </div>
            ))}
            <button type="button" className="btn sm" style={{ justifySelf: 'start' }} onClick={() => setF({ ...f, colors: [...f.colors, { name: '', hex: '#555555', filter: 'none' }] })}>+ COLOURWAY</button>
          </div>
          {f.image && (
            <div className="preview-strip" style={{ marginTop: 10 }}>
              {f.colors.map((c, i) => <ProductImg key={i} src={f.image} filter={c.filter} />)}
            </div>
          )}
        </div>

        <div className="field">
          <label>SPEC FEATURES (VALUE · LABEL)</label>
          <div style={{ display: 'grid', gap: 8 }}>
            {f.features.map((x, i) => (
              <div className="two" key={i}>
                <input className="inp" placeholder="3L" value={x.value} onChange={(e) => setFeat(i, 'value', e.target.value)} />
                <input className="inp" placeholder="Membrane" value={x.label} onChange={(e) => setFeat(i, 'label', e.target.value)} />
              </div>
            ))}
          </div>
        </div>
        <label className="row" style={{ justifyContent: 'flex-start', gap: 10 }}><input type="checkbox" checked={f.active} onChange={set('active')} style={{ accentColor: 'var(--volt)' }} /> Live on the store</label>
        {err && <div className="err">{err}</div>}
        <div className="row"><button type="button" className="btn" onClick={onClose}>CANCEL</button><button className="btn volt" disabled={busy}>{busy ? 'SAVING…' : 'SAVE PRODUCT'}</button></div>
      </form>
    </div>
  );
}
