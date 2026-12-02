import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getProfile, updateProfile } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { FaUserCircle, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCity, FaSave } from 'react-icons/fa';

const ReceiverProfile = () => {
  const { updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    role: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await getProfile();
        if (res.data?.success) {
          const u = res.data.user;
          setFormData({
            name: u.name || '',
            email: u.email || '',
            phone: u.phone || '',
            address: u.address || '',
            city: u.city || '',
            role: u.role || 'receiver'
          });
        }
      } catch (err) {
        console.error('Failed to load profile:', err);
        toast.error('Failed to load user profile');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const res = await updateProfile({
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        city: formData.city
      });

      if (res.data?.success) {
        toast.success('Profile updated successfully!');
        updateUser(res.data.user);
      }
    } catch (err) {
      console.error('Update profile error:', err);
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="profile-page py-5 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
              <div className="d-flex align-items-center mb-4 pb-3 border-bottom">
                <div className="rounded-circle bg-primary bg-opacity-10 text-primary p-3 me-3">
                  <FaUserCircle size={40} />
                </div>
                <div>
                  <h3 className="fw-bold mb-1">{formData.name}</h3>
                  <span className="badge bg-primary rounded-pill px-3 py-1 text-uppercase">
                    {formData.role} Profile
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Full Name <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleChange} 
                      className="form-control rounded-3 py-2" 
                      required 
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Email Address</label>
                    <input 
                      type="email" 
                      value={formData.email} 
                      className="form-control bg-light rounded-3 py-2" 
                      disabled 
                    />
                    <small className="text-muted">Email address cannot be changed.</small>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Phone Number <span className="text-danger">*</span></label>
                    <input 
                      type="tel" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleChange} 
                      className="form-control rounded-3 py-2" 
                      required 
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">City <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      name="city" 
                      value={formData.city} 
                      onChange={handleChange} 
                      className="form-control rounded-3 py-2" 
                      required 
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold small">Address / Neighborhood</label>
                    <textarea 
                      name="address" 
                      value={formData.address} 
                      onChange={handleChange} 
                      rows="3" 
                      className="form-control rounded-3 py-2" 
                      placeholder="Your street address or delivery instructions"
                    ></textarea>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-top d-flex justify-content-end">
                  <button 
                    type="submit" 
                    className="btn btn-primary rounded-pill px-5 fw-semibold shadow-sm d-flex align-items-center"
                    disabled={saving}
                  >
                    <FaSave className="me-2" />
                    {saving ? 'Saving...' : 'Save Profile Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiverProfile;
