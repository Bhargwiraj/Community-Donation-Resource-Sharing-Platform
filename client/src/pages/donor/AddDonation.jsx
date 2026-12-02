import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createItem } from '../../services/api';
import { toast } from 'react-toastify';
import { FaCloudUploadAlt, FaBoxOpen, FaMapMarkerAlt, FaCity, FaTag, FaInfoCircle } from 'react-icons/fa';

const categories = ['Books', 'Clothes', 'Stationery', 'Household', 'Electronics', 'Toys', 'Other'];
const conditions = ['New', 'Like New', 'Good', 'Usable'];

const AddDonation = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Books',
    condition: 'Good',
    location: '',
    city: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);

  const { title, description, category, condition, location, city } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file size <= 5MB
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

    if (!title.trim() || !description.trim() || !location.trim() || !city.trim()) {
      toast.error('Please fill in all required fields.');
      return;
    }

    try {
      setLoading(true);

      const submitData = new FormData();
      submitData.append('title', title.trim());
      submitData.append('description', description.trim());
      submitData.append('category', category);
      submitData.append('condition', condition);
      submitData.append('location', location.trim());
      submitData.append('city', city.trim());

      if (imageFile) {
        submitData.append('image', imageFile);
      }

      const res = await createItem(submitData);
      if (res.data?.success) {
        toast.success('Donation item listed successfully!');
        navigate('/donor/my-items');
      }
    } catch (err) {
      console.error('Error creating item:', err);
      toast.error(err.response?.data?.message || 'Failed to list donation item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-donation-page py-5 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
              <div className="d-flex align-items-center mb-4">
                <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 me-3">
                  <FaBoxOpen size={28} />
                </div>
                <div>
                  <h3 className="fw-bold mb-1">List an Item for Donation</h3>
                  <p className="text-muted small mb-0">Give unused items a second home and help your community</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} encType="multipart/form-data">
                {/* Title */}
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Item Title <span className="text-danger">*</span></label>
                  <input 
                    type="text" 
                    name="title" 
                    value={title} 
                    onChange={handleChange} 
                    className="form-control rounded-3 py-2" 
                    placeholder="e.g. NCERT Science Textbooks (Grade 10), Warm Woolen Jacket..." 
                    required 
                  />
                </div>

                {/* Category & Condition */}
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Category <span className="text-danger">*</span></label>
                    <select 
                      name="category" 
                      value={category} 
                      onChange={handleChange} 
                      className="form-select rounded-3 py-2"
                      required
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Condition <span className="text-danger">*</span></label>
                    <select 
                      name="condition" 
                      value={condition} 
                      onChange={handleChange} 
                      className="form-select rounded-3 py-2"
                      required
                    >
                      {conditions.map((cond) => (
                        <option key={cond} value={cond}>{cond}</option>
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
                      value={city} 
                      onChange={handleChange} 
                      className="form-control rounded-3 py-2" 
                      placeholder="e.g. Mumbai, Delhi, Bangalore" 
                      required 
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Neighborhood / Pickup Location <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      name="location" 
                      value={location} 
                      onChange={handleChange} 
                      className="form-control rounded-3 py-2" 
                      placeholder="e.g. MG Road, Near Central Metro" 
                      required 
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="mb-4">
                  <label className="form-label fw-semibold small">Description <span className="text-danger">*</span></label>
                  <textarea 
                    name="description" 
                    value={description} 
                    onChange={handleChange} 
                    rows="4" 
                    className="form-control rounded-3 py-2" 
                    placeholder="Describe the item: what is included, size, brand, age, working condition, or pickup instructions..."
                    required
                  ></textarea>
                </div>

                {/* Image Upload */}
                <div className="mb-4">
                  <label className="form-label fw-semibold small">Item Photo (Optional)</label>
                  <div className="border border-2 border-dashed rounded-4 p-4 text-center bg-light">
                    {imagePreview ? (
                      <div>
                        <img 
                          src={imagePreview} 
                          alt="Preview" 
                          className="rounded-3 shadow-sm mb-3" 
                          style={{ maxHeight: '200px', objectFit: 'cover' }} 
                        />
                        <div>
                          <label className="btn btn-sm btn-outline-secondary rounded-pill px-3 cursor-pointer">
                            Change Photo
                            <input 
                              type="file" 
                              accept="image/png, image/jpeg, image/jpg, image/webp" 
                              onChange={handleImageChange} 
                              className="d-none" 
                            />
                          </label>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <FaCloudUploadAlt size={42} className="text-success mb-2" />
                        <p className="text-muted small mb-2">Upload a clear photo of your item (PNG, JPG, WEBP up to 5MB)</p>
                        <label className="btn btn-sm btn-outline-success rounded-pill px-4 cursor-pointer">
                          Select Image
                          <input 
                            type="file" 
                            accept="image/png, image/jpeg, image/jpg, image/webp" 
                            onChange={handleImageChange} 
                            className="d-none" 
                          />
                        </label>
                      </div>
                    )}
                  </div>
                </div>

                <div className="d-flex justify-content-end gap-2 pt-3 border-top">
                  <button 
                    type="button" 
                    onClick={() => navigate('/donor/dashboard')} 
                    className="btn btn-light rounded-pill px-4"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-success rounded-pill px-5 fw-semibold shadow-sm"
                    disabled={loading}
                  >
                    {loading ? 'Listing Item...' : 'Publish Donation'}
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

export default AddDonation;
