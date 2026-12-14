import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const CartCtx = createContext(null);
const KEY = 'kalle.bag';

const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};
const lineKey = (l) => `${l.productId}|${l.colorIndex}|${l.size}`;

export function CartProvider({ children }) {
  const [items, setItems] = useState(load);
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(0);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* storage blocked */ }
  }, [items]);

  const add = useCallback((line) => {
    setItems((prev) => {
      const k = lineKey(line);
      const hit = prev.find((l) => lineKey(l) === k);
      if (hit) return prev.map((l) => (lineKey(l) === k ? { ...l, qty: Math.min(9, l.qty + line.qty) } : l));
      return [...prev, line];
    });
    setBump((b) => b + 1);
  }, []);

  const setQty = useCallback((key, qty) => {
    setItems((prev) => prev.map((l) => (lineKey(l) === key ? { ...l, qty: Math.max(1, Math.min(9, qty)) } : l)));
  }, []);
  const remove = useCallback((key) => setItems((prev) => prev.filter((l) => lineKey(l) !== key)), []);
  const clear = useCallback(() => setItems([]), []);

  const count = items.reduce((s, l) => s + l.qty, 0);
  const subtotal = items.reduce((s, l) => s + l.qty * l.price, 0);

  const value = useMemo(
    () => ({ items, count, subtotal, add, setQty, remove, clear, open, setOpen, bump, lineKey }),
    [items, count, subtotal, add, setQty, remove, clear, open, bump]
  );
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export const useCart = () => useContext(CartCtx);
