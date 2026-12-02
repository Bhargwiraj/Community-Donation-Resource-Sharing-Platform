import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAdminItems, deleteAdminItem } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ConfirmModal from '../../components/ConfirmModal';
import { toast } from 'react-toastify';
import { FaBoxOpen, FaTrash, FaEye, FaArrowLeft } from 'react-icons/fa';

const ManageDonations = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState('All');

  // Delete modal
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await getAdminItems();
      if (res.data?.success) {
        setItems(res.data.items || []);
      }
    } catch (err) {
      console.error('Failed to load items:', err);
      toast.error('Failed to load platform donation listings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDeleteConfirm = async () => {
    if (!itemToDelete) return;
    try {
      const res = await deleteAdminItem(itemToDelete._id);
      if (res.data?.success) {
        toast.success(`Item "${itemToDelete.title}" has been removed from the platform.`);
        setItems(items.filter(i => i._id !== itemToDelete._id));
      }
    } catch (err) {
      console.error('Delete item error:', err);
      toast.error(err.response?.data?.message || 'Failed to remove item');
    } finally {
      setDeleteModalOpen(false);
      setItemToDelete(null);
    }
  };

  const categories = ['All', 'Books', 'Clothes', 'Stationery', 'Household', 'Electronics', 'Toys', 'Other'];

  const displayedItems = filterCategory === 'All'
    ? items
    : items.filter(i => i.category === filterCategory);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="manage-donations-page py-5 bg-light">
      <div className="container">
        {/* Back Link */}
        <div className="mb-3">
          <Link to="/admin/dashboard" className="btn btn-outline-secondary btn-sm rounded-pill px-3">
            <FaArrowLeft className="me-2" /> Back to Admin Dashboard
          </Link>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <h2 className="fw-bold mb-1">Manage All Donation Listings</h2>
            <p className="text-muted small mb-0">Total of {items.length} items listed across all community donors</p>
          </div>

          <div className="d-flex gap-2 mt-3 mt-md-0 overflow-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`btn btn-sm rounded-pill px-3 fw-medium ${
                  filterCategory === cat ? 'btn-success text-white' : 'btn-white bg-white border text-dark'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr className="small text-muted">
                  <th className="ps-4">Item Details</th>
                  <th>Category</th>
                  <th>Condition</th>
                  <th>Donor</th>
                  <th>City</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th className="text-end pe-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayedItems.map((item) => (
                  <tr key={item._id}>
                    <td className="ps-4">
                      <div className="d-flex align-items-center">
                        <img 
                          src={item.image ? (item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`) : 'https://via.placeholder.com/50'} 
                          alt={item.title} 
                          className="rounded-3 me-3" 
                          style={{ width: '48px', height: '48px', objectFit: 'cover' }}
                          onError={(e) => { e.target.src = 'https://via.placeholder.com/50'; }}
                        />
                        <div>
                          <h6 className="fw-bold mb-0 text-dark text-truncate" style={{ maxWidth: '160px' }}>
                            {item.title}
                          </h6>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge bg-light text-dark">{item.category}</span></td>
                    <td><small>{item.condition}</small></td>
                    <td><small className="fw-medium text-dark">{item.donor?.name || 'User'}</small></td>
                    <td><small className="text-muted">{item.city}</small></td>
                    <td>
                      <span className={`badge ${
                        item.status === 'Available' ? 'bg-success' : item.status === 'Reserved' ? 'bg-warning text-dark' : 'bg-secondary'
                      } rounded-pill px-3 py-1`}>
                        {item.status}
                      </span>
                    </td>
                    <td><small className="text-muted">{new Date(item.createdAt).toLocaleDateString()}</small></td>
                    <td className="text-end pe-4">
                      <div className="btn-group btn-group-sm">
                        <Link to={`/items/${item._id}`} className="btn btn-outline-secondary" title="View Item">
                          <FaEye />
                        </Link>
                        <button 
                          onClick={() => { setItemToDelete(item); setDeleteModalOpen(true); }}
                          className="btn btn-outline-danger"
                          title="Remove Inappropriate Listing"
                        >
                          <FaTrash />
                        </button>
                      </div>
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
          title="Remove Donation Listing"
          message={`Are you sure you want to remove the listing "${itemToDelete?.title}"? This cannot be undone.`}
          confirmText="Yes, Remove Listing"
          variant="danger"
          onConfirm={handleDeleteConfirm}
          onCancel={() => { setDeleteModalOpen(false); setItemToDelete(null); }}
        />
      </div>
    </div>
  );
};

export default ManageDonations;
