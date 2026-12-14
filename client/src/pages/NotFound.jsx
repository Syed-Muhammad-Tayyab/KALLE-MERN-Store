import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page" style={{ textAlign: 'center', paddingTop: 200 }}>
      <h1>404 // OFF THE RAIL</h1>
      <p className="lead">This page isn&apos;t hanging anywhere.</p>
      <Link className="btn volt" to="/">BACK TO THE STORE</Link>
    </div>
  );
}
