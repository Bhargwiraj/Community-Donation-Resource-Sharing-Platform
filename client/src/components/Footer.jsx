import { Link } from 'react-router-dom';
import { FaHandHoldingHeart, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 className="d-flex align-items-center mb-3">
              <FaHandHoldingHeart className="me-2 text-success" />
              DonateConnect
            </h5>
            <p className="text-secondary">
              A community platform connecting donors with people in need. 
              Share unused resources, reduce waste, and make a positive impact.
            </p>
          </div>
          <div className="col-md-2 mb-4">
            <h6 className="text-success mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none">Home</Link></li>
              <li className="mb-2"><Link to="/about" className="text-secondary text-decoration-none">About</Link></li>
              <li className="mb-2"><Link to="/browse" className="text-secondary text-decoration-none">Browse</Link></li>
              <li className="mb-2"><Link to="/contact" className="text-secondary text-decoration-none">Contact</Link></li>
            </ul>
          </div>
          <div className="col-md-3 mb-4">
            <h6 className="text-success mb-3">Categories</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/browse?category=Books" className="text-secondary text-decoration-none">Books</Link></li>
              <li className="mb-2"><Link to="/browse?category=Clothes" className="text-secondary text-decoration-none">Clothes</Link></li>
              <li className="mb-2"><Link to="/browse?category=Electronics" className="text-secondary text-decoration-none">Electronics</Link></li>
              <li className="mb-2"><Link to="/browse?category=Household" className="text-secondary text-decoration-none">Household</Link></li>
            </ul>
          </div>
          <div className="col-md-3 mb-4">
            <h6 className="text-success mb-3">Contact Info</h6>
            <ul className="list-unstyled text-secondary">
              <li className="mb-2"><FaMapMarkerAlt className="me-2 text-success" />Mumbai, India</li>
              <li className="mb-2"><FaEnvelope className="me-2 text-success" />info@donateconnect.com</li>
              <li className="mb-2"><FaPhone className="me-2 text-success" />+91 9876543210</li>
            </ul>
          </div>
        </div>
        <hr className="border-secondary" />
        <p className="text-center text-secondary mb-0">
          © {new Date().getFullYear()} DonateConnect. All rights reserved. Built with ❤️ for the community.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
