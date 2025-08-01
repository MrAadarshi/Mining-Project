import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEnvelope, 
  faLock, 
  faEye, 
  faEyeSlash,
  faUser,
  faGift
} from '@fortawesome/free-solid-svg-icons';
import { faGoogle as faGoogleBrand, faFacebook as faFacebookBrand } from '@fortawesome/free-brands-svg-icons';
import LoadingSpinner from '../Common/LoadingSpinner';
import socialLoginService from '../../services/SocialLoginService';
import referralService from '../../services/ReferralService';
import './Auth.css';

const Register = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [registerError, setRegisterError] = useState('');
  const [referralCode, setReferralCode] = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  // Check for referral code in URL
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const refCode = urlParams.get('ref');
    if (refCode) {
      setReferralCode(refCode);
    }
  }, [location]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username) {
      newErrors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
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
    setRegisterError('');

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const result = await register(formData.email, formData.password, formData.username);
      
      if (result.success) {
        // Process referral code if present
        if (referralCode && result.user) {
          try {
            await referralService.processReferral(referralCode, result.user.$id);
            console.log('Referral processed successfully');
          } catch (referralError) {
            console.error('Referral processing failed:', referralError);
            // Don't block registration if referral fails
          }
        }
        
        navigate('/dashboard');
      } else {
        setRegisterError(result.error || 'Registration failed. Please try again.');
      }
    } catch (error) {
      setRegisterError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialRegister = async (provider) => {
    setIsLoading(true);
    setRegisterError('');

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
          // Show success message for demo registration
          if (result.message && result.message.includes('Demo')) {
            alert(result.message);
          }
          
          const socialUser = result.user;
          
          // Check if user already exists
          const existingUsers = JSON.parse(localStorage.getItem('cryptoAllUsers') || '[]');
          const existingUser = existingUsers.find(u => u.email === socialUser.email);
          
          if (existingUser) {
            setRegisterError('An account with this email already exists. Please sign in instead.');
            return;
          }

          // Create new user
          const newUser = {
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
          
          existingUsers.push(newUser);
          localStorage.setItem('cryptoAllUsers', JSON.stringify(existingUsers));
          
          // Set current user
          localStorage.setItem('cryptoCurrentUser', JSON.stringify(newUser));
          
          // Navigate to dashboard
          navigate('/dashboard');
        }
      } else {
        setRegisterError(result.error || `${provider} registration failed`);
      }
    } catch (error) {
      console.error(`${provider} registration error:`, error);
      setRegisterError(`${provider} registration failed. Please try again or use email/password.`);
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrength = () => {
    if (!formData.password) return { strength: 0, label: '', color: '' };
    
    let strength = 0;
    if (formData.password.length >= 8) strength++;
    if (/[a-z]/.test(formData.password)) strength++;
    if (/[A-Z]/.test(formData.password)) strength++;
    if (/\d/.test(formData.password)) strength++;
    if (/[^A-Za-z0-9]/.test(formData.password)) strength++;

    const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    const colors = ['#dc3545', '#fd7e14', '#ffc107', '#28a745', '#20c997'];
    
    return {
      strength: Math.min(strength, 5),
      label: labels[Math.min(strength - 1, 4)],
      color: colors[Math.min(strength - 1, 4)]
    };
  };

  const passwordStrength = getPasswordStrength();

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
                <FontAwesomeIcon icon={faUser} />
              </div>
            </div>
            <h1 className="gradient-text">Create Account</h1>
            <p>Join CryptoMiner and start earning today</p>
          </div>

          {referralCode && (
            <div className="referral-notice">
              <div className="referral-badge">
                <FontAwesomeIcon icon={faGift} />
                Referral Code Applied
              </div>
              <p>You're joining with referral code: <strong>{referralCode}</strong></p>
            </div>
          )}

          {registerError && (
            <div className="auth-error">
              {registerError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                <FontAwesomeIcon icon={faUser} />
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className={`form-input ${errors.username ? 'error' : ''}`}
                placeholder="Choose a username"
                disabled={isLoading}
              />
              {errors.username && <div className="form-error">{errors.username}</div>}
            </div>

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
                  placeholder="Create a strong password"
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
              {formData.password && (
                <div className="password-strength">
                  <div className="strength-bar">
                    <div 
                      className="strength-fill" 
                      style={{ 
                        width: `${(passwordStrength.strength / 5) * 100}%`,
                        backgroundColor: passwordStrength.color
                      }}
                    ></div>
                  </div>
                  <span className="strength-label" style={{ color: passwordStrength.color }}>
                    {passwordStrength.label}
                  </span>
                </div>
              )}
              {errors.password && <div className="form-error">{errors.password}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">
                <FontAwesomeIcon icon={faLock} />
                Confirm Password
              </label>
              <div className="password-input-container">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                  placeholder="Confirm your password"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  disabled={isLoading}
                >
                  <FontAwesomeIcon icon={showConfirmPassword ? faEyeSlash : faEye} />
                </button>
              </div>
              {errors.confirmPassword && <div className="form-error">{errors.confirmPassword}</div>}
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
                <span className="checkmark"></span>
                I agree to the{' '}
                <Link to="/terms" className="auth-link">Terms of Service</Link>
                {' '}and{' '}
                <Link to="/privacy" className="auth-link">Privacy Policy</Link>
              </label>
              {errors.agreeToTerms && <div className="form-error">{errors.agreeToTerms}</div>}
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg w-100"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <LoadingSpinner size="small" text="" />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="auth-divider">
            <span>or sign up with</span>
          </div>

          <div className="social-login">
            <button
              type="button"
              className="btn btn-secondary social-btn"
              onClick={() => handleSocialRegister('google')}
              disabled={isLoading}
            >
              <FontAwesomeIcon icon={faGoogleBrand} />
              Google
            </button>
            <button
              type="button"
              className="btn btn-secondary social-btn"
              onClick={() => handleSocialRegister('facebook')}
              disabled={isLoading}
            >
              <FontAwesomeIcon icon={faFacebookBrand} />
              Facebook
            </button>
          </div>

          <div className="auth-footer">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="auth-link">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register; 