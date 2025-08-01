import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHome, 
  faCog, 
  faGamepad, 
  faCoins, 
  faUser, 
  faSignOutAlt,
  faBars,
  faTimes,
  faHistory,
  faTrophy,
  faCrown,
  faUsers,
  faShieldAlt,
  faBell
} from '@fortawesome/free-solid-svg-icons';
import './Navigation.css';

const Navigation = () => {
  const { user, balance, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const userMenuRef = useRef(null);

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: faHome },
    { path: '/games', label: 'Games', icon: faGamepad },
    { path: '/achievements', label: 'Achievements', icon: faTrophy },
    { path: '/leaderboard', label: 'Leaderboard', icon: faCrown }
  ];

  // Check if user is admin
  const isAdmin = user && (user.email === 'admin@crypto.com' || user.isAdmin);

  // Handle click outside to close user menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      console.log('Click outside detected, userMenuRef:', userMenuRef.current);
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        console.log('Closing user menu');
        setIsUserMenuOpen(false);
      }
    };

    if (isUserMenuOpen) {
      console.log('Adding click outside listener');
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isUserMenuOpen]);

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleUserMenu = () => {
    console.log('Toggle user menu clicked, current state:', isUserMenuOpen);
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navigation">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/dashboard" className="nav-logo" onClick={closeMenu}>
          <div className="logo-icon">
            <FontAwesomeIcon icon={faCoins} />
          </div>
          <span className="logo-text gradient-text">CryptoMiner</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="nav-menu desktop-menu">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              <FontAwesomeIcon icon={item.icon} />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>

        {/* User Section */}
        <div className="nav-user">
          {/* Notification Bell */}
          <div className="notification-bell">
            <FontAwesomeIcon icon={faBell} />
          </div>
          
          {/* Balance Display */}
          <div className="balance-display">
            <FontAwesomeIcon icon={faCoins} className="balance-icon" />
            <span className="balance-amount">{balance.toFixed(4)}</span>
            <span className="balance-currency">BTC</span>
          </div>

          {/* User Avatar & Menu */}
          <div className="user-menu-container" ref={userMenuRef}>
            <button 
              className="user-avatar-btn"
              onClick={toggleUserMenu}
              aria-label="User menu"
            >
              <img 
                src={user?.avatar} 
                alt={user?.username} 
                className="user-avatar"
              />
              {user?.isPremium && (
                <div className="premium-badge">★</div>
              )}
            </button>

            {/* User Dropdown Menu */}
            {isUserMenuOpen && (
              <div className="user-dropdown glass" style={{border: '3px solid yellow'}}>
                <div className="user-info">
                  <img 
                    src={user?.avatar} 
                    alt={user?.username} 
                    className="user-avatar-large"
                  />
                  <div className="user-details">
                    <h4>{user?.username}</h4>
                    <p>{user?.email}</p>
                    {user?.isPremium && (
                      <span className="premium-status">Premium Member</span>
                    )}
                  </div>
                </div>
                <div className="dropdown-divider"></div>
                <Link 
                  to="/profile" 
                  className="dropdown-item"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <FontAwesomeIcon icon={faUser} />
                  <span>Profile</span>
                </Link>
                <Link 
                  to="/history" 
                  className="dropdown-item"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <FontAwesomeIcon icon={faHistory} />
                  <span>History</span>
                </Link>
                <Link 
                  to="/payment" 
                  className="dropdown-item"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <FontAwesomeIcon icon={faCoins} />
                  <span>Payment</span>
                </Link>
                <Link 
                  to="/community" 
                  className="dropdown-item"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <FontAwesomeIcon icon={faUsers} />
                  <span>Community</span>
                </Link>
                {isAdmin && (
                  <>
                    <div className="dropdown-divider"></div>
                    <Link 
                      to="/admin" 
                      className="dropdown-item admin-link"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <FontAwesomeIcon icon={faShieldAlt} />
                      <span>Admin Panel</span>
                    </Link>
                  </>
                )}
                <div className="dropdown-divider"></div>
                <button 
                  className="dropdown-item logout-btn"
                  onClick={handleLogout}
                >
                  <FontAwesomeIcon icon={faSignOutAlt} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-toggle"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-items">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`mobile-nav-link ${location.pathname === item.path ? 'active' : ''}`}
              onClick={closeMenu}
            >
              <FontAwesomeIcon icon={item.icon} />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
        <div className="mobile-user-info">
          <div className="mobile-balance">
            <FontAwesomeIcon icon={faCoins} />
            <span>{balance.toFixed(4)} BTC</span>
          </div>
          <button 
            className="mobile-logout-btn"
            onClick={handleLogout}
          >
            <FontAwesomeIcon icon={faSignOutAlt} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Backdrop for mobile menu */}
      {isMenuOpen && (
        <div className="mobile-backdrop" onClick={closeMenu}></div>
      )}
    </nav>
  );
};

export default Navigation; 