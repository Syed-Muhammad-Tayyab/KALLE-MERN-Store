import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { Icon, LogoMark } from './ui.jsx';
import SearchOverlay from './SearchOverlay.jsx';

export default function Header() {
  const { count, bump, setOpen } = useCart();
  const { user } = useAuth();
  const [search, setSearch] = useState(false);
  const countRef = useRef(null);
  const nav = useNavigate();

  // Replays the bump animation each time something is added to the bag.
  useEffect(() => {
    const c = countRef.current;
    if (!c || !bump) return;
    c.classList.remove('bump');
    void c.offsetWidth;
    c.classList.add('bump');
  }, [bump]);

  useEffect(() => {
    const k = (e) => {
      if (e.key === '/' && !/input|textarea|select/i.test(e.target.tagName)) { e.preventDefault(); setSearch(true); }
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, []);

  return (
    <>
      <header className="top">
        <div className="credit">Developed by Syed Muhammad Tayyab</div>
        <Link to="/" className="logo" aria-label="KALLE home"><LogoMark />KALLE</Link>
        <div className="tools">
          <button className="ib" aria-label="Search (/)" onClick={() => setSearch(true)}><Icon.search /></button>
          {user?.role === 'admin' && <Link className="ib" to="/admin" aria-label="Admin"><Icon.admin /></Link>}
          <button className="ib" aria-label={user ? 'Account' : 'Sign in'} onClick={() => nav(user ? '/account' : '/login')}><Icon.user /></button>
          <button className="ib" aria-label="Bag" onClick={() => setOpen(true)}>
            <Icon.bag /><span className="count" ref={countRef}>{count}</span>
          </button>
        </div>
      </header>
      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  );
}
