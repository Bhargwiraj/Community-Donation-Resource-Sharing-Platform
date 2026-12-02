import { useState, useEffect } from 'react';
import { getReceivedRequests, acceptRequest, rejectRequest, completeRequest } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ConfirmModal from '../../components/ConfirmModal';
import { toast } from 'react-toastify';
import { 
  FaInbox, 
  FaCheck, 
  FaTimes, 
  FaCheckDouble, 
  FaUser, 
  FaPhone, 
  FaEnvelope, 
  FaClock, 
  FaMapMarkerAlt 
} from 'react-icons/fa';

const ReceivedRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  // Confirmation modals
  const [confirmModal, setConfirmModal] = useState({
    show: false,
    title: '',
    message: '',
    action: null,
    confirmText: 'Confirm',
    variant: 'success'
  });

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await getReceivedRequests();
      if (res.data?.success) {
        setRequests(res.data.requests || []);
      }
    } catch (err) {
      console.error('Failed to load received requests:', err);
      toast.error('Failed to load donation requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleAccept = (req) => {
    setConfirmModal({
      show: true,
      title: 'Accept Donation Request',
      message: `Are you sure you want to accept the request from ${req.receiver?.name} for "${req.item?.title}"? The item will be marked Reserved, and any other pending requests for this item will be automatically declined.`,
      confirmText: 'Yes, Accept Request',
      variant: 'success',
      action: async () => {
        try {
          const res = await acceptRequest(req._id);
          if (res.data?.success) {
            toast.success(`Request accepted! Item is now Reserved.`);
            fetchRequests();
          }
        } catch (err) {
          toast.error(err.response?.data?.message || 'Failed to accept request');
        }
      }
    });
  };

  const handleReject = (req) => {
    setConfirmModal({
      show: true,
      title: 'Reject Donation Request',
      message: `Are you sure you want to decline the request from ${req.receiver?.name} for "${req.item?.title}"?`,
      confirmText: 'Decline Request',
      variant: 'danger',
      action: async () => {
        try {
          const res = await rejectRequest(req._id);
          if (res.data?.success) {
            toast.info('Request has been declined.');
            fetchRequests();
          }
        } catch (err) {
          toast.error(err.response?.data?.message || 'Failed to reject request');
        }
      }
    });
  };

  const handleComplete = (req) => {
    setConfirmModal({
      show: true,
      title: 'Mark Donation Completed',
      message: `Have you handed over "${req.item?.title}" to ${req.receiver?.name}? Once completed, the item will be permanently marked as Donated.`,
      confirmText: 'Yes, Handover Completed',
      variant: 'success',
      action: async () => {
        try {
          const res = await completeRequest(req._id);
          if (res.data?.success) {
            toast.success('Donation completed successfully! Thank you for helping the community.');
            fetchRequests();
          }
        } catch (err) {
          toast.error(err.response?.data?.message || 'Failed to complete donation');
        }
      }
    });
  };

  const displayedRequests = filter === 'All' 
    ? requests 
    : requests.filter(r => r.status === filter);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="received-requests-page py-5 bg-light">
      <div className="container">
        {/* Header */}
        <div className="mb-4">
          <h2 className="fw-bold mb-1">Received Donation Requests</h2>
          <p className="text-muted small mb-0">Review and manage requests from community members in need</p>
        </div>

        {/* Filter Pills */}
        <div className="d-flex gap-2 mb-4 overflow-auto pb-2">
          {['All', 'Pending', 'Accepted', 'Completed', 'Rejected'].map((st) => (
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
            <FaInbox size={54} className="text-muted mb-3 mx-auto" />
            <h4 className="fw-bold text-dark">No requests found</h4>
            <p className="text-muted small mx-auto mb-0" style={{ maxWidth: '400px' }}>
              {filter === 'All' 
                ? "You haven't received any requests for your items yet. As people browse your listings, their requests will appear here."
                : `No requests with status "${filter}".`}
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {displayedRequests.map((req) => (
              <div className="col-lg-6" key={req._id}>
                <div className="card border-0 shadow-sm rounded-4 p-4 bg-white h-100 d-flex flex-column">
                  {/* Top Bar: Item & Status */}
                  <div className="d-flex justify-content-between align-items-start mb-3 border-bottom pb-3">
                    <div className="d-flex align-items-center">
                      <img 
                        src={req.item?.image ? (req.item.image.startsWith('http') ? req.item.image : `http://localhost:5000${req.item.image}`) : 'https://via.placeholder.com/60'} 
                        alt={req.item?.title} 
                        className="rounded-3 me-3" 
                        style={{ width: '56px', height: '56px', objectFit: 'cover' }}
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/60'; }}
                      />
                      <div>
                        <h6 className="fw-bold mb-0 text-dark">{req.item?.title || 'Donated Item'}</h6>
                        <span className="badge bg-light text-muted small">{req.item?.category}</span>
                        <span className="badge bg-light text-muted small ms-1">{req.item?.city}</span>
                      </div>
                    </div>
                    <span className={`badge ${
                      req.status === 'Pending' ? 'bg-warning text-dark' :
                      req.status === 'Accepted' ? 'bg-primary' :
                      req.status === 'Completed' ? 'bg-success' : 'bg-secondary'
                    } rounded-pill px-3 py-2 fw-medium`}>
                      {req.status}
                    </span>
                  </div>

                  {/* Requester Profile */}
                  <div className="bg-light p-3 rounded-4 mb-3">
                    <div className="d-flex align-items-center mb-2">
                      <FaUser className="text-success me-2" />
                      <strong className="text-dark me-2">{req.receiver?.name || 'Receiver'}</strong>
                      <span className="badge bg-white text-muted border small">{req.receiver?.city || 'Local'}</span>
                    </div>

                    <div className="d-flex flex-wrap gap-3 small text-muted">
                      {req.status === 'Accepted' || req.status === 'Completed' ? (
                        <>
                          <div className="d-flex align-items-center">
                            <FaPhone className="text-success me-1" />
                            <span>{req.receiver?.phone || 'Phone not provided'}</span>
                          </div>
                          <div className="d-flex align-items-center">
                            <FaEnvelope className="text-success me-1" />
                            <span>{req.receiver?.email}</span>
                          </div>
                        </>
                      ) : (
                        <small className="text-muted fst-italic">
                          Contact details become visible once you accept the request.
                        </small>
                      )}
                    </div>
                  </div>

                  {/* Request Details */}
                  <div className="mb-3 flex-grow-1">
                    <p className="mb-1 small text-dark fw-semibold">Reason for needing:</p>
                    <p className="text-muted small bg-light p-2 rounded-3 mb-2">
                      {req.reason}
                    </p>

                    <p className="mb-1 small text-dark fw-semibold">Message:</p>
                    <p className="text-secondary small mb-2 fst-italic" style={{ whiteSpace: 'pre-line' }}>
                      "{req.message}"
                    </p>

                    <div className="text-muted small d-flex align-items-center mt-2">
                      <FaClock className="me-1" size={12} />
                      <span>Requested on {new Date(req.createdAt).toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 border-top mt-auto">
                    {req.status === 'Pending' && (
                      <div className="d-flex gap-2">
                        <button 
                          onClick={() => handleAccept(req)} 
                          className="btn btn-success rounded-pill flex-grow-1 fw-medium shadow-sm d-flex align-items-center justify-content-center"
                        >
                          <FaCheck className="me-2" /> Accept Request
                        </button>
                        <button 
                          onClick={() => handleReject(req)} 
                          className="btn btn-outline-danger rounded-pill px-3 fw-medium"
                        >
                          <FaTimes className="me-1" /> Reject
                        </button>
                      </div>
                    )}

                    {req.status === 'Accepted' && (
                      <div className="d-flex flex-column gap-2">
                        <div className="alert alert-info py-2 px-3 rounded-3 small mb-2">
                          Request is accepted. Coordinate with {req.receiver?.name} for handover.
                        </div>
                        <button 
                          onClick={() => handleComplete(req)} 
                          className="btn btn-primary rounded-pill w-100 fw-medium shadow-sm d-flex align-items-center justify-content-center"
                        >
                          <FaCheckDouble className="me-2" /> Mark as Handed Over / Completed
                        </button>
                      </div>
                    )}

                    {req.status === 'Completed' && (
                      <div className="text-success small fw-medium d-flex align-items-center justify-content-center py-2 bg-success bg-opacity-10 rounded-pill">
                        <FaCheckDouble className="me-2" /> Donation Successfully Completed
                      </div>
                    )}

                    {req.status === 'Rejected' && (
                      <div className="text-muted small text-center py-1">
                        This request was declined.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Action Confirmation Modal */}
        <ConfirmModal 
          show={confirmModal.show}
          title={confirmModal.title}
          message={confirmModal.message}
          confirmText={confirmModal.confirmText}
          variant={confirmModal.variant}
          onConfirm={() => {
            if (confirmModal.action) confirmModal.action();
            setConfirmModal({ ...confirmModal, show: false });
          }}
          onCancel={() => setConfirmModal({ ...confirmModal, show: false })}
        />
      </div>
    </div>
  );
};

export default ReceivedRequests;
