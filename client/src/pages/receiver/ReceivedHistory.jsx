import { useState, useEffect } from 'react';
import { getMyRequests } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { FaHistory, FaCheckCircle, FaUser, FaHeart, FaCalendarAlt } from 'react-icons/fa';

const ReceivedHistory = () => {
  const [completed, setCompleted] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const res = await getMyRequests();
        if (res.data?.success) {
          const list = (res.data.requests || []).filter(r => r.status === 'Completed');
          setCompleted(list);
        }
      } catch (err) {
        console.error('Failed to load history:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="received-history-page py-5 bg-light">
      <div className="container">
        {/* Header */}
        <div className="card border-0 shadow-sm rounded-4 p-4 bg-white mb-4">
          <div className="d-flex align-items-center">
            <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 me-3">
              <FaHistory size={28} />
            </div>
            <div>
              <h2 className="fw-bold mb-1">Received Donation History</h2>
              <p className="text-muted small mb-0">
                You have received <strong>{completed.length}</strong> resources shared by community members.
              </p>
            </div>
          </div>
        </div>

        {completed.length === 0 ? (
          <div className="card border-0 shadow-sm rounded-4 text-center py-5 px-3 bg-white">
            <FaHeart size={54} className="text-muted mb-3 mx-auto" />
            <h4 className="fw-bold text-dark">No received donations yet</h4>
            <p className="text-muted small mx-auto mb-0" style={{ maxWidth: '400px' }}>
              When a donor marks a requested item as completed/handed over, it will be listed here in your history.
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {completed.map((req) => (
              <div className="col-md-6" key={req._id}>
                <div className="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
                  <div className="d-flex align-items-center mb-3">
                    <img 
                      src={req.item?.image ? (req.item.image.startsWith('http') ? req.item.image : `http://localhost:5000${req.item.image}`) : 'https://via.placeholder.com/60'} 
                      alt={req.item?.title} 
                      className="rounded-3 me-3" 
                      style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/60'; }}
                    />
                    <div>
                      <h5 className="fw-bold text-dark mb-1">{req.item?.title}</h5>
                      <span className="badge bg-light text-dark me-2">{req.item?.category}</span>
                      <span className="badge bg-success bg-opacity-10 text-success">
                        <FaCheckCircle className="me-1" /> Handover Completed
                      </span>
                    </div>
                  </div>

                  <div className="bg-light p-3 rounded-4 mb-3">
                    <p className="small text-muted mb-1">
                      <FaUser className="me-1 text-success" /> Donated by: <strong>{req.donor?.name}</strong> ({req.donor?.city})
                    </p>
                    <p className="small text-muted mb-0">
                      Reason: "{req.reason}"
                    </p>
                  </div>

                  <div className="d-flex justify-content-between align-items-center text-muted small mt-auto pt-2 border-top">
                    <span>
                      <FaCalendarAlt className="me-1" /> Completed on: {new Date(req.updatedAt).toLocaleDateString()}
                    </span>
                    <span className="badge bg-success text-white rounded-pill">Received</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReceivedHistory;
