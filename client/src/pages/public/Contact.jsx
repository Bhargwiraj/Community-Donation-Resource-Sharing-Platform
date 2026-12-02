import { useState } from 'react';
import { submitContact } from '../../services/api';
import { toast } from 'react-toastify';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const { name, email, subject, message } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) {
      toast.error('Please fill in all required fields.');
      return;
    }

    try {
      setSubmitting(true);
      const res = await submitContact(formData);
      if (res.data?.success) {
        toast.success('Your message has been sent successfully! We will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      console.error('Failed to submit contact:', err);
      toast.error(err.response?.data?.message || 'Failed to send message. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page py-5 bg-light">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill fw-semibold mb-2">
            Get in Touch
          </span>
          <h1 className="fw-bold display-5 text-dark">We'd Love to Hear From You</h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '620px' }}>
            Have a question, feedback, partnership idea, or need help with a donation? Reach out to our community support team.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {/* Contact Information Cards */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
              <h4 className="fw-bold text-dark mb-4">Contact Information</h4>

              <div className="d-flex align-items-start mb-4">
                <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 me-3 flex-shrink-0">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Our Location</h6>
                  <p className="text-muted small mb-0">DonateConnect Foundation, Mumbai, India</p>
                </div>
              </div>

              <div className="d-flex align-items-start mb-4">
                <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 me-3 flex-shrink-0">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Email Support</h6>
                  <p className="text-muted small mb-0">support@donateconnect.org</p>
                  <p className="text-muted small mb-0">info@donateconnect.org</p>
                </div>
              </div>

              <div className="d-flex align-items-start mb-4">
                <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 me-3 flex-shrink-0">
                  <FaPhone size={20} />
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Call Us</h6>
                  <p className="text-muted small mb-0">+91 9876543210</p>
                  <p className="text-muted small mb-0">Toll-free: 1800-123-4567</p>
                </div>
              </div>

              <div className="d-flex align-items-start">
                <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 me-3 flex-shrink-0">
                  <FaClock size={20} />
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Hours of Support</h6>
                  <p className="text-muted small mb-0">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  <p className="text-muted small mb-0">Sunday: Community Volunteers on Call</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
              <h4 className="fw-bold text-dark mb-2">Send Us a Message</h4>
              <p className="text-muted small mb-4">Fill out the form below and we will respond within 24 hours.</p>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Full Name <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control rounded-3 py-2" 
                      name="name" 
                      value={name} 
                      onChange={handleChange} 
                      placeholder="Your full name"
                      required 
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Email Address <span className="text-danger">*</span></label>
                    <input 
                      type="email" 
                      className="form-control rounded-3 py-2" 
                      name="email" 
                      value={email} 
                      onChange={handleChange} 
                      placeholder="yourname@example.com"
                      required 
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold small">Subject <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control rounded-3 py-2" 
                      name="subject" 
                      value={subject} 
                      onChange={handleChange} 
                      placeholder="What is this regarding?"
                      required 
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold small">Message <span className="text-danger">*</span></label>
                    <textarea 
                      className="form-control rounded-3 py-2" 
                      rows="5" 
                      name="message" 
                      value={message} 
                      onChange={handleChange} 
                      placeholder="Write your message or inquiry here..."
                      required
                    ></textarea>
                  </div>

                  <div className="col-12 mt-4">
                    <button 
                      type="submit" 
                      className="btn btn-success px-5 py-2 rounded-pill fw-medium shadow-sm d-flex align-items-center"
                      disabled={submitting}
                    >
                      <FaPaperPlane className="me-2" />
                      {submitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
