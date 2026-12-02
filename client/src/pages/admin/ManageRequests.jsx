import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAdminRequests } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { FaClipboardList, FaArrowLeft } from 'react-icons/fa';

const ManageRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);
        const res = await getAdminRequests();
        if (res.data?.success) {
          setRequests(res.data.requests || []);
        }
      } catch (err) {
        console.error('Failed to load admin requests:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const displayedRequests = filterStatus === 'All'
    ? requests
    : requests.filter(r => r.status === filterStatus);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="manage-requests-page py-5 bg-light">
      <div className="container">
        {/* Back Link */}
        <div className="mb-3">
          <Link to="/admin/dashboard" className="btn btn-outline-secondary btn-sm rounded-pill px-3">
            <FaArrowLeft className="me-2" /> Back to Admin Dashboard
          </Link>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <h2 className="fw-bold mb-1">Manage Platform Requests</h2>
            <p className="text-muted small mb-0">Total of {requests.length} donation requests made by receivers</p>
          </div>

          <div className="d-flex gap-2 mt-3 mt-md-0 overflow-auto pb-1">
            {['All', 'Pending', 'Accepted', 'Completed', 'Rejected', 'Cancelled'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`btn btn-sm rounded-pill px-3 fw-medium ${
                  filterStatus === st ? 'btn-dark text-white' : 'btn-white bg-white border text-dark'
                }`}
              >
                {st} ({st === 'All' ? requests.length : requests.filter(r => r.status === st).length})
              </button>
            ))}
          </div>
        </div>

        <div className="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr className="small text-muted">
                  <th className="ps-4">Item Requested</th>
                  <th>Category</th>
                  <th>Receiver</th>
                  <th>Donor</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {displayedRequests.map((req) => (
                  <tr key={req._id}>
                    <td className="ps-4 fw-semibold text-dark text-truncate" style={{ maxWidth: '160px' }}>
                      {req.item?.title || 'Item'}
                    </td>
                    <td><span className="badge bg-light text-dark">{req.item?.category}</span></td>
                    <td><small className="fw-medium text-dark">{req.receiver?.name || 'Receiver'}</small></td>
                    <td><small className="text-muted">{req.donor?.name || 'Donor'}</small></td>
                    <td><small className="text-muted text-truncate d-inline-block" style={{ maxWidth: '180px' }}>{req.reason}</small></td>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageRequests;
