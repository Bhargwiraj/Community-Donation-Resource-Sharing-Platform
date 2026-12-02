import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAdminUsers, deleteAdminUser } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ConfirmModal from '../../components/ConfirmModal';
import { toast } from 'react-toastify';
import { FaUsers, FaTrash, FaArrowLeft, FaShieldAlt } from 'react-icons/fa';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterRole, setFilterRole] = useState('All');

  // Delete modal
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await getAdminUsers();
      if (res.data?.success) {
        setUsers(res.data.users || []);
      }
    } catch (err) {
      console.error('Failed to load users:', err);
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDeleteConfirm = async () => {
    if (!userToDelete) return;
    try {
      const res = await deleteAdminUser(userToDelete._id);
      if (res.data?.success) {
        toast.success(`User ${userToDelete.name} and their associated items were removed.`);
        setUsers(users.filter(u => u._id !== userToDelete._id));
      }
    } catch (err) {
      console.error('Delete user error:', err);
      toast.error(err.response?.data?.message || 'Failed to delete user');
    } finally {
      setDeleteModalOpen(false);
      setUserToDelete(null);
    }
  };

  const displayedUsers = filterRole === 'All' 
    ? users 
    : users.filter(u => u.role === filterRole);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="manage-users-page py-5 bg-light">
      <div className="container">
        {/* Back Link & Header */}
        <div className="mb-3">
          <Link to="/admin/dashboard" className="btn btn-outline-secondary btn-sm rounded-pill px-3">
            <FaArrowLeft className="me-2" /> Back to Admin Dashboard
          </Link>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <h2 className="fw-bold mb-1">User Management</h2>
            <p className="text-muted small mb-0">Total of {users.length} registered accounts across the platform</p>
          </div>

          <div className="d-flex gap-2 mt-3 mt-md-0">
            {['All', 'donor', 'receiver', 'admin'].map((r) => (
              <button
                key={r}
                onClick={() => setFilterRole(r)}
                className={`btn btn-sm rounded-pill px-3 text-capitalize fw-medium ${
                  filterRole === r ? 'btn-primary text-white' : 'btn-white bg-white border text-dark'
                }`}
              >
                {r}s ({r === 'All' ? users.length : users.filter(u => u.role === r).length})
              </button>
            ))}
          </div>
        </div>

        <div className="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr className="small text-muted">
                  <th className="ps-4">User</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>City</th>
                  <th>Role</th>
                  <th>Joined Date</th>
                  <th className="text-end pe-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayedUsers.map((u) => (
                  <tr key={u._id}>
                    <td className="ps-4 fw-semibold text-dark">
                      {u.name} {u.role === 'admin' && <span className="badge bg-danger ms-1 small">Admin</span>}
                    </td>
                    <td><small className="text-muted">{u.email}</small></td>
                    <td><small className="text-muted">{u.phone}</small></td>
                    <td><small className="text-muted">{u.city || 'N/A'}</small></td>
                    <td>
                      <span className={`badge ${
                        u.role === 'admin' ? 'bg-danger' : u.role === 'donor' ? 'bg-success' : 'bg-primary'
                      } rounded-pill text-uppercase`} style={{ fontSize: '10px' }}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      <small className="text-muted">{new Date(u.createdAt).toLocaleDateString()}</small>
                    </td>
                    <td className="text-end pe-4">
                      {u.role !== 'admin' && (
                        <button 
                          onClick={() => { setUserToDelete(u); setDeleteModalOpen(true); }}
                          className="btn btn-sm btn-outline-danger rounded-pill px-2"
                          title="Remove User"
                        >
                          <FaTrash className="me-1" /> Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        <ConfirmModal 
          show={deleteModalOpen}
          title="Delete Community User"
          message={`Are you sure you want to delete user "${userToDelete?.name}" (${userToDelete?.email})? All donation items and requests created by this user will also be removed.`}
          confirmText="Yes, Permanently Delete User"
          variant="danger"
          onConfirm={handleDeleteConfirm}
          onCancel={() => { setDeleteModalOpen(false); setUserToDelete(null); }}
        />
      </div>
    </div>
  );
};

export default ManageUsers;
