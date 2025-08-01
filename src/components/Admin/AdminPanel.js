import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUsers, 
  faCoins, 
  faCog, 
  faChartLine, 
  faCrown,
  faUserEdit,
  faTrash,
  faEye,
  faSave,
  faPlus,
  faSearch,
  faFilter,
  faDownload,
  faUpload,
  faShieldAlt,
  faWallet,
  faHistory,
  faBan,
  faCheck,
  faTimes,
  faEdit,
  faKey,
  faChartBar,
  faExclamationTriangle,
  faRocket,
  faClock,
  faDatabase,
  faCogs,
  faBell,
  faBullhorn,
  faFileAlt,
  faNetworkWired,
  faShieldVirus,
  faUserShield,
  faMoneyBillWave,
  faPercentage,
  faTachometerAlt
} from '@fortawesome/free-solid-svg-icons';
import './AdminPanel.css';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [systemSettings, setSystemSettings] = useState({
    miningRate: 0.0001,
    hashRate: 0.5,
    sessionDuration: 3600,
    premiumMultiplier: 2,
    premiumBonus: 0.5,
    minPayout: 0.001,
    maxPayout: 1.0,
    adReward: 0.001,
    maintenanceMode: false,
    registrationEnabled: true
  });
  const [payoutRequests, setPayoutRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [bulkAction, setBulkAction] = useState('');
  const [systemLogs, setSystemLogs] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);

  // Load data on component mount
  useEffect(() => {
    loadAllData();
    loadSystemLogs();
    loadAnnouncements();
  }, []);

  const loadAllData = () => {
    loadUsers();
    loadSystemSettings();
    loadPayoutRequests();
  };

  const loadUsers = () => {
    const allUsers = localStorage.getItem('cryptoAllUsers');
    const usersList = allUsers ? JSON.parse(allUsers) : [];
    
    // Load additional user data
    const enrichedUsers = usersList.map(user => {
      const userBalance = localStorage.getItem(`crypto_${user.id}_balance`);
      const userMiningHistory = localStorage.getItem(`crypto_${user.id}_miningHistory`);
      const userMiningState = localStorage.getItem(`crypto_${user.id}_miningState`);
      
      return {
        ...user,
        balance: userBalance ? parseFloat(userBalance) : 0,
        totalMiningSessions: userMiningHistory ? JSON.parse(userMiningHistory).length : 0,
        isCurrentlyMining: userMiningState ? JSON.parse(userMiningState).isMining : false,
        joinDate: user.joinDate || new Date().toISOString()
      };
    });
    
    setUsers(enrichedUsers);
  };

  const loadSystemSettings = () => {
    const savedSettings = localStorage.getItem('cryptoSystemSettings');
    if (savedSettings) {
      setSystemSettings(JSON.parse(savedSettings));
    }
  };

  const loadPayoutRequests = () => {
    const savedRequests = localStorage.getItem('cryptoPayoutRequests');
    setPayoutRequests(savedRequests ? JSON.parse(savedRequests) : []);
  };

  const loadSystemLogs = () => {
    const savedLogs = localStorage.getItem('cryptoSystemLogs');
    setSystemLogs(savedLogs ? JSON.parse(savedLogs) : []);
  };

  const loadAnnouncements = () => {
    const savedAnnouncements = localStorage.getItem('cryptoAnnouncements');
    setAnnouncements(savedAnnouncements ? JSON.parse(savedAnnouncements) : []);
  };

  const saveSystemSettings = () => {
    localStorage.setItem('cryptoSystemSettings', JSON.stringify(systemSettings));
    setShowSettingsModal(false);
  };

  const updateUser = (userId, updates) => {
    const allUsers = localStorage.getItem('cryptoAllUsers');
    const usersList = allUsers ? JSON.parse(allUsers) : [];
    
    const updatedUsers = usersList.map(user => 
      user.id === userId ? { ...user, ...updates } : user
    );
    
    localStorage.setItem('cryptoAllUsers', JSON.stringify(updatedUsers));
    loadUsers();
    setShowUserModal(false);
  };

  const deleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      const allUsers = localStorage.getItem('cryptoAllUsers');
      const usersList = allUsers ? JSON.parse(allUsers) : [];
      
      const updatedUsers = usersList.filter(user => user.id !== userId);
      localStorage.setItem('cryptoAllUsers', JSON.stringify(updatedUsers));
      
      // Clean up user-specific data
      localStorage.removeItem(`crypto_${userId}_balance`);
      localStorage.removeItem(`crypto_${userId}_miningHistory`);
      localStorage.removeItem(`crypto_${userId}_miningState`);
      localStorage.removeItem(`crypto_${userId}_miningSession`);
      
      loadUsers();
    }
  };

  const banUser = (userId) => {
    updateUser(userId, { isBanned: true });
  };

  const unbanUser = (userId) => {
    updateUser(userId, { isBanned: false });
  };

  const approvePayout = (requestId) => {
    const updatedRequests = payoutRequests.map(request => 
      request.id === requestId ? { ...request, status: 'approved', approvedAt: new Date().toISOString() } : request
    );
    setPayoutRequests(updatedRequests);
    localStorage.setItem('cryptoPayoutRequests', JSON.stringify(updatedRequests));
  };

  const rejectPayout = (requestId) => {
    const updatedRequests = payoutRequests.map(request => 
      request.id === requestId ? { ...request, status: 'rejected', rejectedAt: new Date().toISOString() } : request
    );
    setPayoutRequests(updatedRequests);
    localStorage.setItem('cryptoPayoutRequests', JSON.stringify(updatedRequests));
  };

  // Bulk Operations
  const handleBulkAction = () => {
    if (selectedUsers.length === 0) return;

    switch (bulkAction) {
      case 'ban':
        selectedUsers.forEach(userId => banUser(userId));
        break;
      case 'unban':
        selectedUsers.forEach(userId => unbanUser(userId));
        break;
      case 'delete':
        if (window.confirm(`Are you sure you want to delete ${selectedUsers.length} users?`)) {
          selectedUsers.forEach(userId => deleteUser(userId));
        }
        break;
      case 'premium':
        selectedUsers.forEach(userId => updateUser(userId, { isPremium: true }));
        break;
      case 'remove_premium':
        selectedUsers.forEach(userId => updateUser(userId, { isPremium: false }));
        break;
    }
    
    setSelectedUsers([]);
    setShowBulkModal(false);
    setBulkAction('');
  };

  const toggleUserSelection = (userId) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const selectAllUsers = () => {
    setSelectedUsers(filteredUsers.map(user => user.id));
  };

  const clearSelection = () => {
    setSelectedUsers([]);
  };

  // System Logs
  const addSystemLog = (action, details) => {
    const newLog = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      action,
      details,
      admin: 'admin@crypto.com'
    };
    
    const updatedLogs = [newLog, ...systemLogs];
    setSystemLogs(updatedLogs);
    localStorage.setItem('cryptoSystemLogs', JSON.stringify(updatedLogs));
  };

  // Announcements
  const addAnnouncement = (title, content, priority = 'normal') => {
    const newAnnouncement = {
      id: Date.now(),
      title,
      content,
      priority,
      createdAt: new Date().toISOString(),
      active: true
    };
    
    const updatedAnnouncements = [newAnnouncement, ...announcements];
    setAnnouncements(updatedAnnouncements);
    localStorage.setItem('cryptoAnnouncements', JSON.stringify(updatedAnnouncements));
    setShowAnnouncementModal(false);
  };

  const toggleAnnouncement = (announcementId) => {
    const updatedAnnouncements = announcements.map(announcement =>
      announcement.id === announcementId 
        ? { ...announcement, active: !announcement.active }
        : announcement
    );
    setAnnouncements(updatedAnnouncements);
    localStorage.setItem('cryptoAnnouncements', JSON.stringify(updatedAnnouncements));
  };

  const deleteAnnouncement = (announcementId) => {
    const updatedAnnouncements = announcements.filter(announcement => announcement.id !== announcementId);
    setAnnouncements(updatedAnnouncements);
    localStorage.setItem('cryptoAnnouncements', JSON.stringify(updatedAnnouncements));
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || 
                         (filterStatus === 'premium' && user.isPremium) ||
                         (filterStatus === 'banned' && user.isBanned) ||
                         (filterStatus === 'mining' && user.isCurrentlyMining);
    return matchesSearch && matchesFilter;
  });

  const getStats = () => {
    const totalUsers = users.length;
    const premiumUsers = users.filter(u => u.isPremium).length;
    const bannedUsers = users.filter(u => u.isBanned).length;
    const activeMiners = users.filter(u => u.isCurrentlyMining).length;
    const totalBalance = users.reduce((sum, u) => sum + u.balance, 0);
    const pendingPayouts = payoutRequests.filter(r => r.status === 'pending').length;
    const totalMiningSessions = users.reduce((sum, u) => sum + u.totalMiningSessions, 0);
    const todayRegistrations = users.filter(u => {
      const today = new Date().toDateString();
      return new Date(u.joinDate).toDateString() === today;
    }).length;

    return { 
      totalUsers, 
      premiumUsers, 
      bannedUsers, 
      activeMiners, 
      totalBalance, 
      pendingPayouts,
      totalMiningSessions,
      todayRegistrations
    };
  };

  const stats = getStats();

  return (
    <div className="admin-panel">
      <div className="admin-container">
        {/* Header */}
        <div className="admin-header">
          <h1 className="gradient-text">Admin Panel</h1>
          <p>Complete control over your crypto mining application</p>
        </div>

        {/* Navigation Tabs */}
        <div className="admin-tabs">
          <button 
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <FontAwesomeIcon icon={faChartLine} />
            Dashboard
          </button>
          <button 
            className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <FontAwesomeIcon icon={faUsers} />
            Users ({stats.totalUsers})
          </button>
          <button 
            className={`tab-btn ${activeTab === 'payouts' ? 'active' : ''}`}
            onClick={() => setActiveTab('payouts')}
          >
            <FontAwesomeIcon icon={faWallet} />
            Payouts ({stats.pendingPayouts})
          </button>
          <button 
            className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <FontAwesomeIcon icon={faChartBar} />
            Analytics
          </button>
          <button 
            className={`tab-btn ${activeTab === 'announcements' ? 'active' : ''}`}
            onClick={() => setActiveTab('announcements')}
          >
            <FontAwesomeIcon icon={faBullhorn} />
            Announcements
          </button>
          <button 
            className={`tab-btn ${activeTab === 'logs' ? 'active' : ''}`}
            onClick={() => setActiveTab('logs')}
          >
            <FontAwesomeIcon icon={faHistory} />
            System Logs
          </button>
          <button 
            className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <FontAwesomeIcon icon={faCog} />
            Settings
          </button>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="admin-content">
            <div className="stats-grid">
              <div className="stat-card card">
                <div className="stat-icon">
                  <FontAwesomeIcon icon={faUsers} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.totalUsers}</div>
                  <div className="stat-label">Total Users</div>
                </div>
              </div>

              <div className="stat-card card">
                <div className="stat-icon">
                  <FontAwesomeIcon icon={faCrown} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.premiumUsers}</div>
                  <div className="stat-label">Premium Users</div>
                </div>
              </div>

              <div className="stat-card card">
                <div className="stat-icon">
                  <FontAwesomeIcon icon={faCoins} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.totalBalance.toFixed(6)}</div>
                  <div className="stat-label">Total Balance (BTC)</div>
                </div>
              </div>

              <div className="stat-card card">
                <div className="stat-icon">
                  <FontAwesomeIcon icon={faRocket} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.activeMiners}</div>
                  <div className="stat-label">Active Miners</div>
                </div>
              </div>

              <div className="stat-card card">
                <div className="stat-icon">
                  <FontAwesomeIcon icon={faWallet} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.pendingPayouts}</div>
                  <div className="stat-label">Pending Payouts</div>
                </div>
              </div>

              <div className="stat-card card">
                <div className="stat-icon">
                  <FontAwesomeIcon icon={faBan} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.bannedUsers}</div>
                  <div className="stat-label">Banned Users</div>
                </div>
              </div>

              <div className="stat-card card">
                <div className="stat-icon">
                  <FontAwesomeIcon icon={faClock} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.totalMiningSessions}</div>
                  <div className="stat-label">Total Mining Sessions</div>
                </div>
              </div>

              <div className="stat-card card">
                <div className="stat-icon">
                  <FontAwesomeIcon icon={faUserShield} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.todayRegistrations}</div>
                  <div className="stat-label">Today's Registrations</div>
                </div>
              </div>
            </div>

            <div className="quick-actions">
              <h3>Quick Actions</h3>
              <div className="action-buttons">
                <button className="btn btn-primary" onClick={() => setActiveTab('users')}>
                  <FontAwesomeIcon icon={faUsers} />
                  Manage Users
                </button>
                <button className="btn btn-warning" onClick={() => setActiveTab('payouts')}>
                  <FontAwesomeIcon icon={faWallet} />
                  Review Payouts
                </button>
                <button className="btn btn-secondary" onClick={() => setActiveTab('settings')}>
                  <FontAwesomeIcon icon={faCog} />
                  System Settings
                </button>
                <button className="btn btn-success" onClick={() => setShowAnnouncementModal(true)}>
                  <FontAwesomeIcon icon={faBullhorn} />
                  New Announcement
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="admin-content">
            <div className="users-header">
              <div className="search-filters">
                <div className="search-box">
                  <FontAwesomeIcon icon={faSearch} />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <select 
                  value={filterStatus} 
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">All Users</option>
                  <option value="premium">Premium Only</option>
                  <option value="banned">Banned Users</option>
                  <option value="mining">Currently Mining</option>
                </select>
              </div>
              
              <div className="bulk-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={selectAllUsers}
                >
                  Select All
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={clearSelection}
                >
                  Clear Selection
                </button>
                {selectedUsers.length > 0 && (
                  <button 
                    className="btn btn-warning"
                    onClick={() => setShowBulkModal(true)}
                  >
                    Bulk Actions ({selectedUsers.length})
                  </button>
                )}
              </div>
            </div>

            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>
                      <input 
                        type="checkbox"
                        checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                        onChange={(e) => e.target.checked ? selectAllUsers() : clearSelection()}
                      />
                    </th>
                    <th>User</th>
                    <th>Email</th>
                    <th>Balance</th>
                    <th>Status</th>
                    <th>Mining Sessions</th>
                    <th>Join Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user.id}>
                      <td>
                        <input 
                          type="checkbox"
                          checked={selectedUsers.includes(user.id)}
                          onChange={() => toggleUserSelection(user.id)}
                        />
                      </td>
                      <td>
                        <div className="user-info">
                          <img src={user.avatar} alt={user.username} className="user-avatar" />
                          <div>
                            <div className="username">{user.username}</div>
                            <div className="user-id">ID: {user.id}</div>
                          </div>
                        </div>
                      </td>
                      <td>{user.email}</td>
                      <td>{user.balance.toFixed(6)} BTC</td>
                      <td>
                        <div className="status-badges">
                          {user.isPremium && <span className="badge premium">Premium</span>}
                          {user.isBanned && <span className="badge banned">Banned</span>}
                          {user.isCurrentlyMining && <span className="badge mining">Mining</span>}
                        </div>
                      </td>
                      <td>{user.totalMiningSessions}</td>
                      <td>{new Date(user.joinDate).toLocaleDateString()}</td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="btn btn-sm btn-secondary"
                            onClick={() => {
                              setSelectedUser(user);
                              setShowUserModal(true);
                            }}
                          >
                            <FontAwesomeIcon icon={faEdit} />
                          </button>
                          {user.isBanned ? (
                            <button 
                              className="btn btn-sm btn-success"
                              onClick={() => unbanUser(user.id)}
                            >
                              <FontAwesomeIcon icon={faCheck} />
                            </button>
                          ) : (
                            <button 
                              className="btn btn-sm btn-warning"
                              onClick={() => banUser(user.id)}
                            >
                              <FontAwesomeIcon icon={faBan} />
                            </button>
                          )}
                          <button 
                            className="btn btn-sm btn-danger"
                            onClick={() => deleteUser(user.id)}
                          >
                            <FontAwesomeIcon icon={faTrash} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Payouts Tab */}
        {activeTab === 'payouts' && (
          <div className="admin-content">
            <div className="payouts-header">
              <h3>Payout Requests</h3>
            </div>

            <div className="payouts-table">
              <table>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Amount</th>
                    <th>Wallet Address</th>
                    <th>Request Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {payoutRequests.map(request => (
                    <tr key={request.id}>
                      <td>
                        <div className="user-info">
                          <img src={request.userAvatar} alt={request.username} className="user-avatar" />
                          <div>
                            <div className="username">{request.username}</div>
                            <div className="user-id">ID: {request.userId}</div>
                          </div>
                        </div>
                      </td>
                      <td>{request.amount.toFixed(6)} BTC</td>
                      <td className="wallet-address">{request.walletAddress}</td>
                      <td>{new Date(request.requestDate).toLocaleDateString()}</td>
                      <td>
                        <span className={`badge ${request.status}`}>
                          {request.status}
                        </span>
                      </td>
                      <td>
                        {request.status === 'pending' && (
                          <div className="action-buttons">
                            <button 
                              className="btn btn-sm btn-success"
                              onClick={() => approvePayout(request.id)}
                            >
                              <FontAwesomeIcon icon={faCheck} />
                              Approve
                            </button>
                            <button 
                              className="btn btn-sm btn-danger"
                              onClick={() => rejectPayout(request.id)}
                            >
                              <FontAwesomeIcon icon={faTimes} />
                              Reject
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="admin-content">
            <div className="analytics-grid">
              <div className="analytics-card card">
                <h3>User Growth</h3>
                <div className="analytics-chart">
                  <div className="chart-placeholder">
                    <FontAwesomeIcon icon={faChartBar} />
                    <p>User registration trend over time</p>
                  </div>
                </div>
              </div>

              <div className="analytics-card card">
                <h3>Mining Activity</h3>
                <div className="analytics-chart">
                  <div className="chart-placeholder">
                    <FontAwesomeIcon icon={faRocket} />
                    <p>Active mining sessions over time</p>
                  </div>
                </div>
              </div>

              <div className="analytics-card card">
                <h3>Revenue Analytics</h3>
                <div className="analytics-chart">
                  <div className="chart-placeholder">
                    <FontAwesomeIcon icon={faMoneyBillWave} />
                    <p>Premium subscriptions and revenue</p>
                  </div>
                </div>
              </div>

              <div className="analytics-card card">
                <h3>System Performance</h3>
                <div className="analytics-chart">
                  <div className="chart-placeholder">
                    <FontAwesomeIcon icon={faTachometerAlt} />
                    <p>System load and performance metrics</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Announcements Tab */}
        {activeTab === 'announcements' && (
          <div className="admin-content">
            <div className="announcements-header">
              <h3>System Announcements</h3>
              <button 
                className="btn btn-primary"
                onClick={() => setShowAnnouncementModal(true)}
              >
                <FontAwesomeIcon icon={faPlus} />
                New Announcement
              </button>
            </div>

            <div className="announcements-list">
              {announcements.map(announcement => (
                <div key={announcement.id} className={`announcement-card card ${announcement.active ? 'active' : 'inactive'}`}>
                  <div className="announcement-header">
                    <h4>{announcement.title}</h4>
                    <div className="announcement-actions">
                      <button 
                        className="btn btn-sm btn-secondary"
                        onClick={() => toggleAnnouncement(announcement.id)}
                      >
                        {announcement.active ? 'Deactivate' : 'Activate'}
                      </button>
                      <button 
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteAnnouncement(announcement.id)}
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </div>
                  </div>
                  <p>{announcement.content}</p>
                  <div className="announcement-meta">
                    <span className={`priority-badge ${announcement.priority}`}>
                      {announcement.priority}
                    </span>
                    <span className="announcement-date">
                      {new Date(announcement.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* System Logs Tab */}
        {activeTab === 'logs' && (
          <div className="admin-content">
            <div className="logs-header">
              <h3>System Activity Logs</h3>
            </div>

            <div className="logs-table">
              <table>
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Action</th>
                    <th>Details</th>
                    <th>Admin</th>
                  </tr>
                </thead>
                <tbody>
                  {systemLogs.map(log => (
                    <tr key={log.id}>
                      <td>{new Date(log.timestamp).toLocaleString()}</td>
                      <td>{log.action}</td>
                      <td>{log.details}</td>
                      <td>{log.admin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="admin-content">
            <div className="settings-grid">
              <div className="settings-card card">
                <h3>Mining Settings</h3>
                <div className="setting-group">
                  <label>Mining Rate (BTC/min)</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={systemSettings.miningRate}
                    onChange={(e) => setSystemSettings(prev => ({...prev, miningRate: parseFloat(e.target.value)}))}
                  />
                </div>
                <div className="setting-group">
                  <label>Hash Rate (MH/s)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={systemSettings.hashRate}
                    onChange={(e) => setSystemSettings(prev => ({...prev, hashRate: parseFloat(e.target.value)}))}
                  />
                </div>
                <div className="setting-group">
                  <label>Session Duration (seconds)</label>
                  <input
                    type="number"
                    value={systemSettings.sessionDuration}
                    onChange={(e) => setSystemSettings(prev => ({...prev, sessionDuration: parseInt(e.target.value)}))}
                  />
                </div>
              </div>

              <div className="settings-card card">
                <h3>Premium Settings</h3>
                <div className="setting-group">
                  <label>Premium Multiplier</label>
                  <input
                    type="number"
                    step="0.1"
                    value={systemSettings.premiumMultiplier}
                    onChange={(e) => setSystemSettings(prev => ({...prev, premiumMultiplier: parseFloat(e.target.value)}))}
                  />
                </div>
                <div className="setting-group">
                  <label>Premium Bonus (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={systemSettings.premiumBonus * 100}
                    onChange={(e) => setSystemSettings(prev => ({...prev, premiumBonus: parseFloat(e.target.value) / 100}))}
                  />
                </div>
              </div>

              <div className="settings-card card">
                <h3>Payout Settings</h3>
                <div className="setting-group">
                  <label>Minimum Payout (BTC)</label>
                  <input
                    type="number"
                    step="0.001"
                    value={systemSettings.minPayout}
                    onChange={(e) => setSystemSettings(prev => ({...prev, minPayout: parseFloat(e.target.value)}))}
                  />
                </div>
                <div className="setting-group">
                  <label>Maximum Payout (BTC)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={systemSettings.maxPayout}
                    onChange={(e) => setSystemSettings(prev => ({...prev, maxPayout: parseFloat(e.target.value)}))}
                  />
                </div>
                <div className="setting-group">
                  <label>Ad Reward (BTC)</label>
                  <input
                    type="number"
                    step="0.001"
                    value={systemSettings.adReward}
                    onChange={(e) => setSystemSettings(prev => ({...prev, adReward: parseFloat(e.target.value)}))}
                  />
                </div>
              </div>

              <div className="settings-card card">
                <h3>System Settings</h3>
                <div className="setting-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={systemSettings.maintenanceMode}
                      onChange={(e) => setSystemSettings(prev => ({...prev, maintenanceMode: e.target.checked}))}
                    />
                    Maintenance Mode
                  </label>
                </div>
                <div className="setting-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={systemSettings.registrationEnabled}
                      onChange={(e) => setSystemSettings(prev => ({...prev, registrationEnabled: e.target.checked}))}
                    />
                    Enable Registration
                  </label>
                </div>
                <button className="btn btn-primary" onClick={saveSystemSettings}>
                  <FontAwesomeIcon icon={faSave} />
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* User Edit Modal */}
      {showUserModal && selectedUser && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Edit User: {selectedUser.username}</h3>
              <button className="close-btn" onClick={() => setShowUserModal(false)}>
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  value={selectedUser.username}
                  onChange={(e) => setSelectedUser(prev => ({...prev, username: e.target.value}))}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={selectedUser.email}
                  onChange={(e) => setSelectedUser(prev => ({...prev, email: e.target.value}))}
                />
              </div>
              <div className="form-group">
                <label>Balance (BTC)</label>
                <input
                  type="number"
                  step="0.000001"
                  value={selectedUser.balance}
                  onChange={(e) => setSelectedUser(prev => ({...prev, balance: parseFloat(e.target.value)}))}
                />
              </div>
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={selectedUser.isPremium}
                    onChange={(e) => setSelectedUser(prev => ({...prev, isPremium: e.target.checked}))}
                  />
                  Premium User
                </label>
              </div>
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={selectedUser.isBanned}
                    onChange={(e) => setSelectedUser(prev => ({...prev, isBanned: e.target.checked}))}
                  />
                  Banned User
                </label>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowUserModal(false)}>
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                onClick={() => updateUser(selectedUser.id, selectedUser)}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Actions Modal */}
      {showBulkModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Bulk Actions ({selectedUsers.length} users)</h3>
              <button className="close-btn" onClick={() => setShowBulkModal(false)}>
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Select Action:</label>
                <select 
                  value={bulkAction} 
                  onChange={(e) => setBulkAction(e.target.value)}
                  className="form-input"
                >
                  <option value="">Choose an action...</option>
                  <option value="ban">Ban Users</option>
                  <option value="unban">Unban Users</option>
                  <option value="premium">Make Premium</option>
                  <option value="remove_premium">Remove Premium</option>
                  <option value="delete">Delete Users</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowBulkModal(false)}>
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                onClick={handleBulkAction}
                disabled={!bulkAction}
              >
                Execute Action
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Announcement Modal */}
      {showAnnouncementModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>New Announcement</h3>
              <button className="close-btn" onClick={() => setShowAnnouncementModal(false)}>
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  id="announcementTitle"
                  placeholder="Enter announcement title"
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Content</label>
                <textarea
                  id="announcementContent"
                  placeholder="Enter announcement content"
                  className="form-input"
                  rows="4"
                />
              </div>
              <div className="form-group">
                <label>Priority</label>
                <select id="announcementPriority" className="form-input">
                  <option value="normal">Normal</option>
                  <option value="important">Important</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowAnnouncementModal(false)}>
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                onClick={() => {
                  const title = document.getElementById('announcementTitle').value;
                  const content = document.getElementById('announcementContent').value;
                  const priority = document.getElementById('announcementPriority').value;
                  if (title && content) {
                    addAnnouncement(title, content, priority);
                  }
                }}
              >
                Create Announcement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel; 