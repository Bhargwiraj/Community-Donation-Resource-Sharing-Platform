import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaTag, FaCheckCircle, FaCalendarAlt } from 'react-icons/fa';

const ItemCard = ({ item }) => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Available': return 'bg-success';
      case 'Reserved': return 'bg-warning text-dark';
      case 'Donated': return 'bg-secondary';
      default: return 'bg-primary';
    }
  };

  const getConditionBadge = (condition) => {
    switch (condition) {
      case 'New': return 'bg-info text-dark';
      case 'Like New': return 'bg-primary';
      case 'Good': return 'bg-success';
      case 'Usable': return 'bg-secondary';
      default: return 'bg-light text-dark';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Books': return '#0d6efd';
      case 'Clothes': return '#6f42c1';
      case 'Electronics': return '#d63384';
      case 'Household': return '#fd7e14';
      case 'Stationery': return '#20c997';
      case 'Toys': return '#ffc107';
      default: return '#198754';
    }
  };

  // Image resolution
  let imageUrl = 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb9?auto=format&fit=crop&w=600&q=80';
  if (item?.image) {
    if (item.image.startsWith('http')) {
      imageUrl = item.image;
    } else {
      imageUrl = `http://localhost:5000${item.image}`;
    }
  } else {
    // Default high-quality category placeholders
    const placeholders = {
      Books: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
      Clothes: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=600&q=80',
      Stationery: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=600&q=80',
      Household: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=600&q=80',
      Electronics: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80',
      Toys: 'https://images.unsplash.com/photo-1558877385-81a1c7e67d72?auto=format&fit=crop&w=600&q=80',
      Other: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb9?auto=format&fit=crop&w=600&q=80'
    };
    imageUrl = placeholders[item?.category] || placeholders.Other;
  }

  const formattedDate = item?.createdAt ? new Date(item.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  }) : '';

  return (
    <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden item-card bg-white">
      <div className="position-relative" style={{ height: '210px', overflow: 'hidden' }}>
        <img 
          src={imageUrl} 
          className="w-100 h-100" 
          alt={item?.title || 'Donation Item'} 
          style={{ objectFit: 'cover' }}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb9?auto=format&fit=crop&w=600&q=80';
          }}
        />
        <div className="position-absolute top-0 start-0 end-0 p-3 d-flex justify-content-between align-items-start">
          <span className={`badge ${getStatusBadge(item?.status)} px-3 py-2 shadow-sm rounded-pill fw-medium`}>
            {item?.status}
          </span>
          <span 
            className="badge px-3 py-2 shadow-sm rounded-pill text-white fw-medium"
            style={{ backgroundColor: getCategoryColor(item?.category) }}
          >
            <FaTag className="me-1 small" /> {item?.category}
          </span>
        </div>
      </div>

      <div className="card-body p-4 d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className={`badge ${getConditionBadge(item?.condition)} rounded-pill px-2 py-1`}>
            <FaCheckCircle className="me-1 small" /> Condition: {item?.condition}
          </span>
          {formattedDate && (
            <small className="text-muted d-flex align-items-center">
              <FaCalendarAlt className="me-1 small" /> {formattedDate}
            </small>
          )}
        </div>

        <h5 className="card-title fw-bold text-dark mb-2 text-truncate" title={item?.title}>
          {item?.title}
        </h5>

        <p className="card-text text-muted small flex-grow-1" style={{ minHeight: '40px' }}>
          {item?.description?.length > 90 
            ? `${item.description.substring(0, 90)}...` 
            : item?.description || 'No description provided.'}
        </p>

        <hr className="my-3 opacity-25" />

        <div className="d-flex justify-content-between align-items-center mt-auto">
          <div className="text-muted small d-flex align-items-center text-truncate me-2">
            <FaMapMarkerAlt className="me-1 text-success flex-shrink-0" />
            <span className="text-truncate">{item?.city || item?.location || 'Local Community'}</span>
          </div>
          <Link 
            to={`/items/${item?._id}`} 
            className="btn btn-outline-success btn-sm px-3 fw-medium rounded-pill flex-shrink-0"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
