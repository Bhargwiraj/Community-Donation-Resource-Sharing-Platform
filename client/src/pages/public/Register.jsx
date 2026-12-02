import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { registerUser } from '../../services/api';
import { toast } from 'react-toastify';
import { 
  FaUserPlus, 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaLock, 
  FaMapMarkerAlt, 
  FaCity, 
  FaHandHoldingHeart,
  FaHandsHelping
} from 'react-icons/fa';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    address: '',
    city: '',
    role: 'donor'
  });
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const { name, email, phone, password, confirmPassword, address, city, role } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    try {
      setLoading(true);
      const res = await registerUser({
        name,
        email,
        phone,
        password,
        role,
        address,
        city
      });

      if (res.data?.success) {
        toast.success(`Account registered successfully as a ${role}!`);
        login(res.data.user, res.data.token);

        if (role === 'donor') {
          navigate('/donor/dashboard');
        } else {
          navigate('/receiver/dashboard');
        }
      }
    } catch (err) {
      console.error('Registration error:', err);
      toast.error(err.response?.data?.message || 'Registration failed. Please check your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page py-5 bg-light min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
              <div className="text-center mb-4">
                <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 d-inline-flex mb-3">
                  <FaUserPlus size={32} />
                </div>
                <h3 className="fw-bold text-dark">Join Our Sharing Community</h3>
                <p className="text-muted small">Choose your role and register to give or receive resources</p>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Role selection radio buttons */}
                <div className="mb-4">
                  <label className="form-label fw-bold text-dark d-block text-center mb-3">
                    I want to join as:
                  </label>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div 
                        className={`card p-3 rounded-4 cursor-pointer text-center border-2 ${
                          role === 'donor' ? 'border-success bg-success bg-opacity-10' : 'border-light bg-light'
                        }`}
                        onClick={() => setFormData({ ...formData, role: 'donor' })}
                        style={{ cursor: 'pointer' }}
                      >
                        <FaHandHoldingHeart size={28} className={role === 'donor' ? 'text-success mb-2' : 'text-muted mb-2'} />
                        <h6 className="fw-bold mb-1">Donor</h6>
                        <small className="text-muted">I have unused items to donate and share with others</small>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div 
                        className={`card p-3 rounded-4 cursor-pointer text-center border-2 ${
                          role === 'receiver' ? 'border-primary bg-primary bg-opacity-10' : 'border-light bg-light'
                        }`}
                        onClick={() => setFormData({ ...formData, role: 'receiver' })}
                        style={{ cursor: 'pointer' }}
                      >
                        <FaHandsHelping size={28} className={role === 'receiver' ? 'text-primary mb-2' : 'text-muted mb-2'} />
                        <h6 className="fw-bold mb-1">Receiver</h6>
                        <small className="text-muted">I am looking for useful donated resources in my area</small>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form fields */}
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Full Name <span className="text-danger">*</span></label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-muted"><FaUser /></span>
                      <input 
                        type="text" 
                        name="name" 
                        value={name} 
                        onChange={handleChange} 
                        className="form-control bg-light border-start-0 py-2" 
                        placeholder="John Doe" 
                        required 
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Email Address <span className="text-danger">*</span></label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-muted"><FaEnvelope /></span>
                      <input 
                        type="email" 
                        name="email" 
                        value={email} 
                        onChange={handleChange} 
                        className="form-control bg-light border-start-0 py-2" 
                        placeholder="john@example.com" 
                        required 
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Phone Number <span className="text-danger">*</span></label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-muted"><FaPhone /></span>
                      <input 
                        type="tel" 
                        name="phone" 
                        value={phone} 
                        onChange={handleChange} 
                        className="form-control bg-light border-start-0 py-2" 
                        placeholder="9876543210" 
                        required 
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">City <span className="text-danger">*</span></label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-muted"><FaCity /></span>
                      <input 
                        type="text" 
                        name="city" 
                        value={city} 
                        onChange={handleChange} 
                        className="form-control bg-light border-start-0 py-2" 
                        placeholder="e.g. Mumbai, Delhi" 
                        required 
                      />
                    </div>
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold small">Address / Neighborhood</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-muted"><FaMapMarkerAlt /></span>
                      <input 
                        type="text" 
                        name="address" 
                        value={address} 
                        onChange={handleChange} 
                        className="form-control bg-light border-start-0 py-2" 
                        placeholder="e.g. 45 MG Road, Sector 12" 
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Password <span className="text-danger">*</span></label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-muted"><FaLock /></span>
                      <input 
                        type="password" 
                        name="password" 
                        value={password} 
                        onChange={handleChange} 
                        className="form-control bg-light border-start-0 py-2" 
                        placeholder="Min 6 characters" 
                        minLength={6} 
                        required 
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Confirm Password <span className="text-danger">*</span></label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-muted"><FaLock /></span>
                      <input 
                        type="password" 
                        name="confirmPassword" 
                        value={confirmPassword} 
                        onChange={handleChange} 
                        className="form-control bg-light border-start-0 py-2" 
                        placeholder="Repeat password" 
                        minLength={6} 
                        required 
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-2">
                  <button 
                    type="submit" 
                    className="btn btn-success w-100 py-3 rounded-pill fw-semibold shadow-sm d-flex align-items-center justify-content-center"
                    disabled={loading}
                  >
                    <FaUserPlus className="me-2" />
                    {loading ? 'Creating Your Account...' : `Register as ${role === 'donor' ? 'Donor' : 'Receiver'}`}
                  </button>
                </div>
              </form>

              <div className="text-center mt-4">
                <p className="text-muted small mb-0">
                  Already have an account?{' '}
                  <Link to="/login" className="text-success fw-bold text-decoration-none">
                    Log in here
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

export default Register;
