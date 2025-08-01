import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAchievements } from '../../context/AchievementContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTrophy, 
  faStar, 
  faFire, 
  faUsers, 
  faGift,
  faCopy,
  faCheck,
  faShare,
  faChartLine,
  faCrown,
  faGem,
  faMedal
} from '@fortawesome/free-solid-svg-icons';
import './Achievements.css';

const Achievements = () => {
  const { user } = useAuth();
  const {
    achievements,
    dailyStreak,
    userLevel,
    userXP,
    referralCode,
    referrals,
    referralEarnings,
    achievementDefinitions,
    dailyRewardTiers,
    loadAchievementData,
    checkDailyLogin,
    generateReferralCode,
    getAchievementProgress,
    getTotalAchievements,
    getTotalRewards,
    getTotalXP,
    getNextLevelProgress,
    xpForLevel
  } = useAchievements();

  const [activeTab, setActiveTab] = useState('achievements');
  const [copied, setCopied] = useState(false);
  const [showDailyReward, setShowDailyReward] = useState(false);
  const [dailyRewardData, setDailyRewardData] = useState(null);

  useEffect(() => {
    if (user) {
      loadAchievementData(user.id);
      
      // Check daily login
      const loginData = checkDailyLogin(user.id);
      if (loginData.reward > 0) {
        setDailyRewardData(loginData);
        setShowDailyReward(true);
      }
    }
  }, [user, loadAchievementData, checkDailyLogin]);

  const copyReferralCode = async () => {
    if (referralCode) {
      await navigator.clipboard.writeText(referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareReferralCode = () => {
    const shareText = `Join me on CryptoMiner! Use my referral code: ${referralCode} and get bonus rewards!`;
    if (navigator.share) {
      navigator.share({
        title: 'CryptoMiner Referral',
        text: shareText,
        url: window.location.origin
      });
    } else {
      navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getUnlockedAchievements = () => {
    return achievements;
  };

  const getLockedAchievements = () => {
    return achievementDefinitions.filter(achievement => 
      !achievements.some(unlocked => unlocked.id === achievement.id)
    );
  };

  const getCurrentLevelXP = () => {
    return xpForLevel(userLevel);
  };

  const getNextLevelXP = () => {
    return xpForLevel(userLevel + 1);
  };

  const getXPProgress = () => {
    const currentLevelXP = getCurrentLevelXP();
    const nextLevelXP = getNextLevelXP();
    return ((userXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
  };

  return (
    <div className="achievements">
      <div className="container">
        {/* Header */}
        <div className="achievements-header">
          <h1 className="gradient-text">Achievements & Rewards</h1>
          <p>Track your progress and unlock amazing rewards</p>
        </div>

        {/* Stats Overview */}
        <div className="stats-overview">
          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faTrophy} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{getTotalAchievements()}</div>
              <div className="stat-label">Achievements Unlocked</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faStar} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{getTotalRewards().toFixed(6)}</div>
              <div className="stat-label">Total Rewards (BTC)</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faFire} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{dailyStreak}</div>
              <div className="stat-label">Day Streak</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faUsers} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{referrals.length}</div>
              <div className="stat-label">Referrals</div>
            </div>
          </div>
        </div>

        {/* Level Progress */}
        <div className="level-section">
          <div className="level-card card">
            <div className="level-header">
              <h2>Level {userLevel}</h2>
              <div className="level-badge">
                <FontAwesomeIcon icon={faCrown} />
              </div>
            </div>
            <div className="level-progress">
              <div className="xp-info">
                <span>{userXP} / {getNextLevelXP()} XP</span>
                <span>{getXPProgress().toFixed(1)}% to Level {userLevel + 1}</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${getXPProgress()}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="tabs-navigation">
          <button 
            className={`tab-btn ${activeTab === 'achievements' ? 'active' : ''}`}
            onClick={() => setActiveTab('achievements')}
          >
            <FontAwesomeIcon icon={faTrophy} />
            Achievements
          </button>
          <button 
            className={`tab-btn ${activeTab === 'daily' ? 'active' : ''}`}
            onClick={() => setActiveTab('daily')}
          >
            <FontAwesomeIcon icon={faGift} />
            Daily Rewards
          </button>
          <button 
            className={`tab-btn ${activeTab === 'referrals' ? 'active' : ''}`}
            onClick={() => setActiveTab('referrals')}
          >
            <FontAwesomeIcon icon={faUsers} />
            Referrals
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* Achievements Tab */}
          {activeTab === 'achievements' && (
            <div className="achievements-tab">
              <div className="achievements-grid">
                {/* Unlocked Achievements */}
                {getUnlockedAchievements().map((achievement) => (
                  <div key={achievement.id} className="achievement-card unlocked card">
                    <div className="achievement-icon">
                      <span className="icon">{achievement.icon}</span>
                      <div className="unlock-badge">
                        <FontAwesomeIcon icon={faCheck} />
                      </div>
                    </div>
                    <div className="achievement-content">
                      <h3>{achievement.name}</h3>
                      <p>{achievement.description}</p>
                      <div className="achievement-rewards">
                        <span className="reward">+{achievement.reward.toFixed(6)} BTC</span>
                        <span className="xp">+{achievement.xp} XP</span>
                      </div>
                      <div className="unlock-date">
                        Unlocked: {formatDate(achievement.unlockedAt)}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Locked Achievements */}
                {getLockedAchievements().map((achievement) => (
                  <div key={achievement.id} className="achievement-card locked card">
                    <div className="achievement-icon">
                      <span className="icon">{achievement.icon}</span>
                      <div className="lock-badge">
                        <FontAwesomeIcon icon={faMedal} />
                      </div>
                    </div>
                    <div className="achievement-content">
                      <h3>{achievement.name}</h3>
                      <p>{achievement.description}</p>
                      <div className="achievement-rewards">
                        <span className="reward">+{achievement.reward.toFixed(6)} BTC</span>
                        <span className="xp">+{achievement.xp} XP</span>
                      </div>
                      <div className="progress-info">
                        <div className="progress-bar">
                          <div 
                            className="progress-fill"
                            style={{ width: `${getAchievementProgress(achievement.id)}%` }}
                          ></div>
                        </div>
                        <span>{getAchievementProgress(achievement.id)}% Complete</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Daily Rewards Tab */}
          {activeTab === 'daily' && (
            <div className="daily-tab">
              <div className="daily-rewards-grid">
                {dailyRewardTiers.map((tier, index) => (
                  <div 
                    key={tier.day} 
                    className={`daily-reward-card card ${dailyStreak >= tier.day ? 'claimed' : dailyStreak + 1 === tier.day ? 'next' : 'locked'}`}
                  >
                    <div className="day-number">Day {tier.day}</div>
                    <div className="reward-amount">
                      <span className="btc">{tier.reward.toFixed(6)} BTC</span>
                      <span className="xp">+{tier.xp} XP</span>
                    </div>
                    <div className="reward-status">
                      {dailyStreak >= tier.day ? (
                        <span className="claimed">Claimed</span>
                      ) : dailyStreak + 1 === tier.day ? (
                        <span className="next">Next Reward</span>
                      ) : (
                        <span className="locked">Locked</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Referrals Tab */}
          {activeTab === 'referrals' && (
            <div className="referrals-tab">
              <div className="referral-overview card">
                <h3>Your Referral Program</h3>
                <div className="referral-stats">
                  <div className="stat">
                    <span className="label">Total Referrals</span>
                    <span className="value">{referrals.length}</span>
                  </div>
                  <div className="stat">
                    <span className="label">Total Earnings</span>
                    <span className="value">{referralEarnings.toFixed(6)} BTC</span>
                  </div>
                </div>
              </div>

              <div className="referral-code-section card">
                <h3>Your Referral Code</h3>
                <div className="referral-code-display">
                  <div className="code-input">
                    <input 
                      type="text" 
                      value={referralCode || generateReferralCode(user?.id)} 
                      readOnly 
                    />
                    <button 
                      className="copy-btn"
                      onClick={copyReferralCode}
                    >
                      <FontAwesomeIcon icon={copied ? faCheck : faCopy} />
                    </button>
                  </div>
                  <button 
                    className="share-btn"
                    onClick={shareReferralCode}
                  >
                    <FontAwesomeIcon icon={faShare} />
                    Share Code
                  </button>
                </div>
                <p className="referral-info">
                  Share your referral code with friends and earn 0.0005 BTC for each successful referral!
                </p>
              </div>

              <div className="referrals-list card">
                <h3>Your Referrals</h3>
                {referrals.length > 0 ? (
                  <div className="referrals-grid">
                    {referrals.map((referral, index) => (
                      <div key={index} className="referral-item">
                        <div className="referral-info">
                          <span className="referral-id">User #{referral.id.slice(-6)}</span>
                          <span className="referral-date">{formatDate(referral.date)}</span>
                        </div>
                        <div className="referral-earnings">
                          +{referral.earnings.toFixed(6)} BTC
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-referrals">
                    <FontAwesomeIcon icon={faUsers} />
                    <p>No referrals yet. Share your code to start earning!</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Daily Reward Modal */}
      {showDailyReward && dailyRewardData && (
        <div className="daily-reward-modal">
          <div className="modal-content glass">
            <div className="modal-header">
              <h2>Daily Reward Claimed! 🎉</h2>
            </div>
            <div className="modal-body">
              <div className="reward-display">
                <div className="reward-icon">
                  <FontAwesomeIcon icon={faGift} />
                </div>
                <div className="reward-details">
                  <div className="reward-amount">
                    +{dailyRewardData.reward.toFixed(6)} BTC
                  </div>
                  <div className="reward-xp">
                    +{dailyRewardData.xp} XP
                  </div>
                  <div className="streak-info">
                    Day {dailyRewardData.streak} Streak! 🔥
                  </div>
                </div>
              </div>
              <p>Keep coming back daily to maintain your streak and earn bigger rewards!</p>
            </div>
            <div className="modal-footer">
              <button 
                className="btn btn-primary"
                onClick={() => setShowDailyReward(false)}
              >
                Awesome!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Achievements; 