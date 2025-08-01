import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEnvelope, 
  faLock, 
  faEye, 
  faEyeSlash,
  faGoogle,
  faFacebook,
  faBug,
  faUserPlus
} from '@fortawesome/free-solid-svg-icons';
import { faGoogle as faGoogleBrand, faFacebook as faFacebookBrand } from '@fortawesome/free-brands-svg-icons';
import LoadingSpinner from '../Common/LoadingSpinner';
import './Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [showDebug, setShowDebug] = useState(false);
  const [storedUsers, setStoredUsers] = useState([]);

  const { login } = useAuth();
  const navigate = useNavigate();

  // Check localStorage for existing users
  useEffect(() => {
    const users = localStorage.getItem('cryptoAllUsers');
    if (users) {
      try {
        setStoredUsers(JSON.parse(users));
      } catch (error) {
        console.error('Error parsing stored users:', error);
      }
    }
  }, []);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        navigate('/dashboard');
      } else {
        setLoginError(result.error || 'Login failed. Please try again.');
      }
    } catch (error) {
      setLoginError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    // Mock social login
    console.log(`${provider} login clicked`);
  };

  const clearAllData = () => {
    if (window.confirm('This will clear all stored data. Are you sure?')) {
      localStorage.clear();
      setStoredUsers([]);
      alert('All data cleared. You can now register a new account.');
    }
  };

  const createTestUser = () => {
    const testUser = {
      id: Date.now().toString(),
      email: 'test@example.com',
      password: '123456',
      username: 'testuser',
      avatar: 'https://via.placeholder.com/150',
      joinDate: new Date().toISOString(),
      isPremium: false
    };

    const existingUsers = JSON.parse(localStorage.getItem('cryptoAllUsers') || '[]');
    existingUsers.push(testUser);
    localStorage.setItem('cryptoAllUsers', JSON.stringify(existingUsers));
    setStoredUsers(existingUsers);
    
    alert('Test user created! Email: test@example.com, Password: 123456');
  };

  return (
    <div className="auth-container">
      <div className="auth-background">
        <div className="auth-particles">
          {[...Array(50)].map((_, i) => (
            <div key={i} className="particle" style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}></div>
          ))}
        </div>
      </div>

      <div className="auth-content">
        <div className="auth-card glass">
          <div className="auth-header">
            <div className="auth-logo">
              <div className="logo-icon">
                <FontAwesomeIcon icon={faLock} />
              </div>
            </div>
            <h1 className="gradient-text">Welcome Back</h1>
            <p>Sign in to your CryptoMiner account</p>
          </div>

          {loginError && (
            <div className="auth-error">
              {loginError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                <FontAwesomeIcon icon={faEnvelope} />
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="Enter your email"
                disabled={isLoading}
              />
              {errors.email && <div className="form-error">{errors.email}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                <FontAwesomeIcon icon={faLock} />
                Password
              </label>
              <div className="password-input-container">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  placeholder="Enter your password"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                </button>
              </div>
              {errors.password && <div className="form-error">{errors.password}</div>}
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
                <span className="checkmark"></span>
                Remember me
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg w-100"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <LoadingSpinner size="small" text="" />
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="auth-divider">
            <span>or continue with</span>
          </div>

          <div className="social-login">
            <button
              type="button"
              className="btn btn-secondary social-btn"
              onClick={() => handleSocialLogin('google')}
              disabled={isLoading}
            >
              <FontAwesomeIcon icon={faGoogleBrand} />
              Google
            </button>
            <button
              type="button"
              className="btn btn-secondary social-btn"
              onClick={() => handleSocialLogin('facebook')}
              disabled={isLoading}
            >
              <FontAwesomeIcon icon={faFacebookBrand} />
              Facebook
            </button>
          </div>

          <div className="auth-footer">
            <p>
              Don't have an account?{' '}
              <Link to="/register" className="auth-link">
                Sign up here
              </Link>
            </p>
            <Link to="/forgot-password" className="auth-link">
              Forgot your password?
            </Link>
          </div>

          {/* Debug Section */}
          <div className="debug-section" style={{ marginTop: '20px', padding: '15px', border: '1px solid #e94560', borderRadius: '8px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowDebug(!showDebug)}
              style={{ marginBottom: '10px' }}
            >
              <FontAwesomeIcon icon={faBug} />
              {showDebug ? ' Hide Debug Info' : ' Show Debug Info'}
            </button>
            
            {showDebug && (
              <div>
                <h4 style={{ color: '#e94560', marginBottom: '10px' }}>Debug Information</h4>
                
                <div style={{ marginBottom: '15px' }}>
                  <strong>Stored Users ({storedUsers.length}):</strong>
                  {storedUsers.length > 0 ? (
                    <ul style={{ marginTop: '5px', fontSize: '12px' }}>
                      {storedUsers.map((user, index) => (
                        <li key={index}>
                          Email: {user.email} | Username: {user.username} | ID: {user.id}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ color: '#ffc107', fontSize: '12px' }}>No users found in localStorage</p>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-warning btn-sm"
                    onClick={createTestUser}
                  >
                    <FontAwesomeIcon icon={faUserPlus} />
                    Create Test User
                  </button>
                  
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={clearAllData}
                  >
                    Clear All Data
                  </button>
                </div>

                <p style={{ fontSize: '11px', color: '#b8b9bc', marginTop: '10px' }}>
                  <strong>Test User Credentials:</strong><br/>
                  Email: test@example.com<br/>
                  Password: 123456
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login; 