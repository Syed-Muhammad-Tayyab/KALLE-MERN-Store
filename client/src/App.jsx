import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import BagDrawer from './components/BagDrawer.jsx';
import SiteFoot from './components/SiteFoot.jsx';
import Store from './pages/Store.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderPage from './pages/OrderPage.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Account from './pages/Account.jsx';
import NotFound from './pages/NotFound.jsx';
import AdminLayout from './pages/admin/AdminLayout.jsx';
import Dashboard from './pages/admin/Dashboard.jsx';
import AdminProducts from './pages/admin/Products.jsx';
import AdminOrders from './pages/admin/Orders.jsx';
import AdminUsers from './pages/admin/Users.jsx';
import AdminSubscribers from './pages/admin/Subscribers.jsx';
import { useAuth } from './context/AuthContext.jsx';

function RequireAuth({ admin, children }) {
  const { user, ready } = useAuth();
  const loc = useLocation();
  if (!ready) return <div className="page"><p className="muted">Loading…</p></div>;
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(loc.pathname)}`} replace />;
  if (admin && user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  const { pathname } = useLocation();
  const isStore = pathname === '/';

  useEffect(() => {
    document.body.classList.toggle('is-store', isStore);
    if (!isStore) document.body.classList.remove('detail');
    window.scrollTo(0, 0);
  }, [isStore, pathname]);

  return (
    <>
      <div className="grid" />
      <div className="spot" />
      <div className="marks"><i /><i /><i /><i /></div>
      <Header />
      <BagDrawer />
      <Routes>
        <Route path="/" element={<Store />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order/:number" element={<OrderPage />} />
        <Route path="/track" element={<OrderPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/account" element={<RequireAuth><Account /></RequireAuth>} />
        <Route path="/admin" element={<RequireAuth admin><AdminLayout /></RequireAuth>}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="subscribers" element={<AdminSubscribers />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isStore && <SiteFoot />}
    </>
  );
}
