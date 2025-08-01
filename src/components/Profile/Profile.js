import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUser, 
  faEnvelope, 
  faCalendar, 
  faCrown,
  faEdit,
  faSave,
  faTimes,
  faCoins,
  faChartLine,
  faTrophy
} from '@fortawesome/free-solid-svg-icons';
import './Profile.css';

const Profile = () => {
  const { user, balance } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    username: user?.username || '',
    email: user?.email || ''
  });

  const stats = [
    {
      icon: faCoins,
      label: 'Total Earned',
      value: `${balance.toFixed(6)} BTC`,
      color: '#e94560'
    },
    {
      icon: faChartLine,
      label: 'Mining Sessions',
      value: '24',
      color: '#d63384'
    },
    {
      icon: faTrophy,
      label: 'Games Won',
      value: '8',
      color: '#28a745'
    },
    {
      icon: faCrown,
      label: 'Premium Status',
      value: user?.isPremium ? 'Active' : 'Inactive',
      color: user?.isPremium ? '#ffc107' : '#6c757d'
    }
  ];

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    // Here you would typically update the user data via API
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      username: user?.username || '',
      email: user?.email || ''
    });
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="profile">
      <div className="container">
        {/* Header */}
        <div className="profile-header">
          <h1 className="gradient-text">Profile</h1>
          <p>Manage your account settings and view statistics</p>
        </div>

        <div className="profile-content">
          {/* Profile Card */}
          <div className="profile-card card">
            <div className="profile-header-section">
              <div className="profile-avatar-section">
                <div className="profile-avatar">
                  <img src={user?.avatar} alt={user?.username} />
                  {user?.isPremium && (
                    <div className="premium-badge">
                      <FontAwesomeIcon icon={faCrown} />
                    </div>
                  )}
                </div>
                <div className="profile-info">
                  <h2>{user?.username}</h2>
                  <p className="user-email">{user?.email}</p>
                  <p className="join-date">Member since {formatDate(user?.joinDate)}</p>
                  {user?.isPremium && (
                    <span className="premium-status">
                      <FontAwesomeIcon icon={faCrown} />
                      Premium Member
                    </span>
                  )}
                </div>
              </div>
              <div className="profile-actions">
                {!isEditing ? (
                  <button 
                    className="btn btn-secondary"
                    onClick={handleEdit}
                  >
                    <FontAwesomeIcon icon={faEdit} />
                    Edit Profile
                  </button>
                ) : (
                  <div className="edit-actions">
                    <button 
                      className="btn btn-primary"
                      onClick={handleSave}
                    >
                      <FontAwesomeIcon icon={faSave} />
                      Save
                    </button>
                    <button 
                      className="btn btn-secondary"
                      onClick={handleCancel}
                    >
                      <FontAwesomeIcon icon={faTimes} />
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Profile Form */}
            <div className="profile-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    <FontAwesomeIcon icon={faUser} />
                    Username
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="username"
                      value={editData.username}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  ) : (
                    <div className="form-display">{user?.username}</div>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">
                    <FontAwesomeIcon icon={faEnvelope} />
                    Email
                  </label>
                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={editData.email}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  ) : (
                    <div className="form-display">{user?.email}</div>
                  )}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    <FontAwesomeIcon icon={faCalendar} />
                    Join Date
                  </label>
                  <div className="form-display">{formatDate(user?.joinDate)}</div>
                </div>
                <div className="form-group">
                  <label className="form-label">
                    <FontAwesomeIcon icon={faCrown} />
                    Membership
                  </label>
                  <div className="form-display">
                    {user?.isPremium ? (
                      <span className="premium-badge-text">
                        <FontAwesomeIcon icon={faCrown} />
                        Premium
                      </span>
                    ) : (
                      'Free'
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="stats-section">
            <h3>Your Statistics</h3>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card card">
                  <div className="stat-icon" style={{ backgroundColor: stat.color }}>
                    <FontAwesomeIcon icon={stat.icon} />
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Settings */}
          <div className="settings-section">
            <div className="settings-card card">
              <h3>Account Settings</h3>
              <div className="settings-list">
                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Email Notifications</h4>
                    <p>Receive updates about your mining activity</p>
                  </div>
                  <label className="switch">
                    <input type="checkbox" defaultChecked />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Two-Factor Authentication</h4>
                    <p>Add an extra layer of security to your account</p>
                  </div>
                  <label className="switch">
                    <input type="checkbox" />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Auto-Mining</h4>
                    <p>Automatically start mining when you visit the dashboard</p>
                  </div>
                  <label className="switch">
                    <input type="checkbox" defaultChecked />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile; 