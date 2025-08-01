import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEnvelope, 
  faLock, 
  faEye, 
  faEyeSlash
} from '@fortawesome/free-solid-svg-icons';
import { faGoogle as faGoogleBrand, faFacebook as faFacebookBrand } from '@fortawesome/free-brands-svg-icons';
import LoadingSpinner from '../Common/LoadingSpinner';
import socialLoginService from '../../services/SocialLoginService';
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


  const { login } = useAuth();
  const navigate = useNavigate();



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

  const handleSocialLogin = async (provider) => {
    setIsLoading(true);
    setLoginError('');

    try {
      let result;
      
      if (provider === 'google') {
        result = await socialLoginService.signInWithGoogle();
      } else if (provider === 'facebook') {
        result = await socialLoginService.signInWithFacebook();
      } else {
        throw new Error('Unsupported provider');
      }

      if (result.success) {
        // Handle redirect to OAuth provider
        if (result.message && result.message.includes('Redirecting')) {
          // The redirect is already happening via window.location.href
          return;
        }
        
        // Handle successful OAuth callback or demo simulation
        if (result.user) {
          // Show success message for demo login
          if (result.message && result.message.includes('Demo')) {
            alert(result.message);
          }
          
          const socialUser = result.user;
          
          // Check if user already exists
          const existingUsers = JSON.parse(localStorage.getItem('cryptoAllUsers') || '[]');
          let user = existingUsers.find(u => u.email === socialUser.email);
          
          if (!user) {
            // Create new user from social login
            user = {
              id: socialUser.id,
              email: socialUser.email,
              username: socialUser.name || socialUser.firstName,
              password: `social_${socialUser.provider}_${socialUser.id}`,
              avatar: socialUser.avatar,
              joinDate: new Date().toISOString(),
              isPremium: false,
              socialProvider: socialUser.provider,
              socialId: socialUser.id
            };
            
            existingUsers.push(user);
            localStorage.setItem('cryptoAllUsers', JSON.stringify(existingUsers));
          }

          // Set current user
          localStorage.setItem('cryptoCurrentUser', JSON.stringify(user));
          
          // Navigate to dashboard
          navigate('/dashboard');
        }
      } else {
        setLoginError(result.error || `${provider} login failed`);
      }
    } catch (error) {
      console.error(`${provider} login error:`, error);
      setLoginError(`${provider} login failed. Please try again or use email/password.`);
    } finally {
      setIsLoading(false);
    }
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


        </div>
      </div>
    </div>
  );
};

export default Login; 