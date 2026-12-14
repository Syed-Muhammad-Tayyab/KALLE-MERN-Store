import { Link } from 'react-router-dom';

export default function SiteFoot() {
  return (
    <footer className="site-foot">
      <span>© {new Date().getFullYear()} KALLE Virtual Store · Developed by Syed Muhammad Tayyab</span>
      <span>
        <Link className="small-link" to="/">Store</Link> · <Link className="small-link" to="/track">Track order</Link> · <Link className="small-link" to="/account">Account</Link>
      </span>
    </footer>
  );
}
