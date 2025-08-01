import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHistory, 
  faClock, 
  faCoins, 
  faCheck, 
  faTimes,
  faCalendar,
  faChartLine
} from '@fortawesome/free-solid-svg-icons';
import './MiningHistory.css';

const MiningHistory = () => {
  const { user, getMiningHistory } = useAuth();
  const [miningHistory, setMiningHistory] = useState([]);
  const [totalEarned, setTotalEarned] = useState(0);
  const [totalSessions, setTotalSessions] = useState(0);
  const [averageSessionTime, setAverageSessionTime] = useState(0);

  useEffect(() => {
    if (user) {
      loadMiningHistory();
    }
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps

  // Listen for mining history updates
  useEffect(() => {
    const handleHistoryUpdate = (event) => {
      if (event.detail.userId === user?.id) {
        setMiningHistory(event.detail.totalHistory);
        updateStatistics(event.detail.totalHistory);
      }
    };

    window.addEventListener('miningHistoryUpdated', handleHistoryUpdate);
    
    return () => {
      window.removeEventListener('miningHistoryUpdated', handleHistoryUpdate);
    };
  }, [user]);

  const loadMiningHistory = async () => {
    try {
      const history = await getMiningHistory();
      setMiningHistory(history);
      updateStatistics(history);
    } catch (error) {
      console.error('Error loading mining history:', error);
      setMiningHistory([]);
      updateStatistics([]);
    }
  };
    
  const updateStatistics = (history) => {
    try {
      const total = history.reduce((sum, session) => sum + (session.earnings || 0), 0);
      const avgTime = history.length > 0 
        ? history.reduce((sum, session) => sum + (session.duration || 0), 0) / history.length 
        : 0;
      
      setTotalEarned(total);
      setTotalSessions(history.length);
      setAverageSessionTime(avgTime);
    } catch (error) {
      console.error('Error updating statistics:', error);
      setTotalEarned(0);
      setTotalSessions(0);
      setAverageSessionTime(0);
    }
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return faCheck;
      case 'in_progress': return faClock;
      case 'failed': return faTimes;
      default: return faClock;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'var(--success)';
      case 'in_progress': return 'var(--warning)';
      case 'failed': return 'var(--danger)';
      default: return 'var(--text-secondary)';
    }
  };



  return (
    <div className="mining-history">
      <div className="container">
        {/* Header */}
        <div className="history-header">
          <h1 className="gradient-text">Mining History</h1>
          <p>Track your mining sessions and earnings over time</p>
          

        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faCoins} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{totalEarned.toFixed(6)}</div>
              <div className="stat-label">Total Earned (BTC)</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faHistory} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{totalSessions}</div>
              <div className="stat-label">Total Sessions</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faClock} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{formatDuration(averageSessionTime)}</div>
              <div className="stat-label">Avg Session Time</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faChartLine} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{(totalEarned * 45000).toFixed(2)}</div>
              <div className="stat-label">USD Value</div>
            </div>
          </div>
        </div>

        {/* History List */}
        <div className="history-section">
          <div className="history-card card">
            <div className="history-list-header">
              <h3>
                <FontAwesomeIcon icon={faHistory} />
                Recent Sessions
              </h3>
            </div>
            
            {miningHistory.length > 0 ? (
              <div className="history-list">
                {miningHistory.map((session) => (
                  <div key={session.id} className="history-item">
                    <div className="session-icon">
                      <FontAwesomeIcon 
                        icon={getStatusIcon(session.status)}
                        style={{ color: getStatusColor(session.status) }}
                      />
                    </div>
                    
                    <div className="session-details">
                      <div className="session-info">
                        <h4>Mining Session #{session.id}</h4>
                        <p className="session-date">
                          <FontAwesomeIcon icon={faCalendar} />
                          {formatDate(session.date)}
                        </p>
                        <p className="session-duration">
                          <FontAwesomeIcon icon={faClock} />
                          Duration: {formatDuration(session.duration)}
                        </p>
                      </div>
                      
                      <div className="session-earnings">
                        <div className="earnings-amount">
                          +{session.earnings.toFixed(6)} BTC
                        </div>
                        <div className="earnings-usd">
                          ≈ ${(session.earnings * 45000).toFixed(2)} USD
                        </div>
                        <div className="session-status" style={{ color: getStatusColor(session.status) }}>
                          {session.status.replace('_', ' ').toUpperCase()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-history">
                <div className="empty-icon">
                  <FontAwesomeIcon icon={faHistory} />
                </div>
                <h3>No Mining History Yet</h3>
                <p>Start your first mining session to see your history here!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiningHistory; 