import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faShare, 
  faCopy, 
  faUsers, 
  faGift, 
  faTrophy,
  faLink,
  faQrcode,
  faWhatsapp,
  faTelegram,
  faFacebook,
  faTwitter
} from '@fortawesome/free-solid-svg-icons';
import { 
  faWhatsapp as fabWhatsapp,
  faTelegram as fabTelegram,
  faFacebook as fabFacebook,
  faTwitter as fabTwitter
} from '@fortawesome/free-brands-svg-icons';
import './ReferralSystem.css';

const ReferralSystem = () => {
  const { user, balance, updateBalance } = useAuth();
  const [referralCode, setReferralCode] = useState('');
  const [referralStats, setReferralStats] = useState({
    totalReferrals: 0,
    activeReferrals: 0,
    totalEarnings: 0,
    pendingRewards: 0
  });
  const [referralHistory, setReferralHistory] = useState([]);
  const [showQRCode, setShowQRCode] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (user) {
      generateReferralCode();
      loadReferralData();
    }
  }, [user]);

  const generateReferralCode = () => {
    if (user) {
      const code = `${user.username.toUpperCase()}${user.id.toString().slice(-4)}`;
      setReferralCode(code);
    }
  };

  const loadReferralData = () => {
    const stored = localStorage.getItem(`referralData_${user?.id}`);
    if (stored) {
      const data = JSON.parse(stored);
      setReferralStats(data.stats);
      setReferralHistory(data.history);
    }
  };

  const saveReferralData = () => {
    const data = {
      stats: referralStats,
      history: referralHistory
    };
    localStorage.setItem(`referralData_${user?.id}`, JSON.stringify(data));
  };

  const copyReferralLink = async () => {
    const referralLink = `${window.location.origin}/register?ref=${referralCode}`;
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const shareOnSocialMedia = (platform) => {
    const referralLink = `${window.location.origin}/register?ref=${referralCode}`;
    const message = `🎮 Join me on CryptoMiner and start earning BTC! Use my referral code: ${referralCode}\n\n💰 Earn 0.001 BTC bonus when you sign up!\n\n🔗 ${referralLink}`;
    
    let url = '';
    switch (platform) {
      case 'whatsapp':
        url = `https://wa.me/?text=${encodeURIComponent(message)}`;
        break;
      case 'telegram':
        url = `https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent(message)}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}&quote=${encodeURIComponent(message)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(referralLink)}`;
        break;
      default:
        return;
    }
    
    window.open(url, '_blank', 'width=600,height=400');
  };

  const claimReferralReward = (referralId) => {
    const reward = 0.001; // 0.001 BTC per referral
    updateBalance(reward);
    
    // Update stats
    const newStats = {
      ...referralStats,
      totalEarnings: referralStats.totalEarnings + reward,
      pendingRewards: referralStats.pendingRewards - reward
    };
    setReferralStats(newStats);
    
    // Update history
    const updatedHistory = referralHistory.map(ref => 
      ref.id === referralId ? { ...ref, claimed: true } : ref
    );
    setReferralHistory(updatedHistory);
    
    saveReferralData();
    alert(`🎉 Claimed ${reward} BTC referral reward!`);
  };

  const addReferral = (referredUser) => {
    const newReferral = {
      id: Date.now(),
      username: referredUser.username,
      joinedDate: new Date().toISOString(),
      status: 'active',
      reward: 0.001,
      claimed: false
    };
    
    const newHistory = [newReferral, ...referralHistory];
    setReferralHistory(newHistory);
    
    const newStats = {
      ...referralStats,
      totalReferrals: referralStats.totalReferrals + 1,
      activeReferrals: referralStats.activeReferrals + 1,
      pendingRewards: referralStats.pendingRewards + 0.001
    };
    setReferralStats(newStats);
    
    saveReferralData();
  };

  const referralTiers = [
    {
      tier: 'Bronze',
      referrals: 0,
      reward: 0.001,
      color: '#CD7F32'
    },
    {
      tier: 'Silver',
      referrals: 5,
      reward: 0.002,
      color: '#C0C0C0'
    },
    {
      tier: 'Gold',
      referrals: 15,
      reward: 0.005,
      color: '#FFD700'
    },
    {
      tier: 'Platinum',
      referrals: 30,
      reward: 0.01,
      color: '#E5E4E2'
    }
  ];

  const getCurrentTier = () => {
    for (let i = referralTiers.length - 1; i >= 0; i--) {
      if (referralStats.totalReferrals >= referralTiers[i].referrals) {
        return referralTiers[i];
      }
    }
    return referralTiers[0];
  };

  const getNextTier = () => {
    const currentTier = getCurrentTier();
    const currentIndex = referralTiers.findIndex(tier => tier.tier === currentTier.tier);
    return referralTiers[currentIndex + 1] || null;
  };

  return (
    <div className="referral-system">
      <div className="container">
        {/* Header */}
        <div className="referral-header">
          <h1>🎯 Referral Program</h1>
          <p>Invite friends and earn BTC rewards for every successful referral!</p>
        </div>

        {/* Referral Stats */}
        <div className="stats-section">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <FontAwesomeIcon icon={faUsers} />
              </div>
              <div className="stat-content">
                <div className="stat-value">{referralStats.totalReferrals}</div>
                <div className="stat-label">Total Referrals</div>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <FontAwesomeIcon icon={faGift} />
              </div>
              <div className="stat-content">
                <div className="stat-value">{referralStats.totalEarnings.toFixed(4)}</div>
                <div className="stat-label">Total Earned</div>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <FontAwesomeIcon icon={faTrophy} />
              </div>
              <div className="stat-content">
                <div className="stat-value">{getCurrentTier().tier}</div>
                <div className="stat-label">Current Tier</div>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <FontAwesomeIcon icon={faGift} />
              </div>
              <div className="stat-content">
                <div className="stat-value">{referralStats.pendingRewards.toFixed(4)}</div>
                <div className="stat-label">Pending Rewards</div>
              </div>
            </div>
          </div>
        </div>

        {/* Referral Code Section */}
        <div className="referral-code-section">
          <div className="referral-card">
            <h2>Your Referral Code</h2>
            <div className="code-display">
              <div className="code-box">
                <span className="code-text">{referralCode}</span>
                <button 
                  className="copy-btn"
                  onClick={copyReferralLink}
                >
                  <FontAwesomeIcon icon={copied ? faGift : faCopy} />
                  {copied ? 'Copied!' : 'Copy Link'}
                </button>
              </div>
              <div className="referral-link">
                {`${window.location.origin}/register?ref=${referralCode}`}
              </div>
            </div>
            
            <div className="qr-section">
              <button 
                className="qr-btn"
                onClick={() => setShowQRCode(!showQRCode)}
              >
                <FontAwesomeIcon icon={faQrcode} />
                {showQRCode ? 'Hide QR Code' : 'Show QR Code'}
              </button>
              {showQRCode && (
                <div className="qr-code">
                  <div className="qr-placeholder">
                    📱 QR Code
                    <div className="qr-text">Scan to join</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Share Section */}
        <div className="share-section">
          <h2>Share Your Referral Link</h2>
          <div className="share-buttons">
            <button 
              className="share-btn whatsapp"
              onClick={() => shareOnSocialMedia('whatsapp')}
            >
              <FontAwesomeIcon icon={fabWhatsapp} />
              WhatsApp
            </button>
            
            <button 
              className="share-btn telegram"
              onClick={() => shareOnSocialMedia('telegram')}
            >
              <FontAwesomeIcon icon={fabTelegram} />
              Telegram
            </button>
            
            <button 
              className="share-btn facebook"
              onClick={() => shareOnSocialMedia('facebook')}
            >
              <FontAwesomeIcon icon={fabFacebook} />
              Facebook
            </button>
            
            <button 
              className="share-btn twitter"
              onClick={() => shareOnSocialMedia('twitter')}
            >
              <FontAwesomeIcon icon={fabTwitter} />
              Twitter
            </button>
          </div>
        </div>

        {/* Tier System */}
        <div className="tier-section">
          <h2>Referral Tiers</h2>
          <div className="tiers-grid">
            {referralTiers.map((tier, index) => {
              const isCurrent = tier.tier === getCurrentTier().tier;
              const isUnlocked = referralStats.totalReferrals >= tier.referrals;
              
              return (
                <div 
                  key={tier.tier} 
                  className={`tier-card ${isCurrent ? 'current' : ''} ${isUnlocked ? 'unlocked' : 'locked'}`}
                >
                  <div className="tier-header">
                    <div className="tier-icon" style={{ color: tier.color }}>
                      <FontAwesomeIcon icon={faTrophy} />
                    </div>
                    <div className="tier-info">
                      <h3>{tier.tier}</h3>
                      <p>{tier.referrals} referrals needed</p>
                    </div>
                  </div>
                  
                  <div className="tier-reward">
                    <span className="reward-amount">+{tier.reward} BTC</span>
                    <span className="reward-label">per referral</span>
                  </div>
                  
                  <div className="tier-progress">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ 
                          width: `${Math.min((referralStats.totalReferrals / tier.referrals) * 100, 100)}%`,
                          backgroundColor: tier.color
                        }}
                      ></div>
                    </div>
                    <span className="progress-text">
                      {referralStats.totalReferrals}/{tier.referrals}
                    </span>
                  </div>
                  
                  {isCurrent && (
                    <div className="current-badge">Current Tier</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Referral History */}
        <div className="history-section">
          <h2>Referral History</h2>
          <div className="history-list">
            {referralHistory.length > 0 ? (
              referralHistory.map(referral => (
                <div key={referral.id} className="history-item">
                  <div className="referral-info">
                    <div className="username">{referral.username}</div>
                    <div className="joined-date">
                      Joined: {new Date(referral.joinedDate).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <div className="referral-status">
                    <span className={`status ${referral.status}`}>
                      {referral.status}
                    </span>
                  </div>
                  
                  <div className="referral-reward">
                    <span className="reward-amount">+{referral.reward} BTC</span>
                    {!referral.claimed && (
                      <button 
                        className="claim-btn"
                        onClick={() => claimReferralReward(referral.id)}
                      >
                        <FontAwesomeIcon icon={faGift} />
                        Claim
                      </button>
                    )}
                    {referral.claimed && (
                      <span className="claimed-badge">Claimed</span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-history">
                <div className="empty-icon">👥</div>
                <h3>No Referrals Yet</h3>
                <p>Start sharing your referral link to earn rewards!</p>
              </div>
            )}
          </div>
        </div>

        {/* How It Works */}
        <div className="how-it-works">
          <h2>How It Works</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Share Your Link</h3>
              <p>Copy and share your unique referral link with friends</p>
            </div>
            
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Friends Join</h3>
              <p>When friends sign up using your link, they get a bonus</p>
            </div>
            
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Earn Rewards</h3>
              <p>You earn BTC for every successful referral</p>
            </div>
            
            <div className="step-card">
              <div className="step-number">4</div>
              <h3>Climb Tiers</h3>
              <p>More referrals = higher tiers = bigger rewards</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferralSystem; 