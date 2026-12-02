import { Link } from 'react-router-dom';
import { FaHandHoldingHeart, FaLeaf, FaHandsHelping, FaGlobeAsia, FaAward, FaUsers } from 'react-icons/fa';

const About = () => {
  return (
    <div className="about-page py-5">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5 pb-3">
          <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill fw-semibold mb-2">
            Our Mission & Story
          </span>
          <h1 className="fw-bold display-5 text-dark">About DonateConnect</h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '680px' }}>
            We are dedicated to building a compassionate, sustainable world where no usable resource goes to waste, 
            and everyone in our community has access to what they need.
          </p>
        </div>

        {/* Story Section */}
        <div className="row align-items-center g-5 mb-5 pb-4">
          <div className="col-lg-6">
            <h2 className="fw-bold text-success mb-3">Connecting Generosity With Real Need</h2>
            <p className="text-secondary leading-relaxed">
              Every day, high-quality textbooks, warm winter clothing, operational electronics, and home essentials 
              gather dust in storage or get dumped in municipal waste. At the very same moment, students struggle to afford 
              study materials, parents look for children's clothes, and families try to furnish modest rooms.
            </p>
            <p className="text-secondary leading-relaxed">
              <strong>DonateConnect</strong> was born out of a simple conviction: sharing should be effortless, 
              dignified, and direct. We built this platform as an open neighborhood bridge where donors can list what they 
              no longer need, and receivers can make transparent, respectful requests without middlemen or markups.
            </p>
            <div className="row g-3 mt-2">
              <div className="col-sm-6">
                <div className="border-start border-4 border-success ps-3">
                  <h4 className="fw-bold mb-1 text-dark">100% Free</h4>
                  <small className="text-muted">No commissions, hidden fees, or sales. Pure sharing.</small>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="border-start border-4 border-success ps-3">
                  <h4 className="fw-bold mb-1 text-dark">Hyper-Local</h4>
                  <small className="text-muted">Connect by city and neighborhood for easy pickup.</small>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="position-relative">
              <img 
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=700&q=80" 
                alt="Community volunteers" 
                className="img-fluid rounded-4 shadow"
              />
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="my-5 py-4">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Our Guiding Values</h2>
            <p className="text-muted">The core principles behind every decision on our platform</p>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 text-center">
                <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 mx-auto mb-3" style={{ width: '64px', height: '64px' }}>
                  <FaHandHoldingHeart size={26} />
                </div>
                <h5 className="fw-bold mb-2">Unconditional Kindness</h5>
                <p className="text-muted small mb-0">Giving freely from what we have to uplift those around us.</p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 text-center">
                <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 mx-auto mb-3" style={{ width: '64px', height: '64px' }}>
                  <FaLeaf size={26} />
                </div>
                <h5 className="fw-bold mb-2">Sustainability</h5>
                <p className="text-muted small mb-0">Promoting the circular economy by extending the life cycle of every manufactured item.</p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 text-center">
                <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 mx-auto mb-3" style={{ width: '64px', height: '64px' }}>
                  <FaHandsHelping size={26} />
                </div>
                <h5 className="fw-bold mb-2">Human Dignity</h5>
                <p className="text-muted small mb-0">Treating every receiver and donor with deep respect, privacy, and equality.</p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 text-center">
                <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 mx-auto mb-3" style={{ width: '64px', height: '64px' }}>
                  <FaGlobeAsia size={26} />
                </div>
                <h5 className="fw-bold mb-2">Community Resilience</h5>
                <p className="text-muted small mb-0">Strengthening local ties so neighbors can rely on each other in times of need.</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-light rounded-4 p-5 text-center my-4 border">
          <h3 className="fw-bold mb-3">Be Part of the Solution</h3>
          <p className="text-muted mx-auto mb-4" style={{ maxWidth: '540px' }}>
            Whether you have extra items in your wardrobe or need study resources for your education, 
            you have a welcoming home here.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="/register" className="btn btn-success px-4 py-2 rounded-pill fw-semibold">
              Join Our Community
            </Link>
            <Link to="/browse" className="btn btn-outline-secondary px-4 py-2 rounded-pill fw-medium">
              Browse Available Items
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
