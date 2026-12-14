import { NavLink, Outlet } from 'react-router-dom';

const LINKS = [
  ['/admin', 'DASHBOARD', true],
  ['/admin/products', 'PRODUCTS'],
  ['/admin/orders', 'ORDERS'],
  ['/admin/users', 'CUSTOMERS'],
  ['/admin/subscribers', 'SUBSCRIBERS'],
];

export default function AdminLayout() {
  return (
    <div className="page admin" style={{ maxWidth: 1320 }}>
      <nav className="side" aria-label="Admin">
        <div className="h-label" style={{ padding: '0 14px 10px' }}>ADMIN</div>
        {LINKS.map(([to, label, end]) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>
        ))}
      </nav>
      <section><Outlet /></section>
    </div>
  );
}
