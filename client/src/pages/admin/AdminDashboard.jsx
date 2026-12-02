import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAdminDashboard } from '../../services/api';
import DashboardStats from '../../components/DashboardStats';
import LoadingSpinner from '../../components/LoadingSpinner';
import { 
  FaUsers, 
  FaHandHoldingHeart, 
  FaHandsHelping, 
  FaBoxOpen, 
  FaCheckCircle, 
  FaHourglassHalf, 
  FaClipboardList, 
  FaHistory, 
  FaEye 
} from 'react-icons/fa';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        setLoading(true);
        const res = await getAdminDashboard();
        if (res.data?.success) {
          setData(res.data);
        }
      } catch (err) {
        console.error('Failed to load admin stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  if (loading) return <LoadingSpinner />;

  const stats = data?.stats || {};

  const statsList = [
    { label: 'Total Registered Users', value: stats.totalUsers || 0, icon: <FaUsers />, color: '#0d6efd' },
    { label: 'Registered Donors', value: stats.totalDonors || 0, icon: <FaHandHoldingHeart />, color: '#198754' },
    { label: 'Registered Receivers', value: stats.totalReceivers || 0, icon: <FaHandsHelping />, color: '#6f42c1' },
    { label: 'Total Donation Items', value: stats.totalItems || 0, icon: <FaBoxOpen />, color: '#fd7e14' },
    { label: 'Available Items', value: stats.availableItems || 0, icon: <FaCheckCircle />, color: '#20c997' },
    { label: 'Reserved Items', value: stats.reservedItems || 0, icon: <FaHourglassHalf />, color: '#ffc107' },
    { label: 'Total Requests', value: stats.totalRequests || 0, icon: <FaClipboardList />, color: '#d63384' },
    { label: 'Completed Rehomed', value: stats.completedDonations || 0, icon: <FaHistory />, color: '#198754' }
  ];

  return (
    <div className="admin-dashboard py-5 bg-light">
      <div className="container">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center bg-white p-4 rounded-4 shadow-sm border mb-4">
          <div>
            <span className="badge bg-danger bg-opacity-10 text-danger rounded-pill px-3 py-1 mb-2 fw-medium">
              Administrator Oversight
            </span>
            <h2 className="fw-bold mb-1">Platform Administration</h2>
            <p className="text-muted small mb-0">Live community statistics, listing verification, and user management</p>
          </div>
          <div className="d-flex flex-wrap gap-2 mt-3 mt-md-0">
            <Link to="/admin/users" className="btn btn-outline-primary rounded-pill px-3 py-2 fw-medium btn-sm">
              Manage Users
            </Link>
            <Link to="/admin/items" className="btn btn-outline-success rounded-pill px-3 py-2 fw-medium btn-sm">
              Manage Items
            </Link>
            <Link to="/admin/requests" className="btn btn-outline-dark rounded-pill px-3 py-2 fw-medium btn-sm">
              All Requests
            </Link>
          </div>
        </div>

        {/* Platform Metrics */}
        <DashboardStats stats={statsList} />

        <div className="row g-4 mt-2">
          {/* Recent Platform Items */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">Latest Donation Listings</h5>
                <Link to="/admin/items" className="text-success small fw-medium text-decoration-none">
                  View All
                </Link>
              </div>

              {(!data?.recentItems || data.recentItems.length === 0) ? (
                <p className="text-muted small py-3">No items listed yet.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr className="small text-muted">
                        <th>Title</th>
                        <th>Category</th>
                        <th>Donor</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.recentItems.map((item) => (
                        <tr key={item._id}>
                          <td className="fw-semibold small text-truncate" style={{ maxWidth: '140px' }}>
                            {item.title}
                          </td>
                          <td><span className="badge bg-light text-dark">{item.category}</span></td>
                          <td><small className="text-muted">{item.donor?.name || 'User'}</small></td>
                          <td>
                            <span className={`badge ${
                              item.status === 'Available' ? 'bg-success' : item.status === 'Reserved' ? 'bg-warning text-dark' : 'bg-secondary'
                            } rounded-pill`}>
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Recent Platform Requests */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">Recent Platform Requests</h5>
                <Link to="/admin/requests" className="text-success small fw-medium text-decoration-none">
                  View All
                </Link>
              </div>

              {(!data?.recentRequests || data.recentRequests.length === 0) ? (
                <p className="text-muted small py-3">No requests created yet.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr className="small text-muted">
                        <th>Item</th>
                        <th>Receiver</th>
                        <th>Donor</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.recentRequests.map((req) => (
                        <tr key={req._id}>
                          <td className="fw-semibold small text-truncate" style={{ maxWidth: '140px' }}>
                            {req.item?.title || 'Item'}
                          </td>
                          <td><small className="text-muted">{req.receiver?.name || 'Receiver'}</small></td>
                          <td><small className="text-muted">{req.donor?.name || 'Donor'}</small></td>
                          <td>
                            <span className={`badge ${
                              req.status === 'Pending' ? 'bg-warning text-dark' :
                              req.status === 'Accepted' ? 'bg-primary' :
                              req.status === 'Completed' ? 'bg-success' : 'bg-secondary'
                            } rounded-pill`}>
                              {req.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
