import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyRequests, cancelRequest } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ConfirmModal from '../../components/ConfirmModal';
import { toast } from 'react-toastify';
import { FaClipboardList, FaEye, FaTimesCircle, FaSearch } from 'react-icons/fa';

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  // Cancel modal
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [requestToCancel, setRequestToCancel] = useState(null);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await getMyRequests();
      if (res.data?.success) {
        setRequests(res.data.requests || []);
      }
    } catch (err) {
      console.error('Failed to load my requests:', err);
      toast.error('Failed to load requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleCancelConfirm = async () => {
    if (!requestToCancel) return;
    try {
      const res = await cancelRequest(requestToCancel._id);
      if (res.data?.success) {
        toast.info('Donation request cancelled.');
        fetchRequests();
      }
    } catch (err) {
      console.error('Cancel request error:', err);
      toast.error(err.response?.data?.message || 'Failed to cancel request');
    } finally {
      setCancelModalOpen(false);
      setRequestToCancel(null);
    }
  };

  const displayedRequests = filter === 'All' 
    ? requests 
    : requests.filter(r => r.status === filter);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="my-requests-page py-5 bg-light">
      <div className="container">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <h2 className="fw-bold mb-1">My Sent Requests</h2>
            <p className="text-muted small mb-0">Track the status of all donation items you have requested</p>
          </div>
          <Link to="/browse" className="btn btn-success rounded-pill px-4 mt-3 mt-md-0 fw-medium shadow-sm d-flex align-items-center">
            <FaSearch className="me-2" /> Browse More Items
          </Link>
        </div>

        {/* Filter Pills */}
        <div className="d-flex gap-2 mb-4 overflow-auto pb-2">
          {['All', 'Pending', 'Accepted', 'Completed', 'Rejected', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`btn btn-sm rounded-pill px-3 fw-medium ${
                filter === st ? 'btn-success text-white' : 'btn-white bg-white text-dark border'
              }`}
            >
              {st} ({st === 'All' ? requests.length : requests.filter(r => r.status === st).length})
            </button>
          ))}
        </div>

        {displayedRequests.length === 0 ? (
          <div className="card border-0 shadow-sm rounded-4 text-center py-5 px-3 bg-white">
            <FaClipboardList size={54} className="text-muted mb-3 mx-auto" />
            <h4 className="fw-bold text-dark">No requests found</h4>
            <p className="text-muted small mx-auto mb-4" style={{ maxWidth: '400px' }}>
              {filter === 'All' 
                ? "You haven't requested any donation items yet. Browse available items in your area and send a request."
                : `No requests with status "${filter}".`}
            </p>
            <div>
              <Link to="/browse" className="btn btn-success rounded-pill px-4">
                Browse Items
              </Link>
            </div>
          </div>
        ) : (
          <div className="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr className="small text-muted">
                    <th className="ps-4">Item Details</th>
                    <th>Category</th>
                    <th>Donor Name</th>
                    <th>Status</th>
                    <th>Requested On</th>
                    <th className="text-end pe-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedRequests.map((req) => (
                    <tr key={req._id}>
                      <td className="ps-4">
                        <div className="d-flex align-items-center">
                          <img 
                            src={req.item?.image ? (req.item.image.startsWith('http') ? req.item.image : `http://localhost:5000${req.item.image}`) : 'https://via.placeholder.com/50'} 
                            alt={req.item?.title} 
                            className="rounded-3 me-3" 
                            style={{ width: '48px', height: '48px', objectFit: 'cover' }}
                            onError={(e) => { e.target.src = 'https://via.placeholder.com/50'; }}
                          />
                          <div>
                            <h6 className="fw-bold mb-0 text-dark">{req.item?.title || 'Item'}</h6>
                            <small className="text-muted">{req.item?.city || 'Local'}</small>
                          </div>
                        </div>
                      </td>
                      <td><span className="badge bg-light text-dark">{req.item?.category}</span></td>
                      <td>
                        <span className="fw-medium small text-dark">{req.donor?.name || 'Donor'}</span>
                      </td>
                      <td>
                        <span className={`badge ${
                          req.status === 'Pending' ? 'bg-warning text-dark' :
                          req.status === 'Accepted' ? 'bg-primary' :
                          req.status === 'Completed' ? 'bg-success' : 'bg-secondary'
                        } rounded-pill px-3 py-1`}>
                          {req.status}
                        </span>
                      </td>
                      <td>
                        <small className="text-muted">{new Date(req.createdAt).toLocaleDateString()}</small>
                      </td>
                      <td className="text-end pe-4">
                        <div className="d-flex justify-content-end gap-2">
                          <Link to={`/receiver/requests/${req._id}`} className="btn btn-sm btn-outline-success rounded-pill px-3">
                            <FaEye className="me-1" /> View Details
                          </Link>
                          {req.status === 'Pending' && (
                            <button 
                              onClick={() => { setRequestToCancel(req); setCancelModalOpen(true); }} 
                              className="btn btn-sm btn-outline-danger rounded-pill px-2"
                              title="Cancel Request"
                            >
                              <FaTimesCircle className="me-1" /> Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Cancel Confirmation Modal */}
        <ConfirmModal 
          show={cancelModalOpen}
          title="Cancel Donation Request"
          message={`Are you sure you want to cancel your request for "${requestToCancel?.item?.title}"?`}
          confirmText="Yes, Cancel Request"
          variant="danger"
          onConfirm={handleCancelConfirm}
          onCancel={() => { setCancelModalOpen(false); setRequestToCancel(null); }}
        />
      </div>
    </div>
  );
};

export default MyRequests;
