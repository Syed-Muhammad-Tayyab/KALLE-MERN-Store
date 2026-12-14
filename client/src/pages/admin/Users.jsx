import { useEffect, useState } from 'react';
import { api, fmtDate, money } from '../../api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';

export default function Users() {
  const [users, setUsers] = useState([]);
  const { user: me } = useAuth();
  const toast = useToast();
  const load = () => api('/admin/users').then((d) => setUsers(d.users)).catch((e) => toast(e.message, { error: true }));
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const role = async (u) => {
    try { await api(`/admin/users/${u._id}/role`, { method: 'PATCH', body: { role: u.role === 'admin' ? 'customer' : 'admin' } }); load(); } catch (e) { toast(e.message, { error: true }); }
  };
  const del = async (u) => {
    if (!window.confirm(`Delete ${u.email}?`)) return;
    try { await api(`/admin/users/${u._id}`, { method: 'DELETE' }); load(); } catch (e) { toast(e.message, { error: true }); }
  };

  return (
    <>
      <h1>CUSTOMERS</h1>
      <p className="lead">{users.length} accounts</p>
      <div className="card tbl-wrap">
        <table className="t">
          <thead><tr><th>NAME</th><th>EMAIL</th><th>ROLE</th><th>ORDERS</th><th>SPENT</th><th>JOINED</th><th /></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td><td>{u.email}</td>
                <td><span className={`pill${u.role === 'admin' ? ' on' : ''}`}>{u.role.toUpperCase()}</span></td>
                <td>{u.orders}</td><td>{money(u.spent)}</td><td>{fmtDate(u.createdAt)}</td>
                <td style={{ whiteSpace: 'nowrap' }}>
                  {u._id !== me.id && (
                    <>
                      <button className="btn sm" onClick={() => role(u)}>{u.role === 'admin' ? 'MAKE CUSTOMER' : 'MAKE ADMIN'}</button>{' '}
                      <button className="btn sm danger" onClick={() => del(u)}>DELETE</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
