import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBell, 
  faGift, 
  faTrophy, 
  faFire, 
  faStar,
  faCoins,
  faUsers,
  faClock,
  faCheck,
  faTimes,
  faCrown,
  faRocket,
  faExclamationTriangle,
  faInfoCircle
} from '@fortawesome/free-solid-svg-icons';
import './NotificationCenter.css';

const NotificationCenter = () => {
  const { user, balance } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [filter, setFilter] = useState('all');

  // Sample notifications
  const sampleNotifications = [
    {
      id: 1,
      type: 'reward',
      title: 'Mining Session Complete!',
      message: 'You earned 0.0001 BTC from your mining session.',
      icon: faCoins,
      timestamp: '2 minutes ago',
      read: false,
      action: 'claim',
      reward: 0.0001
    },
    {
      id: 2,
      type: 'achievement',
      title: 'New Achievement Unlocked!',
      message: 'Congratulations! You\'ve unlocked the "First Mining Session" achievement.',
      icon: faTrophy,
      timestamp: '5 minutes ago',
      read: false,
      action: 'view',
      achievement: 'First Mining Session'
    },
    {
      id: 3,
      type: 'challenge',
      title: 'Daily Challenge Available',
      message: 'New daily challenge: Watch 5 ads to earn 0.0005 BTC bonus!',
      icon: faFire,
      timestamp: '10 minutes ago',
      read: false,
      action: 'participate',
      challenge: 'Watch 5 Ads'
    },
    {
      id: 4,
      type: 'referral',
      title: 'New Referral!',
      message: 'JohnDoe joined using your referral link. You earned 0.0001 BTC!',
      icon: faUsers,
      timestamp: '1 hour ago',
      read: true,
      action: 'claim',
      reward: 0.0001
    },
    {
      id: 5,
      type: 'competition',
      title: 'Competition Update',
      message: 'You\'re now in 3rd place in the Weekly Mining Competition!',
      icon: faCrown,
      timestamp: '2 hours ago',
      read: true,
      action: 'view',
      competition: 'Weekly Mining'
    },
    {
      id: 6,
      type: 'streak',
      title: 'Streak Milestone!',
      message: 'Amazing! You\'ve maintained a 7-day mining streak!',
      icon: faFire,
      timestamp: '3 hours ago',
      read: true,
      action: 'claim',
      reward: 0.0002
    },
    {
      id: 7,
      type: 'system',
      title: 'System Maintenance',
      message: 'Scheduled maintenance on Sunday 2-4 AM. Mining will be paused.',
      icon: faInfoCircle,
      timestamp: '1 day ago',
      read: true,
      action: 'dismiss'
    },
    {
      id: 8,
      type: 'premium',
      title: 'Premium Feature Available',
      message: 'Upgrade to Premium for 2x mining speed and exclusive rewards!',
      icon: faStar,
      timestamp: '2 days ago',
      read: true,
      action: 'upgrade'
    }
  ];

  useEffect(() => {
    loadNotifications();
    generateNewNotifications();
  }, [user]);

  const loadNotifications = () => {
    setNotifications(sampleNotifications);
    setUnreadCount(sampleNotifications.filter(n => !n.read).length);
  };

  const generateNewNotifications = () => {
    // Simulate new notifications
    const interval = setInterval(() => {
      const newNotification = {
        id: Date.now(),
        type: 'reward',
        title: 'Bonus Reward!',
        message: 'You\'ve been awarded a bonus for being active!',
        icon: faGift,
        timestamp: 'Just now',
        read: false,
        action: 'claim',
        reward: 0.00005
      };
      
      setNotifications(prev => [newNotification, ...prev]);
      setUnreadCount(prev => prev + 1);
    }, 300000); // Every 5 minutes

    return () => clearInterval(interval);
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
    setUnreadCount(0);
  };

  const deleteNotification = (notificationId) => {
    setNotifications(prev => 
      prev.filter(notification => notification.id !== notificationId)
    );
  };

  const handleNotificationAction = (notification) => {
    markAsRead(notification.id);
    
    switch (notification.action) {
      case 'claim':
        alert(`🎉 Claimed ${notification.reward} BTC!`);
        break;
      case 'view':
        alert(`Viewing ${notification.achievement || notification.competition}`);
        break;
      case 'participate':
        alert('Redirecting to challenge...');
        break;
      case 'upgrade':
        alert('Redirecting to premium upgrade...');
        break;
      default:
        break;
    }
  };

  const getNotificationIcon = (notification) => {
    return <FontAwesomeIcon icon={notification.icon} />;
  };

  const getNotificationClass = (notification) => {
    return `notification-item ${notification.type} ${notification.read ? 'read' : 'unread'}`;
  };

  const getFilteredNotifications = () => {
    if (filter === 'all') return notifications;
    return notifications.filter(notification => notification.type === filter);
  };

  const getNotificationTypeLabel = (type) => {
    switch (type) {
      case 'reward': return 'Rewards';
      case 'achievement': return 'Achievements';
      case 'challenge': return 'Challenges';
      case 'referral': return 'Referrals';
      case 'competition': return 'Competitions';
      case 'streak': return 'Streaks';
      case 'system': return 'System';
      case 'premium': return 'Premium';
      default: return 'All';
    }
  };

  const notificationTypes = [
    { id: 'all', label: 'All', icon: faBell },
    { id: 'reward', label: 'Rewards', icon: faGift },
    { id: 'achievement', label: 'Achievements', icon: faTrophy },
    { id: 'challenge', label: 'Challenges', icon: faFire },
    { id: 'referral', label: 'Referrals', icon: faUsers },
    { id: 'competition', label: 'Competitions', icon: faCrown },
    { id: 'streak', label: 'Streaks', icon: faFire },
    { id: 'system', label: 'System', icon: faInfoCircle },
    { id: 'premium', label: 'Premium', icon: faStar }
  ];

  return (
    <div className="notification-center">
      {/* Notification Bell */}
      <div className="notification-bell" onClick={() => setShowNotifications(!showNotifications)}>
        <FontAwesomeIcon icon={faBell} />
        {unreadCount > 0 && (
          <span className="notification-badge">{unreadCount}</span>
        )}
      </div>

      {/* Notification Panel */}
      {showNotifications && (
        <div className="notification-panel">
          <div className="notification-header">
            <h3>Notifications</h3>
            <div className="header-actions">
              <button 
                className="mark-all-read-btn"
                onClick={markAllAsRead}
              >
                <FontAwesomeIcon icon={faCheck} />
                Mark All Read
              </button>
              <button 
                className="close-btn"
                onClick={() => setShowNotifications(false)}
              >
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="notification-filters">
            {notificationTypes.map(type => (
              <button 
                key={type.id}
                className={`filter-btn ${filter === type.id ? 'active' : ''}`}
                onClick={() => setFilter(type.id)}
              >
                <FontAwesomeIcon icon={type.icon} />
                <span>{type.label}</span>
              </button>
            ))}
          </div>

          {/* Notifications List */}
          <div className="notifications-list">
            {getFilteredNotifications().length > 0 ? (
              getFilteredNotifications().map(notification => (
                <div key={notification.id} className={getNotificationClass(notification)}>
                  <div className="notification-icon">
                    {getNotificationIcon(notification)}
                  </div>
                  
                  <div className="notification-content">
                    <div className="notification-header">
                      <h4>{notification.title}</h4>
                      <span className="notification-time">{notification.timestamp}</span>
                    </div>
                    
                    <p className="notification-message">{notification.message}</p>
                    
                    {notification.reward && (
                      <div className="notification-reward">
                        <FontAwesomeIcon icon={faCoins} />
                        <span>+{notification.reward} BTC</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="notification-actions">
                    {notification.action && notification.action !== 'dismiss' && (
                      <button 
                        className="action-btn"
                        onClick={() => handleNotificationAction(notification)}
                      >
                        {notification.action === 'claim' && <FontAwesomeIcon icon={faGift} />}
                        {notification.action === 'view' && <FontAwesomeIcon icon={faEye} />}
                        {notification.action === 'participate' && <FontAwesomeIcon icon={faRocket} />}
                        {notification.action === 'upgrade' && <FontAwesomeIcon icon={faStar} />}
                        {notification.action}
                      </button>
                    )}
                    
                    <button 
                      className="delete-btn"
                      onClick={() => deleteNotification(notification.id)}
                    >
                      <FontAwesomeIcon icon={faTimes} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-notifications">
                <div className="empty-icon">🔔</div>
                <h3>No notifications</h3>
                <p>You're all caught up!</p>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <button className="quick-action-btn">
              <FontAwesomeIcon icon={faFire} />
              Daily Challenges
            </button>
            <button className="quick-action-btn">
              <FontAwesomeIcon icon={faTrophy} />
              Competitions
            </button>
            <button className="quick-action-btn">
              <FontAwesomeIcon icon={faUsers} />
              Referrals
            </button>
          </div>
        </div>
      )}

      {/* Notification Settings */}
      <div className="notification-settings">
        <h3>Notification Preferences</h3>
        <div className="settings-grid">
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked />
              Mining rewards
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked />
              Daily challenges
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked />
              Referral bonuses
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked />
              Competition updates
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked />
              Achievement unlocks
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" />
              System announcements
            </label>
          </div>
        </div>
      </div>

      {/* Notification Stats */}
      <div className="notification-stats">
        <div className="stat-item">
          <div className="stat-icon">
            <FontAwesomeIcon icon={faBell} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{notifications.length}</div>
            <div className="stat-label">Total Notifications</div>
          </div>
        </div>
        
        <div className="stat-item">
          <div className="stat-icon">
            <FontAwesomeIcon icon={faGift} />
          </div>
          <div className="stat-content">
            <div className="stat-value">
              {notifications
                .filter(n => n.type === 'reward')
                .reduce((total, n) => total + (n.reward || 0), 0)
                .toFixed(4)
              }
            </div>
            <div className="stat-label">Total Rewards</div>
          </div>
        </div>
        
        <div className="stat-item">
          <div className="stat-icon">
            <FontAwesomeIcon icon={faTrophy} />
          </div>
          <div className="stat-content">
            <div className="stat-value">
              {notifications.filter(n => n.type === 'achievement').length}
            </div>
            <div className="stat-label">Achievements</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter; 