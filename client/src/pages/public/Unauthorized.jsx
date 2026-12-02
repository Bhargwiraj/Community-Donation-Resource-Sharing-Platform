import { Link } from 'react-router-dom';
import { FaShieldAlt, FaHome, FaSignInAlt } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const Unauthorized = () => {
  const { user } = useAuth();

  const getDashboard = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin/dashboard';
    if (user.role === 'donor') return '/donor/dashboard';
    return '/receiver/dashboard';
  };

  return (
    <div className="container py-5 text-center my-auto min-vh-50 d-flex align-items-center justify-content-center">
      <div className="py-5">
        <FaShieldAlt size={64} className="text-danger mb-4" />
        <h1 className="display-4 fw-bold">Access Denied</h1>
        <p className="lead text-muted mb-4">
          You do not have permission to access this restricted page or dashboard with your current account role.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link to={getDashboard()} className="btn btn-success rounded-pill px-4">
            <FaHome className="me-2" /> Go to Your Dashboard
          </Link>
          <Link to="/" className="btn btn-outline-secondary rounded-pill px-4">
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
