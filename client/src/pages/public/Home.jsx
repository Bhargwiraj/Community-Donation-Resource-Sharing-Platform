import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getItems } from '../../services/api';
import ItemCard from '../../components/ItemCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { 
  FaBook, 
  FaTshirt, 
  FaPencilAlt, 
  FaCouch, 
  FaLaptop, 
  FaGamepad, 
  FaBoxOpen,
  FaHandHoldingHeart,
  FaSearch,
  FaUsers,
  FaRecycle,
  FaShieldAlt,
  FaHeart,
  FaArrowRight,
  FaCheckCircle
} from 'react-icons/fa';

const categories = [
  { name: 'Books', icon: <FaBook />, color: '#0d6efd', count: '100+ Books' },
  { name: 'Clothes', icon: <FaTshirt />, color: '#6f42c1', count: 'Warm Clothing' },
  { name: 'Stationery', icon: <FaPencilAlt />, color: '#20c997', count: 'Study Supplies' },
  { name: 'Household', icon: <FaCouch />, color: '#fd7e14', count: 'Home Essentials' },
  { name: 'Electronics', icon: <FaLaptop />, color: '#d63384', count: 'Gadgets & Tech' },
  { name: 'Toys', icon: <FaGamepad />, color: '#ffc107', count: 'Kids & Games' },
  { name: 'Other', icon: <FaBoxOpen />, color: '#198754', count: 'All Categories' }
];

const Home = () => {
  const { user, isAuthenticated } = useAuth();
  const [featuredItems, setFeaturedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        setLoading(true);
        const res = await getItems({ limit: 6, status: 'Available' });
        if (res.data?.success) {
          setFeaturedItems(res.data.items || []);
        }
      } catch (err) {
        console.error('Failed to load featured items:', err);
        setError('Could not connect to the backend server. Make sure MongoDB and backend are running.');
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  const getDonateLink = () => {
    if (!isAuthenticated) return '/login?redirect=/donor/add';
    if (user?.role === 'donor') return '/donor/add';
    return '/browse';
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section text-white py-5">
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="badge bg-light text-success px-3 py-2 rounded-pill fw-semibold mb-3 shadow-sm">
                🌱 Give What You Can • Help Someone in Need
              </span>
              <h1 className="display-4 fw-bold text-white mb-3 lh-sm">
                Give What You Can. <br />
                <span className="text-warning">Help Someone in Need.</span>
              </h1>
              <p className="lead text-white-50 mb-4" style={{ maxWidth: '580px' }}>
                Share unused resources, reduce waste and make a positive difference in your community.
                Connect directly with neighbors to donate books, clothes, electronics, and home essentials.
              </p>
              
              <div className="d-flex flex-wrap gap-3">
                <Link to={getDonateLink()} className="btn btn-warning btn-lg px-4 fw-bold rounded-pill shadow">
                  <FaHandHoldingHeart className="me-2" />
                  Donate an Item
                </Link>
                <Link to="/browse" className="btn btn-outline-light btn-lg px-4 fw-semibold rounded-pill">
                  <FaSearch className="me-2" />
                  Find Resources
                </Link>
              </div>

              {/* Quick Trust Highlights */}
              <div className="row mt-5 pt-3 border-top border-white-50 g-3">
                <div className="col-auto d-flex align-items-center">
                  <FaCheckCircle className="text-warning me-2" />
                  <span className="small text-white-50">100% Free Sharing</span>
                </div>
                <div className="col-auto d-flex align-items-center">
                  <FaCheckCircle className="text-warning me-2" />
                  <span className="small text-white-50">Verified Community</span>
                </div>
                <div className="col-auto d-flex align-items-center">
                  <FaCheckCircle className="text-warning me-2" />
                  <span className="small text-white-50">Direct Neighbor Handover</span>
                </div>
              </div>
            </div>

            <div className="col-lg-5 text-center d-none d-lg-block">
              <div className="position-relative">
                <img 
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=700&q=80" 
                  alt="Community Donation" 
                  className="img-fluid rounded-4 shadow-lg border border-4 border-white"
                  style={{ maxHeight: '420px', objectFit: 'cover' }}
                />
                <div 
                  className="position-absolute bottom-0 start-0 bg-white text-dark p-3 rounded-4 shadow-lg m-3 text-start border-start border-4 border-success"
                  style={{ maxWidth: '240px' }}
                >
                  <p className="fw-bold mb-1 small">Zero Waste Initiative</p>
                  <small className="text-muted">Promoting circular reuse and kindness every day.</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Statistics Section */}
      <section className="py-4 bg-white shadow-sm border-bottom">
        <div className="container">
          <div className="row text-center g-4">
            <div className="col-6 col-md-3">
              <h2 className="fw-bold text-success mb-1">500+</h2>
              <p className="text-muted small mb-0">Community Members</p>
            </div>
            <div className="col-6 col-md-3">
              <h2 className="fw-bold text-success mb-1">1,200+</h2>
              <p className="text-muted small mb-0">Items Rehomed</p>
            </div>
            <div className="col-6 col-md-3">
              <h2 className="fw-bold text-success mb-1">20+</h2>
              <p className="text-muted small mb-0">Cities Connected</p>
            </div>
            <div className="col-6 col-md-3">
              <h2 className="fw-bold text-success mb-1">100%</h2>
              <p className="text-muted small mb-0">Non-Profit & Free</p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse Categories Section */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-success fw-bold text-uppercase small tracking-wide">Explore Categories</span>
            <h2 className="fw-bold mt-1">What Would You Like to Share or Find?</h2>
            <p className="text-muted">Browse items by category to quickly discover available donations</p>
          </div>

          <div className="row g-3 g-md-4">
            {categories.map((cat, idx) => (
              <div className="col-6 col-md-4 col-lg-3" key={idx}>
                <Link to={`/browse?category=${cat.name}`} className="category-card shadow-sm h-100">
                  <div className="category-icon" style={{ backgroundColor: `${cat.color}15`, color: cat.color }}>
                    {cat.icon}
                  </div>
                  <h6 className="fw-bold mb-1">{cat.name}</h6>
                  <small className="text-muted">{cat.count}</small>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Donations Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
            <div>
              <span className="text-success fw-bold text-uppercase small">Available Right Now</span>
              <h2 className="fw-bold mt-1 mb-0">Featured Donations</h2>
              <p className="text-muted mb-0">Items recently listed by generous community members</p>
            </div>
            <Link to="/browse" className="btn btn-outline-success fw-medium mt-3 mt-md-0 rounded-pill px-4">
              View All Donations <FaArrowRight className="ms-2" />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <div className="alert alert-warning text-center p-4 rounded-4 shadow-sm">
              <p className="mb-2 fw-semibold">{error}</p>
              <Link to="/browse" className="btn btn-sm btn-success rounded-pill px-3">Retry Browse</Link>
            </div>
          ) : featuredItems.length === 0 ? (
            <div className="text-center py-5 bg-white rounded-4 shadow-sm p-4">
              <FaBoxOpen size={48} className="text-muted mb-3" />
              <h5 className="fw-bold text-muted">No items available yet</h5>
              <p className="text-muted small">Be the first donor to list an unused resource in your area!</p>
              <Link to={getDonateLink()} className="btn btn-success rounded-pill px-4 mt-2">
                Donate an Item
              </Link>
            </div>
          ) : (
            <div className="row g-4">
              {featuredItems.map((item) => (
                <div className="col-md-6 col-lg-4" key={item._id}>
                  <ItemCard item={item} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-success fw-bold text-uppercase small">Simple & Seamless</span>
            <h2 className="fw-bold mt-1">How DonateConnect Works</h2>
            <p className="text-muted">A clear, transparent 3-step process to give and receive</p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="step-card h-100">
                <div className="step-number">1</div>
                <h5 className="fw-bold mb-2">List an Item</h5>
                <p className="text-muted small mb-0">
                  Donors take a quick photo, specify the item condition, category, and city, and publish the listing in seconds.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="step-card h-100">
                <div className="step-number">2</div>
                <h5 className="fw-bold mb-2">Connect & Request</h5>
                <p className="text-muted small mb-0">
                  Receivers browse local listings and submit a donation request explaining why they need the item.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="step-card h-100">
                <div className="step-number">3</div>
                <h5 className="fw-bold mb-2">Handover & Reuse</h5>
                <p className="text-muted small mb-0">
                  Donor approves the request, coordinates safe pickup, and marks the donation completed. Waste is reduced!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img 
                src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=700&q=80" 
                alt="Community Help" 
                className="img-fluid rounded-4 shadow"
              />
            </div>
            <div className="col-lg-6">
              <span className="text-success fw-bold text-uppercase small">Community Impact</span>
              <h2 className="fw-bold mt-1 mb-3">Why Share on DonateConnect?</h2>
              <p className="text-muted mb-4">
                Millions of useful goods sit forgotten in closets, storage, or end up in landfills. 
                At the same time, students, families, and individuals around us urgently need those same resources.
              </p>

              <div className="d-flex align-items-start mb-3">
                <div className="p-2 rounded-circle bg-success text-white me-3 flex-shrink-0">
                  <FaRecycle size={18} />
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Zero Waste & Eco-Friendly</h6>
                  <p className="text-muted small mb-0">Every item reused is one less item manufactured or discarded into overflowing landfills.</p>
                </div>
              </div>

              <div className="d-flex align-items-start mb-3">
                <div className="p-2 rounded-circle bg-success text-white me-3 flex-shrink-0">
                  <FaHeart size={18} />
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Direct Help to Those in Need</h6>
                  <p className="text-muted small mb-0">Your books help students study, clothes keep families warm, and appliances make houses into homes.</p>
                </div>
              </div>

              <div className="d-flex align-items-start">
                <div className="p-2 rounded-circle bg-success text-white me-3 flex-shrink-0">
                  <FaShieldAlt size={18} />
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Safe & Respectful Platform</h6>
                  <p className="text-muted small mb-0">Protected accounts, transparent request statuses, and administrative oversight guarantee community safety.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-5 bg-success text-white text-center">
        <div className="container py-4">
          <FaUsers size={48} className="mb-3 text-warning" />
          <h2 className="display-6 fw-bold mb-3">Ready to Make a Difference?</h2>
          <p className="lead text-white-50 mx-auto mb-4" style={{ maxWidth: '640px' }}>
            Join thousands of everyday heroes turning unused items into meaningful community support. 
            Sign up today as a Donor or Receiver.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="/register" className="btn btn-warning btn-lg px-4 fw-bold rounded-pill shadow">
              Create Free Account
            </Link>
            <Link to="/browse" className="btn btn-outline-light btn-lg px-4 fw-medium rounded-pill">
              Explore Available Items
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
