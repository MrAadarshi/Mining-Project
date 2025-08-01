import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPlay, 
  faPause, 
  faCoins, 
  faClock, 
  faChartLine,
  faCrown,
  faTimes,
  faGift,
  faRocket
} from '@fortawesome/free-solid-svg-icons';
import AdModal from '../Ads/AdModal';
import adService from '../../services/AdService';
import './MiningDashboard.css';

const MiningDashboard = () => {
  const { 
    user, 
    balance, 
    isMining, 
    miningSession,
    startMining, 
    stopMining, 
    updateBalance, 
    upgradeToPremium,
    getMiningProgress,
    getRemainingTime
  } = useAuth();
  
  const [showAdModal, setShowAdModal] = useState(false);
  const [currentAd, setCurrentAd] = useState(null);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);
  const [miningProgress, setMiningProgress] = useState(0);
  const [adCooldown, setAdCooldown] = useState(0);

  // Optimized timer update function
  const updateTimerAndProgress = useCallback(() => {
    if (isMining) {
      setRemainingTime(getRemainingTime());
      setMiningProgress(getMiningProgress());
    } else {
      setRemainingTime(0);
      setMiningProgress(0);
    }
  }, [isMining, getRemainingTime, getMiningProgress]);

  // Update remaining time and progress every 100ms for smoother updates
  useEffect(() => {
    let interval;
    if (isMining) {
      // Initial update
      updateTimerAndProgress();
      
      // Set up fast interval for smooth updates
      interval = setInterval(() => {
        updateTimerAndProgress();
      }, 100); // Update every 100ms instead of 1000ms
    } else {
      setRemainingTime(0);
      setMiningProgress(0);
    }
    return () => clearInterval(interval);
  }, [isMining, updateTimerAndProgress]);

  // Check ad cooldown
  useEffect(() => {
    const checkCooldown = () => {
      if (user) {
        const timeUntilNext = adService.getTimeUntilNextAd(user.id);
        setAdCooldown(timeUntilNext);
      }
    };

    checkCooldown();
    const interval = setInterval(checkCooldown, 1000);
    return () => clearInterval(interval);
  }, [user]);

  const handleStartMining = () => {
    if (!user) return;

    // Check if user can view ad
    if (adService.canUserViewAd(user.id)) {
      const ad = adService.getRandomAd();
      setCurrentAd(ad);
      setShowAdModal(true);
    } else {
      // If on cooldown, start mining directly
      startMining();
    }
  };

  const handleStopMining = () => {
    stopMining();
  };

  const handleAdComplete = () => {
    if (currentAd && user) {
      // Record ad view and get reward
      const result = adService.recordAdView(currentAd.id, user.id);
      if (result) {
        // Add reward to user balance
        updateBalance(result.userReward);
        
        // Start mining after ad completion
        startMining();
      }
    }
    
    setShowAdModal(false);
    setCurrentAd(null);
  };

  const handleCloseAd = () => {
    setShowAdModal(false);
    setCurrentAd(null);
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatMiningTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const premiumFeatures = [
    { icon: faRocket, title: '2x Mining Speed', description: 'Mine twice as fast' },
    { icon: faGift, title: 'Bonus Rewards', description: 'Get 50% more rewards' },
    { icon: faCrown, title: 'Priority Support', description: '24/7 customer support' },
    { icon: faChartLine, title: 'Advanced Stats', description: 'Detailed analytics' }
  ];

  return (
    <div className="mining-dashboard">
      <div className="container">
        {/* Header */}
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="gradient-text">Mining Dashboard</h1>
            <div className="mining-status">
              <div className={`status-indicator ${isMining ? 'active' : ''}`}>
                <div className="status-dot"></div>
                <span>{isMining ? 'Mining Active' : 'Mining Stopped'}</span>
              </div>
              {isMining && (
                <div className="mining-timer">
                  <FontAwesomeIcon icon={faClock} />
                  <span>Session ends in: {formatTime(remainingTime)}</span>
                </div>
              )}
            </div>
          </div>
          {!user?.isPremium && (
            <button 
              className="btn btn-warning upgrade-btn"
              onClick={() => setShowPremiumModal(true)}
            >
              <FontAwesomeIcon icon={faCrown} />
              Upgrade to Premium
            </button>
          )}
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faCoins} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{miningSession.currentRate.toFixed(4)}</div>
              <div className="stat-label">BTC/min</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faChartLine} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{miningSession.totalEarned.toFixed(6)}</div>
              <div className="stat-label">Session Earned</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faClock} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{formatMiningTime(miningSession.miningTime)}</div>
              <div className="stat-label">Mining Time</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faRocket} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{miningSession.hashRate}</div>
              <div className="stat-label">Hash Rate (MH/s)</div>
            </div>
          </div>
        </div>

        {/* Mining Interface */}
        <div className="mining-interface">
          <div className="mining-card card">
            <div className="mining-header">
              <h2>Mining Control</h2>
              <p>Click the button below to start or stop mining. Sessions last exactly 1 hour.</p>
            </div>
            
            <div className="mining-controls">
              <div className="mining-button-container">
                <button
                  className={`mining-button ${isMining ? 'active' : ''}`}
                  onClick={isMining ? handleStopMining : handleStartMining}
                  disabled={isMining && remainingTime === 0}
                >
                  <div className="mining-icon">
                    <FontAwesomeIcon icon={isMining ? faPause : faPlay} />
                  </div>
                  <span>{isMining ? 'Stop Mining' : 'Start Mining'}</span>
                </button>
                
                {/* Ad Cooldown Info */}
                {!isMining && adCooldown > 0 && (
                  <div className="ad-cooldown-info">
                    <div className="cooldown-text">
                      Next ad available in: {formatTime(adCooldown)}
                    </div>
                    <div className="cooldown-progress">
                      <div 
                        className="cooldown-fill"
                        style={{ 
                          width: `${((300 - adCooldown) / 300) * 100}%` 
                        }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
              
              {isMining && (
                <div className="mining-progress">
                  <div className="progress-info">
                    <span>Progress: {miningProgress.toFixed(1)}%</span>
                    <span>Time Remaining: {formatTime(remainingTime)}</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${miningProgress}%` }}
                    ></div>
                  </div>
                  <div className="progress-text">
                    {remainingTime > 0 ? 'Mining in progress...' : 'Mining session completed!'}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Premium Features */}
        {!user?.isPremium && (
          <div className="premium-section">
            <div className="premium-card card">
              <div className="premium-header">
                <div className="premium-icon">
                  <FontAwesomeIcon icon={faCrown} />
                </div>
                <h2>Upgrade to Premium</h2>
                <p>Unlock exclusive features and boost your earnings</p>
              </div>
              
              <div className="premium-features">
                {premiumFeatures.map((feature, index) => (
                  <div key={index} className="premium-feature">
                    <div className="feature-icon">
                      <FontAwesomeIcon icon={feature.icon} />
                    </div>
                    <div className="feature-content">
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="premium-pricing">
                <div className="price">$9.99/month</div>
                <button 
                  className="btn btn-primary btn-lg"
                  onClick={() => setShowPremiumModal(true)}
                >
                  <FontAwesomeIcon icon={faCrown} />
                  Upgrade Now
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Ad Modal */}
      <AdModal
        isOpen={showAdModal}
        onClose={() => setShowAdModal(false)}
        onAdComplete={handleAdComplete}
        adData={currentAd}
      />

      {/* Premium Modal */}
      {showPremiumModal && (
        <div className="premium-modal">
          <div className="premium-modal-content glass">
            <div className="premium-modal-header">
              <h2>Upgrade to Premium</h2>
              <button 
                className="close-btn"
                onClick={() => setShowPremiumModal(false)}
              >
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
            <div className="premium-modal-body">
              <div className="premium-benefits">
                <h3>Premium Benefits:</h3>
                <ul>
                  <li>2x faster mining speed</li>
                  <li>50% more rewards</li>
                  <li>Priority customer support</li>
                  <li>Advanced analytics dashboard</li>
                  <li>No ads</li>
                  <li>Exclusive games</li>
                </ul>
              </div>
              <div className="premium-pricing-modal">
                <div className="price-display">
                  <span className="price-amount">$9.99</span>
                  <span className="price-period">/month</span>
                </div>
                <button 
                  className="btn btn-primary btn-lg"
                  onClick={() => {
                    upgradeToPremium();
                    setShowPremiumModal(false);
                  }}
                >
                  <FontAwesomeIcon icon={faCrown} />
                  Upgrade Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MiningDashboard; 