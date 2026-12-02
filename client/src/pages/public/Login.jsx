import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { loginUser } from '../../services/api';
import { toast } from 'react-toastify';
import { FaSignInAlt, FaLock, FaEnvelope, FaHandHoldingHeart } from 'react-icons/fa';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect destination after login
  const searchParams = new URLSearchParams(location.search);
  const redirect = searchParams.get('redirect');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter both email and password.');
      return;
    }

    try {
      setLoading(true);
      const res = await loginUser({ email, password });
      if (res.data?.success) {
        toast.success(`Welcome back, ${res.data.user.name}!`);
        login(res.data.user, res.data.token);

        if (redirect) {
          navigate(redirect);
        } else if (res.data.user.role === 'admin') {
          navigate('/admin/dashboard');
        } else if (res.data.user.role === 'donor') {
          navigate('/donor/dashboard');
        } else {
          navigate('/receiver/dashboard');
        }
      }
    } catch (err) {
      console.error('Login error:', err);
      toast.error(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  // Quick fill helper for testing/evaluating
  const fillDemo = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
  };

  return (
    <div className="login-page py-5 bg-light min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-5">
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
              <div className="text-center mb-4">
                <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 d-inline-flex mb-3">
                  <FaHandHoldingHeart size={32} />
                </div>
                <h3 className="fw-bold text-dark">Welcome Back</h3>
                <p className="text-muted small">Sign in to your DonateConnect account</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0 text-muted">
                      <FaEnvelope />
                    </span>
                    <input 
                      type="email" 
                      className="form-control bg-light border-start-0 py-2" 
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold small">Password</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0 text-muted">
                      <FaLock />
                    </span>
                    <input 
                      type="password" 
                      className="form-control bg-light border-start-0 py-2" 
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-success w-100 py-2 rounded-pill fw-semibold shadow-sm d-flex align-items-center justify-content-center"
                  disabled={loading}
                >
                  <FaSignInAlt className="me-2" />
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>

              {/* Demo Account Quick Pickers */}
              <div className="mt-4 pt-3 border-top">
                <p className="small text-muted text-center fw-medium mb-2">Quick Demo Accounts (1-Click Fill):</p>
                <div className="d-flex flex-wrap justify-content-center gap-1">
                  <button 
                    type="button" 
                    className="btn btn-outline-success btn-sm rounded-pill px-2 py-1"
                    onClick={() => fillDemo('rahul@test.com', 'password123')}
                  >
                    Donor (Rahul)
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-outline-primary btn-sm rounded-pill px-2 py-1"
                    onClick={() => fillDemo('sneha@test.com', 'password123')}
                  >
                    Receiver (Sneha)
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-outline-dark btn-sm rounded-pill px-2 py-1"
                    onClick={() => fillDemo('admin@donation.com', 'admin123')}
                  >
                    Admin
                  </button>
                </div>
              </div>

              <div className="text-center mt-4">
                <p className="text-muted small mb-0">
                  Don't have an account yet?{' '}
                  <Link to="/register" className="text-success fw-bold text-decoration-none">
                    Register here
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
