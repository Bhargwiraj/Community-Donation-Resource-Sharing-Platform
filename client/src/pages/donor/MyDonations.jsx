import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyItems, deleteItem } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ConfirmModal from '../../components/ConfirmModal';
import { toast } from 'react-toastify';
import { FaPlusCircle, FaEdit, FaTrash, FaEye, FaBoxOpen } from 'react-icons/fa';

const MyDonations = () => {
  const [items, setItems] = useState([]);
  const [filteredStatus, setFilteredStatus] = useState('All');
  const [loading, setLoading] = useState(true);

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await getMyItems();
      if (res.data?.success) {
        setItems(res.data.items || []);
      }
    } catch (err) {
      console.error('Failed to load items:', err);
      toast.error('Failed to load your donation items');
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
      const res = await deleteItem(itemToDelete._id);
      if (res.data?.success) {
        toast.success('Donation item deleted successfully');
        setItems(items.filter(i => i._id !== itemToDelete._id));
      }
    } catch (err) {
      console.error('Delete error:', err);
      toast.error(err.response?.data?.message || 'Failed to delete item');
    } finally {
      setDeleteModalOpen(false);
      setItemToDelete(null);
    }
  };

  const displayedItems = filteredStatus === 'All' 
    ? items 
    : items.filter(i => i.status === filteredStatus);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="my-donations-page py-5 bg-light">
      <div className="container">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <h2 className="fw-bold mb-1">My Donation Listings</h2>
            <p className="text-muted small mb-0">Manage all items you have made available to the community</p>
          </div>
          <Link to="/donor/add" className="btn btn-success rounded-pill px-4 mt-3 mt-md-0 fw-medium shadow-sm d-flex align-items-center">
            <FaPlusCircle className="me-2" /> Add New Item
          </Link>
        </div>

        {/* Filter Pills */}
        <div className="d-flex gap-2 mb-4 overflow-auto pb-2">
          {['All', 'Available', 'Reserved', 'Donated'].map((st) => (
            <button
              key={st}
              onClick={() => setFilteredStatus(st)}
              className={`btn btn-sm rounded-pill px-3 fw-medium ${
                filteredStatus === st ? 'btn-success text-white' : 'btn-white bg-white text-dark border'
              }`}
            >
              {st} ({st === 'All' ? items.length : items.filter(i => i.status === st).length})
            </button>
          ))}
        </div>

        {displayedItems.length === 0 ? (
          <div className="card border-0 shadow-sm rounded-4 text-center py-5 px-3 bg-white">
            <FaBoxOpen size={54} className="text-muted mb-3 mx-auto" />
            <h4 className="fw-bold text-dark">No donation items found</h4>
            <p className="text-muted small mx-auto mb-4" style={{ maxWidth: '400px' }}>
              {filteredStatus === 'All' 
                ? "You haven't listed any items for donation yet. Share your first item today!" 
                : `You don't have any items with status "${filteredStatus}".`}
            </p>
            <div>
              <Link to="/donor/add" className="btn btn-success rounded-pill px-4">
                List an Item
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
                    <th>Condition</th>
                    <th>City / Location</th>
                    <th>Status</th>
                    <th>Listed Date</th>
                    <th className="text-end pe-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedItems.map((item) => {
                    const imageUrl = item.image 
                      ? (item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`)
                      : 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb9?auto=format&fit=crop&w=100&q=80';

                    return (
                      <tr key={item._id}>
                        <td className="ps-4">
                          <div className="d-flex align-items-center">
                            <img 
                              src={imageUrl} 
                              alt={item.title} 
                              className="rounded-3 me-3" 
                              style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                              onError={(e) => { e.target.src = 'https://via.placeholder.com/60'; }}
                            />
                            <div>
                              <h6 className="fw-bold mb-0 text-dark">{item.title}</h6>
                              <small className="text-muted text-truncate d-inline-block" style={{ maxWidth: '220px' }}>
                                {item.description}
                              </small>
                            </div>
                          </div>
                        </td>
                        <td><span className="badge bg-light text-dark">{item.category}</span></td>
                        <td><small className="fw-medium">{item.condition}</small></td>
                        <td><small className="text-muted">{item.city}</small></td>
                        <td>
                          <span className={`badge ${
                            item.status === 'Available' ? 'bg-success' : item.status === 'Reserved' ? 'bg-warning text-dark' : 'bg-secondary'
                          } rounded-pill px-3 py-1`}>
                            {item.status}
                          </span>
                        </td>
                        <td>
                          <small className="text-muted">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </small>
                        </td>
                        <td className="text-end pe-4">
                          <div className="btn-group btn-group-sm">
                            <Link to={`/items/${item._id}`} className="btn btn-outline-secondary" title="View Public Page">
                              <FaEye />
                            </Link>
                            <Link to={`/donor/edit/${item._id}`} className="btn btn-outline-primary" title="Edit Item">
                              <FaEdit />
                            </Link>
                            <button 
                              onClick={() => { setItemToDelete(item); setDeleteModalOpen(true); }} 
                              className="btn btn-outline-danger" 
                              title="Delete Item"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        <ConfirmModal 
          show={deleteModalOpen}
          title="Delete Donation Listing"
          message={`Are you sure you want to permanently delete "${itemToDelete?.title}"? Any pending requests for this item will also be removed.`}
          confirmText="Yes, Delete Item"
          variant="danger"
          onConfirm={handleDeleteConfirm}
          onCancel={() => { setDeleteModalOpen(false); setItemToDelete(null); }}
        />
      </div>
    </div>
  );
};

export default MyDonations;
