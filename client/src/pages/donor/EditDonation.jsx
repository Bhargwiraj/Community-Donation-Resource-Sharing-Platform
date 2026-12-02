import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getItem, updateItem } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { FaEdit, FaCloudUploadAlt, FaArrowLeft } from 'react-icons/fa';

const categories = ['Books', 'Clothes', 'Stationery', 'Household', 'Electronics', 'Toys', 'Other'];
const conditions = ['New', 'Like New', 'Good', 'Usable'];
const statuses = ['Available', 'Reserved', 'Donated'];

const EditDonation = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Books',
    condition: 'Good',
    location: '',
    city: '',
    status: 'Available'
  });
  const [existingImage, setExistingImage] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        setLoading(true);
        const res = await getItem(id);
        if (res.data?.success) {
          const itm = res.data.item;
          setFormData({
            title: itm.title || '',
            description: itm.description || '',
            category: itm.category || 'Books',
            condition: itm.condition || 'Good',
            location: itm.location || '',
            city: itm.city || '',
            status: itm.status || 'Available'
          });
          if (itm.image) {
            setExistingImage(itm.image);
          }
        }
      } catch (err) {
        console.error('Failed to load item:', err);
        toast.error('Failed to load item for editing');
        navigate('/donor/my-items');
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size must be less than 5MB');
        return;
      }
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      const submitData = new FormData();
      submitData.append('title', formData.title.trim());
      submitData.append('description', formData.description.trim());
      submitData.append('category', formData.category);
      submitData.append('condition', formData.condition);
      submitData.append('location', formData.location.trim());
      submitData.append('city', formData.city.trim());
      submitData.append('status', formData.status);

      if (imageFile) {
        submitData.append('image', imageFile);
      }

      const res = await updateItem(id, submitData);
      if (res.data?.success) {
        toast.success('Donation item updated successfully!');
        navigate('/donor/my-items');
      }
    } catch (err) {
      console.error('Update error:', err);
      toast.error(err.response?.data?.message || 'Failed to update item');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="edit-donation-page py-5 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="mb-3">
              <button onClick={() => navigate('/donor/my-items')} className="btn btn-outline-secondary btn-sm rounded-pill px-3">
                <FaArrowLeft className="me-2" /> Back to My Items
              </button>
            </div>

            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
              <div className="d-flex align-items-center mb-4">
                <div className="rounded-circle bg-primary bg-opacity-10 text-primary p-3 me-3">
                  <FaEdit size={28} />
                </div>
                <div>
                  <h3 className="fw-bold mb-1">Edit Donation Listing</h3>
                  <p className="text-muted small mb-0">Modify listing details or update its availability status</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} encType="multipart/form-data">
                {/* Title */}
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Item Title <span className="text-danger">*</span></label>
                  <input 
                    type="text" 
                    name="title" 
                    value={formData.title} 
                    onChange={handleChange} 
                    className="form-control rounded-3 py-2" 
                    required 
                  />
                </div>

                {/* Category, Condition, Status */}
                <div className="row g-3 mb-3">
                  <div className="col-md-4">
                    <label className="form-label fw-semibold small">Category <span className="text-danger">*</span></label>
                    <select 
                      name="category" 
                      value={formData.category} 
                      onChange={handleChange} 
                      className="form-select rounded-3 py-2"
                      required
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold small">Condition <span className="text-danger">*</span></label>
                    <select 
                      name="condition" 
                      value={formData.condition} 
                      onChange={handleChange} 
                      className="form-select rounded-3 py-2"
                      required
                    >
                      {conditions.map((cond) => (
                        <option key={cond} value={cond}>{cond}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold small">Status <span className="text-danger">*</span></label>
                    <select 
                      name="status" 
                      value={formData.status} 
                      onChange={handleChange} 
                      className="form-select rounded-3 py-2"
                      required
                    >
                      {statuses.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* City & Location */}
                <div className="row g-3 mb-3">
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

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Neighborhood / Location <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      name="location" 
                      value={formData.location} 
                      onChange={handleChange} 
                      className="form-control rounded-3 py-2" 
                      required 
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="mb-4">
                  <label className="form-label fw-semibold small">Description <span className="text-danger">*</span></label>
                  <textarea 
                    name="description" 
                    value={formData.description} 
                    onChange={handleChange} 
                    rows="4" 
                    className="form-control rounded-3 py-2" 
                    required
                  ></textarea>
                </div>

                {/* Image */}
                <div className="mb-4">
                  <label className="form-label fw-semibold small">Item Photo</label>
                  <div className="border border-2 border-dashed rounded-4 p-4 text-center bg-light">
                    {imagePreview ? (
                      <div>
                        <img src={imagePreview} alt="New Preview" className="rounded-3 shadow-sm mb-3" style={{ maxHeight: '180px', objectFit: 'cover' }} />
                        <div>
                          <label className="btn btn-sm btn-outline-secondary rounded-pill px-3">
                            Choose Different Photo
                            <input type="file" accept="image/*" onChange={handleImageChange} className="d-none" />
                          </label>
                        </div>
                      </div>
                    ) : existingImage ? (
                      <div>
                        <img 
                          src={existingImage.startsWith('http') ? existingImage : `http://localhost:5000${existingImage}`} 
                          alt="Current" 
                          className="rounded-3 shadow-sm mb-3" 
                          style={{ maxHeight: '180px', objectFit: 'cover' }} 
                        />
                        <div>
                          <label className="btn btn-sm btn-outline-primary rounded-pill px-3">
                            Replace Photo
                            <input type="file" accept="image/*" onChange={handleImageChange} className="d-none" />
                          </label>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <FaCloudUploadAlt size={38} className="text-muted mb-2" />
                        <p className="text-muted small mb-2">Upload an item image</p>
                        <label className="btn btn-sm btn-outline-success rounded-pill px-4">
                          Upload Photo
                          <input type="file" accept="image/*" onChange={handleImageChange} className="d-none" />
                        </label>
                      </div>
                    )}
                  </div>
                </div>

                <div className="d-flex justify-content-end gap-2 pt-3 border-top">
                  <button 
                    type="button" 
                    onClick={() => navigate('/donor/my-items')} 
                    className="btn btn-light rounded-pill px-4"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-success rounded-pill px-5 fw-semibold shadow-sm"
                    disabled={submitting}
                  >
                    {submitting ? 'Saving Changes...' : 'Save Changes'}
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

export default EditDonation;
