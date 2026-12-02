import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getRequestById, cancelRequest } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ConfirmModal from '../../components/ConfirmModal';
import { toast } from 'react-toastify';
import { 
  FaArrowLeft, 
  FaCheckCircle, 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock, 
  FaTimesCircle, 
  FaUser, 
  FaShieldAlt,
  FaHandHoldingHeart
} from 'react-icons/fa';

const RequestDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);

  const fetchRequest = async () => {
    try {
      setLoading(true);
      const res = await getRequestById(id);
      if (res.data?.success) {
        setRequest(res.data.request);
      }
    } catch (err) {
      console.error('Failed to load request details:', err);
      toast.error('Failed to load request details');
      navigate('/receiver/my-requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequest();
  }, [id]);

  const handleCancel = async () => {
    try {
      const res = await cancelRequest(id);
      if (res.data?.success) {
        toast.info('Request cancelled successfully');
        fetchRequest();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel request');
    } finally {
      setCancelModalOpen(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!request) return null;

  const item = request.item || {};
  const donor = request.donor || {};

  const imageUrl = item.image 
    ? (item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`)
    : 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb9?auto=format&fit=crop&w=600&q=80';

  return (
    <div className="request-details-page py-5 bg-light">
      <div className="container">
        {/* Back Link */}
        <div className="mb-4">
          <Link to="/receiver/my-requests" className="btn btn-outline-secondary btn-sm rounded-pill px-3">
            <FaArrowLeft className="me-2" /> Back to My Requests
          </Link>
        </div>

        <div className="row g-4">
          {/* Main Info */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white mb-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <span className={`badge ${
                  request.status === 'Pending' ? 'bg-warning text-dark' :
                  request.status === 'Accepted' ? 'bg-primary' :
                  request.status === 'Completed' ? 'bg-success' : 'bg-secondary'
                } px-3 py-2 rounded-pill fs-6`}>
                  Status: {request.status}
                </span>

                <small className="text-muted d-flex align-items-center">
                  <FaClock className="me-1" /> Requested on {new Date(request.createdAt).toLocaleString()}
                </small>
              </div>

              <h2 className="fw-bold mb-3">{item.title}</h2>

              {/* Status Note Banner */}
              {request.status === 'Accepted' && (
                <div className="alert alert-success rounded-4 p-3 mb-4 d-flex align-items-center">
                  <FaCheckCircle className="fs-4 text-success me-3 flex-shrink-0" />
                  <div>
                    <h6 className="fw-bold mb-1">Your request was accepted by the donor!</h6>
                    <small>The item is reserved for you. Please contact the donor below to arrange a safe pickup.</small>
                  </div>
                </div>
              )}

              {request.status === 'Pending' && (
                <div className="alert alert-warning rounded-4 p-3 mb-4">
                  <strong>Awaiting Donor Response.</strong> The donor has been notified of your request and will review it shortly.
                </div>
              )}

              {request.status === 'Completed' && (
                <div className="alert alert-info rounded-4 p-3 mb-4">
                  <strong>Donation Completed.</strong> This item was handed over to you. We hope it serves you well!
                </div>
              )}

              {/* Reason & Message */}
              <div className="bg-light p-4 rounded-4 mb-4">
                <h6 className="fw-bold text-dark mb-2">Reason Provided:</h6>
                <p className="text-muted small mb-3">{request.reason}</p>

                <h6 className="fw-bold text-dark mb-2">Message to Donor:</h6>
                <p className="text-secondary small mb-0" style={{ whiteSpace: 'pre-line' }}>
                  "{request.message}"
                </p>
              </div>

              {/* Cancel Action */}
              {request.status === 'Pending' && (
                <div className="border-top pt-3">
                  <button 
                    onClick={() => setCancelModalOpen(true)} 
                    className="btn btn-outline-danger rounded-pill px-4"
                  >
                    <FaTimesCircle className="me-2" /> Cancel This Request
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar: Donor Contact & Item Summary */}
          <div className="col-lg-4">
            {/* Donor Contact Card */}
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white mb-4">
              <h5 className="fw-bold mb-3">Donor Information</h5>
              <div className="d-flex align-items-center mb-3">
                <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 me-3">
                  <FaUser size={24} />
                </div>
                <div>
                  <h6 className="fw-bold mb-0">{donor.name || 'Community Donor'}</h6>
                  <small className="text-muted">{donor.city || 'Local'}</small>
                </div>
              </div>

              {request.status === 'Accepted' || request.status === 'Completed' ? (
                <div className="bg-light p-3 rounded-4">
                  <div className="d-flex align-items-center mb-2">
                    <FaPhone className="text-success me-2" />
                    <span className="small fw-semibold">{donor.phone || 'Phone unavailable'}</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <FaEnvelope className="text-success me-2" />
                    <span className="small">{donor.email}</span>
                  </div>
                </div>
              ) : (
                <div className="text-muted small p-2 bg-light rounded-3 text-center">
                  <FaShieldAlt className="me-1 text-success" />
                  Donor contact details will be revealed once they accept your request.
                </div>
              )}
            </div>

            {/* Item Card preview */}
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
              <img src={imageUrl} alt={item.title} style={{ height: '180px', objectFit: 'cover' }} />
              <div className="p-3">
                <h6 className="fw-bold mb-1">{item.title}</h6>
                <p className="text-muted small mb-2">{item.category} • Condition: {item.condition}</p>
                <Link to={`/items/${item._id}`} className="btn btn-outline-success btn-sm w-100 rounded-pill">
                  View Full Item Page
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Cancel Confirmation Modal */}
        <ConfirmModal 
          show={cancelModalOpen}
          title="Cancel Donation Request"
          message={`Are you sure you want to cancel your request for "${item.title}"?`}
          confirmText="Yes, Cancel Request"
          variant="danger"
          onConfirm={handleCancel}
          onCancel={() => setCancelModalOpen(false)}
        />
      </div>
    </div>
  );
};

export default RequestDetails;
