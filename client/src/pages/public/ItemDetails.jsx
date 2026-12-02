import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getItem, createDonationRequest } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { 
  FaMapMarkerAlt, 
  FaTag, 
  FaCheckCircle, 
  FaCalendarAlt, 
  FaUser, 
  FaArrowLeft, 
  FaHandHoldingHeart,
  FaShieldAlt,
  FaInfoCircle,
  FaEdit
} from 'react-icons/fa';

const ItemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Request modal/form state
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [message, setMessage] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await getItem(id);
        if (res.data?.success) {
          setItem(res.data.item);
        } else {
          setError('Item not found');
        }
      } catch (err) {
        console.error('Failed to load item:', err);
        setError(err.response?.data?.message || 'Failed to load item details');
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim() || !reason.trim()) {
      toast.error('Please fill in both the message and reason for requesting.');
      return;
    }

    try {
      setSubmitting(true);
      const res = await createDonationRequest({
        itemId: item._id,
        message: message.trim(),
        reason: reason.trim()
      });

      if (res.data?.success) {
        toast.success('Donation request submitted successfully! The donor will review it.');
        setShowRequestModal(false);
        setMessage('');
        setReason('');
        navigate('/receiver/my-requests');
      }
    } catch (err) {
      console.error('Error submitting request:', err);
      toast.error(err.response?.data?.message || 'Failed to submit donation request');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (error || !item) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger p-4 rounded-4 shadow-sm mx-auto" style={{ maxWidth: '500px' }}>
          <h4>Item Not Found</h4>
          <p className="text-muted">{error || 'The requested item does not exist or has been removed.'}</p>
          <Link to="/browse" className="btn btn-success rounded-pill px-4">
            <FaArrowLeft className="me-2" /> Back to Browse
          </Link>
        </div>
      </div>
    );
  }

  const isOwner = user && (user.id === item.donor?._id || user._id === item.donor?._id);
  const isAvailable = item.status === 'Available';

  // Image URL
  let imageUrl = 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb9?auto=format&fit=crop&w=800&q=80';
  if (item.image) {
    if (item.image.startsWith('http')) {
      imageUrl = item.image;
    } else {
      imageUrl = `http://localhost:5000${item.image}`;
    }
  }

  return (
    <div className="item-details-page py-5 bg-light">
      <div className="container">
        {/* Navigation Breadcrumb */}
        <div className="mb-4">
          <Link to="/browse" className="btn btn-outline-secondary btn-sm rounded-pill px-3">
            <FaArrowLeft className="me-2" /> Back to Donations
          </Link>
        </div>

        <div className="row g-4">
          {/* Left Column: Image and badges */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
              <div className="position-relative" style={{ minHeight: '380px', maxHeight: '480px', backgroundColor: '#e9ecef' }}>
                <img 
                  src={imageUrl} 
                  alt={item.title} 
                  className="w-100 h-100" 
                  style={{ objectFit: 'contain', maxHeight: '480px' }}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb9?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                <span className={`position-absolute top-0 end-0 m-3 badge ${
                  item.status === 'Available' ? 'bg-success' : item.status === 'Reserved' ? 'bg-warning text-dark' : 'bg-secondary'
                } px-3 py-2 rounded-pill fs-6 shadow`}>
                  {item.status}
                </span>
              </div>

              {/* Safety banner */}
              <div className="p-3 bg-light border-top d-flex align-items-center text-muted small">
                <FaShieldAlt className="text-success me-2 flex-shrink-0" size={18} />
                <span>All requests are handled securely. Meeting in safe public locations is recommended.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Information & Actions */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white h-100 d-flex flex-column">
              <div className="d-flex flex-wrap gap-2 mb-3">
                <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2 fw-medium">
                  <FaTag className="me-1" /> {item.category}
                </span>
                <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2 fw-medium">
                  <FaCheckCircle className="me-1" /> Condition: {item.condition}
                </span>
              </div>

              <h1 className="fw-bold text-dark display-6 mb-3">{item.title}</h1>

              <div className="d-flex flex-wrap gap-4 text-muted small mb-4 pb-3 border-bottom">
                <div className="d-flex align-items-center">
                  <FaMapMarkerAlt className="text-success me-1" />
                  <span>{item.city} ({item.location})</span>
                </div>
                <div className="d-flex align-items-center">
                  <FaCalendarAlt className="text-success me-1" />
                  <span>Listed on {new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-4 flex-grow-1">
                <h6 className="fw-bold text-dark mb-2">Item Description</h6>
                <p className="text-secondary leading-relaxed" style={{ whiteSpace: 'pre-line' }}>
                  {item.description}
                </p>
              </div>

              {/* Donor Card */}
              <div className="card bg-light border-0 rounded-4 p-3 mb-4">
                <div className="d-flex align-items-center">
                  <div className="rounded-circle bg-success bg-opacity-20 text-success p-3 me-3">
                    <FaUser size={20} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0">Offered by {item.donor?.name || 'Community Donor'}</h6>
                    <small className="text-muted">Location: {item.donor?.city || item.city}</small>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div>
                {isOwner ? (
                  <div className="alert alert-info rounded-4 d-flex justify-content-between align-items-center mb-0">
                    <div>
                      <FaInfoCircle className="me-2" />
                      <strong>You listed this item.</strong>
                    </div>
                    <Link to={`/donor/edit/${item._id}`} className="btn btn-sm btn-primary rounded-pill px-3">
                      <FaEdit className="me-1" /> Edit Listing
                    </Link>
                  </div>
                ) : !isAvailable ? (
                  <div className="alert alert-secondary rounded-4 mb-0 text-center">
                    This item has been <strong>{item.status.toLowerCase()}</strong> and is no longer open for requests.
                  </div>
                ) : !isAuthenticated ? (
                  <div className="bg-light p-3 rounded-4 border text-center">
                    <p className="text-muted mb-2 small">Sign in or register to send a donation request to this donor.</p>
                    <Link to={`/login?redirect=/items/${item._id}`} className="btn btn-success rounded-pill px-4 fw-medium">
                      Login to Request
                    </Link>
                  </div>
                ) : user?.role === 'donor' ? (
                  <div className="alert alert-warning rounded-4 mb-0 small">
                    <FaInfoCircle className="me-2" />
                    You are logged in with a <strong>Donor</strong> account. Only <strong>Receivers</strong> can submit donation requests.
                  </div>
                ) : (
                  <button 
                    onClick={() => setShowRequestModal(true)} 
                    className="btn btn-success btn-lg w-100 rounded-pill fw-bold shadow py-3 d-flex align-items-center justify-content-center"
                  >
                    <FaHandHoldingHeart className="me-2 fs-5" />
                    Request This Donation
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Request Modal */}
      {showRequestModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold">Request Donation: {item.title}</h5>
                <button type="button" className="btn-close" onClick={() => setShowRequestModal(false)}></button>
              </div>

              <form onSubmit={handleRequestSubmit}>
                <div className="modal-body py-4">
                  <p className="text-muted small mb-3">
                    Please explain respectfully to the donor why you need this item and how you plan to pick it up.
                  </p>

                  <div className="mb-3">
                    <label className="form-label fw-semibold small">Reason for Request <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control rounded-3" 
                      placeholder="e.g. Needed for high school studies, winter season..." 
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      required 
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold small">Message to Donor <span className="text-danger">*</span></label>
                    <textarea 
                      className="form-control rounded-3" 
                      rows="4" 
                      placeholder="Hello! I would be very grateful to receive this item because..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    ></textarea>
                  </div>
                </div>

                <div className="modal-footer border-0 pt-0">
                  <button 
                    type="button" 
                    className="btn btn-light rounded-pill px-4" 
                    onClick={() => setShowRequestModal(false)}
                    disabled={submitting}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-success rounded-pill px-4 fw-medium shadow-sm"
                    disabled={submitting}
                  >
                    {submitting ? 'Sending Request...' : 'Send Request'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemDetails;
