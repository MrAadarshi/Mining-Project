import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPlay, 
  faPause, 
  faStop, 
  faCoins, 
  faClock, 
  faTachometerAlt,
  faHistory,
  faCrown,
  faRocket,
  faFire,
  faBolt,
  faGem,
  faStar,
  faCog,
  faChartLine,
  faUsers,
  faTrophy,
  faGift,
  faShieldAlt,
  faLightbulb,
  faMountain,
  faHammer,
  faPickaxe,
  faDiamond,
  faNetworkWired,
  faServer,
  faMicrochip,
  faCubes,
  faLayerGroup
} from '@fortawesome/free-solid-svg-icons';
import { faBitcoin } from '@fortawesome/free-brands-svg-icons';
import AdModal from '../Ads/AdModal';
import adService from '../../services/AdService';
import './MiningDashboard.css';

const MiningDashboard = () => {
  const { 
    user, 
    balance, 
    isMining, 
    startMining, 
    stopMining, 
    miningSession,
    getMiningProgress,
    getRemainingTime,
    getMiningHistory
  } = useAuth();
  const [showAdModal, setShowAdModal] = useState(false);
  const [currentAd, setCurrentAd] = useState(null);
  const [adCooldown, setAdCooldown] = useState(0);
  const [miningAnimation, setMiningAnimation] = useState(false);
  const [hashRateAnimation, setHashRateAnimation] = useState(0);
  const [particleCount, setParticleCount] = useState(0);
  const [showRewardPopup, setShowRewardPopup] = useState(false);
  const [rewardAmount, setRewardAmount] = useState(0);
  const [miningProgress, setMiningProgress] = useState(0);
  const [showStats, setShowStats] = useState(false);

  // Create miningStats object from available data
  const [miningStats, setMiningStats] = useState({
    sessionTime: 0,
    hashRate: 0.5,
    totalEarned: 0,
    totalSessions: 0,
    totalTime: 0,
    avgHashRate: 0.5,
    blocksFound: 0
  });

  // Update miningStats when data changes
  useEffect(() => {
    const updateStats = async () => {
      try {
        const history = await getMiningHistory();
        const stats = {
          sessionTime: getRemainingTime() || 0,
          hashRate: miningSession?.hashRate || 0.5,
          totalEarned: miningSession?.totalEarned || 0,
          totalSessions: history.length || 0,
          totalTime: history.reduce((total, session) => total + (session.duration || 0), 0) || 0,
          avgHashRate: history.length > 0 
            ? history.reduce((total, session) => total + (session.hashRate || 0.5), 0) / history.length 
            : 0.5,
          blocksFound: Math.floor((history.length || 0) * 0.3) // Simulated blocks found
        };
        setMiningStats(stats);
      } catch (error) {
        console.error('Error updating mining stats:', error);
        // Set default stats on error
        setMiningStats({
          sessionTime: getRemainingTime() || 0,
          hashRate: miningSession?.hashRate || 0.5,
          totalEarned: miningSession?.totalEarned || 0,
          totalSessions: 0,
          totalTime: 0,
          avgHashRate: 0.5,
          blocksFound: 0
        });
      }
    };

    updateStats();
  }, [miningSession, getRemainingTime, getMiningHistory]);

  useEffect(() => {
    if (isMining) {
      setMiningAnimation(true);
      startMiningAnimations();
    } else {
      setMiningAnimation(false);
      stopMiningAnimations();
    }
  }, [isMining]);

  useEffect(() => {
    checkAdCooldown();
    const interval = setInterval(checkAdCooldown, 1000);
    return () => clearInterval(interval);
  }, []);

  const startMiningAnimations = () => {
    // Start hash rate animation
    const hashInterval = setInterval(() => {
      setHashRateAnimation(prev => (prev + 1) % 100);
    }, 100);

    // Start particle animation
    const particleInterval = setInterval(() => {
      setParticleCount(prev => (prev + 1) % 50);
    }, 200);

    // Start progress animation
    const progressInterval = setInterval(() => {
      const actualProgress = getMiningProgress();
      setMiningProgress(actualProgress);
    }, 100);

    return () => {
      clearInterval(hashInterval);
      clearInterval(particleInterval);
      clearInterval(progressInterval);
    };
  };

  const stopMiningAnimations = () => {
    setHashRateAnimation(0);
    setParticleCount(0);
    setMiningProgress(0);
  };

  const checkAdCooldown = () => {
    const timeUntilNextAd = adService.getTimeUntilNextAd();
    setAdCooldown(Math.max(0, timeUntilNextAd));
  };

  const handleStartMining = () => {
    console.log('Start Mining button clicked');
    console.log('User:', user);
    console.log('Is Mining:', isMining);
    
    if (!user) {
      alert('Please log in to start mining');
      return;
    }
    
    // Temporarily bypass ad system for testing
    console.log('Starting mining directly (bypassing ads)');
    startMiningDirectly();
    
    // Original ad logic (commented out for testing)
    /*
    if (adService.canUserViewAd()) {
      console.log('Showing ad before mining');
      const ad = adService.getRandomAd();
      setCurrentAd(ad);
      setShowAdModal(true);
    } else {
      console.log('Starting mining directly');
      startMiningDirectly();
    }
    */
  };

  const startMiningDirectly = () => {
    try {
      console.log('Calling startMining function');
      console.log('Current user state:', user);
      console.log('Current isMining state:', isMining);
      
      startMining();
      
      console.log('Mining started successfully');
      console.log('New isMining state should be true');
      
      showMiningStartedMessage();
    } catch (error) {
      console.error('Error starting mining:', error);
      alert('Failed to start mining. Please try again.');
    }
  };

  const handleAdComplete = () => {
    if (currentAd) {
      const { userReward } = adService.recordAdView(currentAd.id);
      setRewardAmount(userReward);
      setShowRewardPopup(true);
      setTimeout(() => setShowRewardPopup(false), 3000);
    }
    setShowAdModal(false);
    setCurrentAd(null);
    startMiningDirectly();
  };

  const handleStopMining = () => {
    stopMining();
    showMiningStoppedMessage();
  };

  const showMiningStartedMessage = () => {
    // You can add a toast notification here
    console.log('Mining started!');
  };

  const showMiningStoppedMessage = () => {
    // You can add a toast notification here
    console.log('Mining stopped!');
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatBalance = (balance) => {
    return balance.toFixed(4);
  };

  const getHashRateColor = () => {
    const rate = miningStats.hashRate;
    if (rate >= 2.0) return '#00ff88';
    if (rate >= 1.5) return '#ffff00';
    if (rate >= 1.0) return '#ff8800';
    return '#ff4444';
  };

  const getMiningEfficiency = () => {
    const rate = miningStats.hashRate;
    if (rate >= 2.0) return 100;
    if (rate >= 1.5) return 75;
    if (rate >= 1.0) return 50;
    return 25;
  };

  return (
    <div className="mining-dashboard">
      {/* Background Mining Animation */}
      <div className={`mining-background ${miningAnimation ? 'active' : ''}`}>
        <div className="mining-particles">
          {Array.from({ length: 20 }).map((_, i) => (
            <div 
              key={i} 
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            >
              <FontAwesomeIcon icon={faBitcoin} />
            </div>
          ))}
        </div>
        <div className="mining-grid">
          {Array.from({ length: 50 }).map((_, i) => (
            <div 
              key={i} 
              className="grid-cell"
              style={{
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="container">
        {/* Header */}
        <div className="mining-header">
          <div className="header-content">
            <h1>
              <FontAwesomeIcon icon={faMountain} className="header-icon" />
              Crypto Mining Dashboard
            </h1>
            <p>Start mining Bitcoin and earn rewards in real-time!</p>
          </div>
          <div className="header-graphics">
            <div className="floating-icons">
              <FontAwesomeIcon icon={faBitcoin} className="floating-icon bitcoin" />
              <FontAwesomeIcon icon={faGem} className="floating-icon gem" />
              <FontAwesomeIcon icon={faDiamond} className="floating-icon diamond" />
              <FontAwesomeIcon icon={faCoins} className="floating-icon coins" />
            </div>
          </div>
        </div>

        {/* Mining Stats Grid */}
        <div className="mining-stats-grid">
          <div className="stat-card balance-card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faCoins} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{formatBalance(balance)}</div>
              <div className="stat-label">Total Balance (BTC)</div>
            </div>
            <div className="stat-glow"></div>
          </div>

          <div className="stat-card session-card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faClock} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{formatTime(miningStats.sessionTime)}</div>
              <div className="stat-label">Session Time</div>
            </div>
            <div className="stat-glow"></div>
          </div>

          <div className="stat-card hash-rate-card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faTachometerAlt} />
            </div>
            <div className="stat-content">
              <div className="stat-value" style={{ color: getHashRateColor() }}>
                {miningStats.hashRate.toFixed(1)} TH/s
              </div>
              <div className="stat-label">Hash Rate</div>
            </div>
            <div className="hash-rate-bar">
              <div 
                className="hash-rate-fill" 
                style={{ 
                  width: `${getMiningEfficiency()}%`,
                  backgroundColor: getHashRateColor()
                }}
              />
            </div>
          </div>

          <div className="stat-card earnings-card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faChartLine} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{formatBalance(miningStats.totalEarned)}</div>
              <div className="stat-label">Total Earned</div>
            </div>
            <div className="stat-glow"></div>
          </div>
        </div>

        {/* Main Mining Interface */}
        <div className="mining-interface">
          <div className="mining-visualization">
            <div className={`mining-core ${miningAnimation ? 'active' : ''}`}>
              <div className="core-inner">
                <FontAwesomeIcon icon={faServer} className="core-icon" />
                <div className="core-pulse"></div>
              </div>
              <div className="mining-rings">
                <div className="ring ring-1"></div>
                <div className="ring ring-2"></div>
                <div className="ring ring-3"></div>
              </div>
              <div className="mining-particles-core">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div 
                    key={i} 
                    className="core-particle"
                    style={{
                      transform: `rotate(${i * 45}deg) translateY(-60px)`
                    }}
                  >
                    <FontAwesomeIcon icon={faBitcoin} />
                  </div>
                ))}
              </div>
            </div>

            <div className="mining-progress">
              <div className="progress-circle">
                <svg className="progress-ring" width="200" height="200">
                  <circle
                    className="progress-ring-bg"
                    stroke="rgba(255, 255, 255, 0.1)"
                    strokeWidth="8"
                    fill="transparent"
                    r="90"
                    cx="100"
                    cy="100"
                  />
                  <circle
                    className="progress-ring-fill"
                    stroke="var(--accent-color)"
                    strokeWidth="8"
                    fill="transparent"
                    r="90"
                    cx="100"
                    cy="100"
                    strokeDasharray={`${2 * Math.PI * 90}`}
                    strokeDashoffset={`${2 * Math.PI * 90 * (1 - miningProgress / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="progress-content">
                  <div className="progress-text">{Math.round(miningProgress)}%</div>
                  <div className="progress-label">Mining Progress</div>
                </div>
              </div>
            </div>

            <div className="mining-info">
              <div className="info-item">
                <FontAwesomeIcon icon={faNetworkWired} />
                <span>Network Connected</span>
              </div>
              <div className="info-item">
                <FontAwesomeIcon icon={faMicrochip} />
                <span>Hash Rate: {miningStats.hashRate.toFixed(1)} TH/s</span>
              </div>
              <div className="info-item">
                <FontAwesomeIcon icon={faCubes} />
                <span>Blocks Found: {miningStats.blocksFound}</span>
              </div>
            </div>
          </div>

          <div className="mining-controls">
            <div className="control-buttons">
              {!isMining ? (
                <button 
                  className="mining-btn start-btn"
                  onClick={handleStartMining}
                  disabled={adCooldown > 0}
                  style={{ cursor: 'pointer', zIndex: 1000 }}
                >
                  <div className="btn-content">
                    <FontAwesomeIcon icon={faPlay} className="btn-icon" />
                    <span className="btn-text">Start Mining</span>
                  </div>
                  <div className="btn-glow"></div>
                </button>
              ) : (
                <button 
                  className="mining-btn stop-btn"
                  onClick={handleStopMining}
                >
                  <div className="btn-content">
                    <FontAwesomeIcon icon={faStop} className="btn-icon" />
                    <span className="btn-text">Stop Mining</span>
                  </div>
                  <div className="btn-glow"></div>
                </button>
              )}
            </div>

            {adCooldown > 0 && (
              <div className="ad-cooldown-info">
                <div className="cooldown-text">
                  <FontAwesomeIcon icon={faClock} />
                  <span>Next ad available in {formatTime(adCooldown)}</span>
                </div>
                <div className="cooldown-progress">
                  <div 
                    className="cooldown-fill"
                    style={{ width: `${(300 - adCooldown) / 300 * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mining Features */}
        <div className="mining-features">
          <div className="feature-card">
            <div className="feature-icon">
              <FontAwesomeIcon icon={faRocket} />
            </div>
            <div className="feature-content">
              <h3>Fast Mining</h3>
              <p>Optimized algorithms for maximum efficiency</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FontAwesomeIcon icon={faShieldAlt} />
            </div>
            <div className="feature-content">
              <h3>Secure</h3>
              <p>Enterprise-grade security protocols</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FontAwesomeIcon icon={faGift} />
            </div>
            <div className="feature-content">
              <h3>Rewards</h3>
              <p>Earn BTC for every mining session</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FontAwesomeIcon icon={faLightbulb} />
            </div>
            <div className="feature-content">
              <h3>Smart</h3>
              <p>AI-powered optimization</p>
            </div>
          </div>
        </div>

        {/* Mining Stats Details */}
        <div className="mining-stats-details">
          <div className="stats-header">
            <h2>Mining Statistics</h2>
            <button 
              className="stats-toggle"
              onClick={() => setShowStats(!showStats)}
            >
              <FontAwesomeIcon icon={faChartLine} />
              {showStats ? 'Hide Details' : 'Show Details'}
            </button>
          </div>

          {showStats && (
            <div className="stats-grid">
              <div className="detail-stat">
                <div className="detail-icon">
                  <FontAwesomeIcon icon={faHistory} />
                </div>
                <div className="detail-content">
                  <div className="detail-value">{miningStats.totalSessions}</div>
                  <div className="detail-label">Total Sessions</div>
                </div>
              </div>

              <div className="detail-stat">
                <div className="detail-icon">
                  <FontAwesomeIcon icon={faClock} />
                </div>
                <div className="detail-content">
                  <div className="detail-value">{formatTime(miningStats.totalTime)}</div>
                  <div className="detail-label">Total Time</div>
                </div>
              </div>

              <div className="detail-stat">
                <div className="detail-icon">
                  <FontAwesomeIcon icon={faTachometerAlt} />
                </div>
                <div className="detail-content">
                  <div className="detail-value">{miningStats.avgHashRate.toFixed(1)} TH/s</div>
                  <div className="detail-label">Average Hash Rate</div>
                </div>
              </div>

              <div className="detail-stat">
                <div className="detail-icon">
                  <FontAwesomeIcon icon={faTrophy} />
                </div>
                <div className="detail-content">
                  <div className="detail-value">{miningStats.blocksFound}</div>
                  <div className="detail-label">Blocks Found</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Ad Modal */}
      {showAdModal && currentAd && (
        <AdModal
          adData={currentAd}
          onAdComplete={handleAdComplete}
        />
      )}

      {/* Reward Popup */}
      {showRewardPopup && (
        <div className="reward-popup">
          <div className="reward-content">
            <FontAwesomeIcon icon={faGift} className="reward-icon" />
            <div className="reward-text">
              <h3>Ad Reward!</h3>
              <p>+{rewardAmount.toFixed(4)} BTC</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MiningDashboard; 