import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaHandHoldingHeart, FaUser, FaSignOutAlt, FaTachometerAlt, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [navCollapsed, setNavCollapsed] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'admin': return '/admin/dashboard';
      case 'donor': return '/donor/dashboard';
      case 'receiver': return '/receiver/dashboard';
      default: return '/';
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow-sm sticky-top py-2">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center fw-bold fs-4" to="/" onClick={() => setNavCollapsed(true)}>
          <FaHandHoldingHeart className="me-2 text-white" size={28} />
          DonateConnect
        </Link>

        <button 
          className="navbar-toggler border-0" 
          type="button" 
          onClick={() => setNavCollapsed(!navCollapsed)}
          aria-label="Toggle navigation"
        >
          {navCollapsed ? <FaBars size={20} /> : <FaTimes size={20} />}
        </button>

        <div className={`collapse navbar-collapse ${navCollapsed ? '' : 'show'}`} id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 fw-medium">
            <li className="nav-item">
              <Link className="nav-link text-white px-3" to="/" onClick={() => setNavCollapsed(true)}>Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white px-3" to="/about" onClick={() => setNavCollapsed(true)}>About Us</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white px-3" to="/browse" onClick={() => setNavCollapsed(true)}>Browse Donations</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white px-3" to="/contact" onClick={() => setNavCollapsed(true)}>Contact</Link>
            </li>
          </ul>

          <ul className="navbar-nav align-items-lg-center">
            {isAuthenticated ? (
              <>
                <li className="nav-item me-lg-2">
                  <Link 
                    className="btn btn-light text-success btn-sm fw-semibold d-flex align-items-center my-1 my-lg-0 px-3" 
                    to={getDashboardLink()}
                    onClick={() => setNavCollapsed(true)}
                  >
                    <FaTachometerAlt className="me-2" /> 
                    {user?.role === 'admin' ? 'Admin Panel' : user?.role === 'donor' ? 'Donor Dashboard' : 'My Requests'}
                  </Link>
                </li>
                
                <li className="nav-item dropdown position-relative">
                  <button 
                    className="btn btn-outline-light btn-sm dropdown-toggle d-flex align-items-center px-3 my-1 my-lg-0" 
                    type="button"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                  >
                    <FaUser className="me-2" /> 
                    <span>{user?.name?.split(' ')[0]}</span>
                    <span className="badge bg-light text-success ms-2 text-uppercase" style={{ fontSize: '10px' }}>
                      {user?.role}
                    </span>
                  </button>

                  {dropdownOpen && (
                    <ul 
                      className="dropdown-menu dropdown-menu-end show position-absolute shadow border-0 mt-2" 
                      style={{ right: 0, left: 'auto', zIndex: 1050 }}
                    >
                      <li className="px-3 py-2 border-bottom">
                        <p className="mb-0 fw-bold small text-dark">{user?.name}</p>
                        <p className="mb-0 text-muted small">{user?.email}</p>
                      </li>
                      <li>
                        <Link 
                          className="dropdown-item py-2" 
                          to={`/${user?.role}/profile`}
                          onClick={() => { setDropdownOpen(false); setNavCollapsed(true); }}
                        >
                          My Profile
                        </Link>
                      </li>
                      <li>
                        <Link 
                          className="dropdown-item py-2" 
                          to={getDashboardLink()}
                          onClick={() => { setDropdownOpen(false); setNavCollapsed(true); }}
                        >
                          Dashboard
                        </Link>
                      </li>
                      <li><hr className="dropdown-divider my-1" /></li>
                      <li>
                        <button className="dropdown-item py-2 text-danger d-flex align-items-center" onClick={handleLogout}>
                          <FaSignOutAlt className="me-2" /> Logout
                        </button>
                      </li>
                    </ul>
                  )}
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link 
                    className="nav-link text-white px-3" 
                    to="/login"
                    onClick={() => setNavCollapsed(true)}
                  >
                    Login
                  </Link>
                </li>
                <li className="nav-item ms-lg-2">
                  <Link 
                    className="btn btn-outline-light btn-sm fw-medium px-3 my-1 my-lg-0" 
                    to="/register"
                    onClick={() => setNavCollapsed(true)}
                  >
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
