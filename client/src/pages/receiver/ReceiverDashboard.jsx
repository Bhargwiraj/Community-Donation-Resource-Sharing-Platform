import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getMyRequests } from '../../services/api';
import DashboardStats from '../../components/DashboardStats';
import LoadingSpinner from '../../components/LoadingSpinner';
import { 
  FaClipboardList, 
  FaClock, 
  FaCheckCircle, 
  FaTimesCircle, 
  FaHistory, 
  FaSearch, 
  FaEye, 
  FaHandHoldingHeart 
} from 'react-icons/fa';

const ReceiverDashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);
        const res = await getMyRequests();
        if (res.data?.success) {
          setRequests(res.data.requests || []);
        }
      } catch (err) {
        console.error('Failed to load receiver requests:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  if (loading) return <LoadingSpinner />;

  // Metric computations
  const totalRequests = requests.length;
  const pendingRequests = requests.filter(r => r.status === 'Pending').length;
  const acceptedRequests = requests.filter(r => r.status === 'Accepted').length;
  const rejectedRequests = requests.filter(r => r.status === 'Rejected').length;
  const completedDonations = requests.filter(r => r.status === 'Completed').length;

  const stats = [
    { label: 'Total Requests', value: totalRequests, icon: <FaClipboardList />, color: '#0d6efd' },
    { label: 'Pending Requests', value: pendingRequests, icon: <FaClock />, color: '#ffc107' },
    { label: 'Accepted Requests', value: acceptedRequests, icon: <FaCheckCircle />, color: '#198754' },
    { label: 'Completed Received', value: completedDonations, icon: <FaHistory />, color: '#20c997' },
    { label: 'Declined / Cancelled', value: rejectedRequests, icon: <FaTimesCircle />, color: '#dc3545' }
  ];

  return (
    <div className="receiver-dashboard py-5 bg-light">
      <div className="container">
        {/* Welcome Banner */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center bg-white p-4 rounded-4 shadow-sm border mb-4">
          <div>
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-1 mb-2 fw-medium">
              Receiver Portal
            </span>
            <h2 className="fw-bold mb-1">Welcome back, {user?.name}!</h2>
            <p className="text-muted small mb-0">Track your item requests, donor updates, and received community resources.</p>
          </div>
          <div className="d-flex gap-2 mt-3 mt-md-0">
            <Link to="/browse" className="btn btn-success rounded-pill px-4 py-2 fw-medium shadow-sm d-flex align-items-center">
              <FaSearch className="me-2" /> Find More Items
            </Link>
            <Link to="/receiver/my-requests" className="btn btn-outline-primary rounded-pill px-3 py-2 fw-medium d-flex align-items-center">
              <FaClipboardList className="me-2" /> All Requests
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <DashboardStats stats={stats} />

        {/* Active & Recent Requests */}
        <div className="card border-0 shadow-sm rounded-4 p-4 bg-white mt-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">Recent Request Activities</h5>
            <Link to="/receiver/my-requests" className="text-success small fw-medium text-decoration-none">
              View All ({requests.length})
            </Link>
          </div>

          {requests.length === 0 ? (
            <div className="text-center py-5">
              <FaHandHoldingHeart size={48} className="text-muted mb-3" />
              <h5 className="fw-bold text-dark">No donation requests yet</h5>
              <p className="text-muted small mb-3">Browse available resources in your city and request what you need.</p>
              <Link to="/browse" className="btn btn-success rounded-pill px-4">
                Explore Items Now
              </Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr className="small text-muted">
                    <th>Item Requested</th>
                    <th>Category</th>
                    <th>Donor Name</th>
                    <th>City</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.slice(0, 6).map((req) => (
                    <tr key={req._id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <img 
                            src={req.item?.image ? (req.item.image.startsWith('http') ? req.item.image : `http://localhost:5000${req.item.image}`) : 'https://via.placeholder.com/50'} 
                            alt={req.item?.title} 
                            className="rounded-3 me-2" 
                            style={{ width: '44px', height: '44px', objectFit: 'cover' }}
                            onError={(e) => { e.target.src = 'https://via.placeholder.com/50'; }}
                          />
                          <div>
                            <span className="fw-semibold text-dark text-truncate d-block" style={{ maxWidth: '180px' }} title={req.item?.title}>
                              {req.item?.title || 'Item'}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td><span className="badge bg-light text-dark">{req.item?.category}</span></td>
                      <td><small className="fw-medium">{req.donor?.name || 'Community Donor'}</small></td>
                      <td><small className="text-muted">{req.donor?.city || req.item?.city}</small></td>
                      <td>
                        <span className={`badge ${
                          req.status === 'Pending' ? 'bg-warning text-dark' :
                          req.status === 'Accepted' ? 'bg-primary' :
                          req.status === 'Completed' ? 'bg-success' : 'bg-secondary'
                        } rounded-pill px-3 py-1`}>
                          {req.status}
                        </span>
                      </td>
                      <td><small className="text-muted">{new Date(req.createdAt).toLocaleDateString()}</small></td>
                      <td className="text-end">
                        <Link to={`/receiver/requests/${req._id}`} className="btn btn-sm btn-outline-success rounded-pill px-3">
                          <FaEye className="me-1" /> View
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
    </div>
  );
};

export default ReceiverDashboard;
