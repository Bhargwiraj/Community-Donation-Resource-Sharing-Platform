import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getMyItems, getReceivedRequests } from '../../services/api';
import DashboardStats from '../../components/DashboardStats';
import LoadingSpinner from '../../components/LoadingSpinner';
import { 
  FaBox, 
  FaCheckCircle, 
  FaClock, 
  FaHourglassHalf, 
  FaPlusCircle, 
  FaList, 
  FaInbox, 
  FaHistory, 
  FaEye 
} from 'react-icons/fa';

const DonorDashboard = () => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [itemsRes, requestsRes] = await Promise.all([
          getMyItems(),
          getReceivedRequests()
        ]);

        if (itemsRes.data?.success) setItems(itemsRes.data.items || []);
        if (requestsRes.data?.success) setRequests(requestsRes.data.requests || []);
      } catch (err) {
        console.error('Failed to load donor dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <LoadingSpinner />;

  // Computed metrics
  const totalItems = items.length;
  const availableItems = items.filter(i => i.status === 'Available').length;
  const reservedItems = items.filter(i => i.status === 'Reserved').length;
  const donatedItems = items.filter(i => i.status === 'Donated').length;

  const pendingRequests = requests.filter(r => r.status === 'Pending').length;
  const acceptedRequests = requests.filter(r => r.status === 'Accepted').length;
  const completedDonations = requests.filter(r => r.status === 'Completed').length;

  const stats = [
    { label: 'Total Listed Items', value: totalItems, icon: <FaBox />, color: '#198754' },
    { label: 'Available Items', value: availableItems, icon: <FaCheckCircle />, color: '#0d6efd' },
    { label: 'Reserved Items', value: reservedItems, icon: <FaHourglassHalf />, color: '#ffc107' },
    { label: 'Pending Requests', value: pendingRequests, icon: <FaClock />, color: '#dc3545' },
    { label: 'Accepted Requests', value: acceptedRequests, icon: <FaCheckCircle />, color: '#6f42c1' },
    { label: 'Completed Handaways', value: completedDonations, icon: <FaHistory />, color: '#20c997' }
  ];

  return (
    <div className="donor-dashboard py-5 bg-light">
      <div className="container">
        {/* Welcome Banner */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center bg-white p-4 rounded-4 shadow-sm border mb-4">
          <div>
            <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-1 mb-2 fw-medium">
              Donor Portal
            </span>
            <h2 className="fw-bold mb-1">Welcome back, {user?.name}!</h2>
            <p className="text-muted small mb-0">Here is an overview of your listed resources and received donation requests.</p>
          </div>
          <div className="d-flex gap-2 mt-3 mt-md-0">
            <Link to="/donor/add" className="btn btn-success rounded-pill px-3 py-2 fw-medium shadow-sm d-flex align-items-center">
              <FaPlusCircle className="me-2" /> Add Donation
            </Link>
            <Link to="/donor/requests" className="btn btn-outline-success rounded-pill px-3 py-2 fw-medium d-flex align-items-center">
              <FaInbox className="me-2" /> Requests ({pendingRequests})
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <DashboardStats stats={stats} />

        <div className="row g-4 mt-2">
          {/* Recent Listings */}
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">My Recent Listings</h5>
                <Link to="/donor/my-items" className="text-success small fw-medium text-decoration-none">
                  View All ({items.length})
                </Link>
              </div>

              {items.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-muted mb-3">You haven't listed any items for donation yet.</p>
                  <Link to="/donor/add" className="btn btn-sm btn-success rounded-pill px-3">
                    Add Your First Item
                  </Link>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr className="small text-muted">
                        <th>Item</th>
                        <th>Category</th>
                        <th>Condition</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.slice(0, 5).map((item) => (
                        <tr key={item._id}>
                          <td>
                            <div className="d-flex align-items-center">
                              <img 
                                src={item.image ? (item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`) : 'https://via.placeholder.com/60'} 
                                alt={item.title} 
                                className="rounded-3 me-2" 
                                style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                                onError={(e) => { e.target.src = 'https://via.placeholder.com/60'; }}
                              />
                              <span className="fw-semibold small text-truncate" style={{ maxWidth: '140px' }} title={item.title}>
                                {item.title}
                              </span>
                            </div>
                          </td>
                          <td><span className="badge bg-light text-dark">{item.category}</span></td>
                          <td><small>{item.condition}</small></td>
                          <td>
                            <span className={`badge ${
                              item.status === 'Available' ? 'bg-success' : item.status === 'Reserved' ? 'bg-warning text-dark' : 'bg-secondary'
                            } rounded-pill`}>
                              {item.status}
                            </span>
                          </td>
                          <td>
                            <Link to={`/items/${item._id}`} className="btn btn-sm btn-outline-secondary p-1 rounded-circle" title="View">
                              <FaEye size={12} />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Recent Requests */}
          <div className="col-lg-5">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">Recent Requests</h5>
                <Link to="/donor/requests" className="text-success small fw-medium text-decoration-none">
                  Manage ({requests.length})
                </Link>
              </div>

              {requests.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-muted small">No requests received yet for your listed donations.</p>
                </div>
              ) : (
                <div className="list-group list-group-flush">
                  {requests.slice(0, 5).map((req) => (
                    <div key={req._id} className="list-group-item px-0 py-3 border-bottom">
                      <div className="d-flex justify-content-between align-items-start mb-1">
                        <h6 className="fw-bold mb-0 text-truncate" style={{ maxWidth: '180px' }}>
                          {req.item?.title || 'Donated Item'}
                        </h6>
                        <span className={`badge ${
                          req.status === 'Pending' ? 'bg-warning text-dark' :
                          req.status === 'Accepted' ? 'bg-primary' :
                          req.status === 'Completed' ? 'bg-success' : 'bg-secondary'
                        } rounded-pill`}>
                          {req.status}
                        </span>
                      </div>
                      <p className="text-muted small mb-1">
                        Requested by: <strong>{req.receiver?.name || 'Receiver'}</strong> ({req.receiver?.city || 'Local'})
                      </p>
                      <p className="text-secondary small text-truncate mb-2">
                        "{req.reason}"
                      </p>
                      <Link to="/donor/requests" className="btn btn-sm btn-outline-success py-0 px-2 rounded-pill small">
                        Review Request
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorDashboard;
