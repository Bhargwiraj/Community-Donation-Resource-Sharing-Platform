import { Link } from 'react-router-dom';
import { FaExclamationTriangle, FaHome, FaSearch } from 'react-icons/fa';

const NotFound = () => {
  return (
    <div className="container py-5 text-center my-auto min-vh-50 d-flex align-items-center justify-content-center">
      <div className="py-5">
        <FaExclamationTriangle size={64} className="text-warning mb-4" />
        <h1 className="display-4 fw-bold">404 - Page Not Found</h1>
        <p className="lead text-muted mb-4">
          The page or donation resource you are looking for doesn't exist or has been moved.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link to="/" className="btn btn-success rounded-pill px-4">
            <FaHome className="me-2" /> Back to Home
          </Link>
          <Link to="/browse" className="btn btn-outline-secondary rounded-pill px-4">
            <FaSearch className="me-2" /> Browse Donations
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
