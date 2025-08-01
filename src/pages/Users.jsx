import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUsers, blockUser, unblockUser, deleteUser, logout } from '../api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getUsers();
        setUsers(response.users);
      } catch (err) {
        setError(err.error || 'Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleBlock = async (userId) => {
    try {
      await blockUser(userId);
      setUsers(users.map(user => 
        user.id === userId ? { ...user, status: 'blocked' } : user
      ));
    } catch (err) {
      setError(err.error || 'Failed to block user');
    }
  };

  const handleUnblock = async (userId) => {
    try {
      await unblockUser(userId);
      setUsers(users.map(user => 
        user.id === userId ? { ...user, status: 'active' } : user
      ));
    } catch (err) {
      setError(err.error || 'Failed to unblock user');
    }
  };

  const handleDelete = async (userId) => {
    try {
      await deleteUser(userId);
      setUsers(users.filter(user => user.id !== userId));
    } catch (err) {
      setError(err.error || 'Failed to delete user');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>User Management</h2>
      <button onClick={handleLogout}>Logout</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.status}</td>
              <td>
                {user.status === 'active' ? (
                  <button onClick={() => handleBlock(user.id)}>Block</button>
                ) : (
                  <button onClick={() => handleUnblock(user.id)}>Unblock</button>
                )}
                <button onClick={() => handleDelete(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}