import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTrophy, 
  faCrown, 
  faMedal, 
  faFire, 
  faStar,
  faCoins,
  faUsers,
  faClock,
  faGift,
  faRocket,
  faChartLine
} from '@fortawesome/free-solid-svg-icons';
import './EnhancedLeaderboard.css';

const EnhancedLeaderboard = () => {
  const { user, balance } = useAuth();
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [userRank, setUserRank] = useState(null);
  const [competitions, setCompetitions] = useState([]);
  const [selectedTimeframe, setSelectedTimeframe] = useState('daily');
  const [showAdModal, setShowAdModal] = useState(false);

  // Sample leaderboard data
  const sampleData = [
    {
      id: 1,
      username: 'CryptoKing',
      avatar: '👑',
      balance: 0.1250,
      miningSessions: 45,
      gamesWon: 32,
      referrals: 18,
      totalEarnings: 0.1560,
      streak: 15,
      isPremium: true,
      rank: 1
    },
    {
      id: 2,
      username: 'MiningMaster',
      avatar: '⚡',
      balance: 0.0980,
      miningSessions: 38,
      gamesWon: 28,
      referrals: 12,
      totalEarnings: 0.1240,
      streak: 12,
      isPremium: true,
      rank: 2
    },
    {
      id: 3,
      username: 'BlockchainPro',
      avatar: '🚀',
      balance: 0.0870,
      miningSessions: 35,
      gamesWon: 25,
      referrals: 10,
      totalEarnings: 0.1120,
      streak: 10,
      isPremium: false,
      rank: 3
    },
    {
      id: 4,
      username: 'CryptoQueen',
      avatar: '👸',
      balance: 0.0760,
      miningSessions: 32,
      gamesWon: 22,
      referrals: 8,
      totalEarnings: 0.0980,
      streak: 8,
      isPremium: true,
      rank: 4
    },
    {
      id: 5,
      username: 'BitcoinBoss',
      avatar: '💎',
      balance: 0.0650,
      miningSessions: 28,
      gamesWon: 20,
      referrals: 7,
      totalEarnings: 0.0850,
      streak: 7,
      isPremium: false,
      rank: 5
    }
  ];

  // Active competitions
  const activeCompetitions = [
    {
      id: 1,
      title: 'Weekly Mining Champion',
      description: 'Mine the most BTC this week',
      prize: 0.01,
      participants: 156,
      timeLeft: '2d 14h 32m',
      type: 'mining',
      status: 'active'
    },
    {
      id: 2,
      title: 'Game Master Tournament',
      description: 'Win the most games this week',
      prize: 0.008,
      participants: 89,
      timeLeft: '1d 8h 15m',
      type: 'gaming',
      status: 'active'
    },
    {
      id: 3,
      title: 'Referral King',
      description: 'Get the most referrals this month',
      prize: 0.015,
      participants: 234,
      timeLeft: '5d 3h 45m',
      type: 'referral',
      status: 'active'
    }
    // Add more competitions here
  ];

  useEffect(() => {
    loadLeaderboardData();
    loadCompetitions();
    findUserRank();
  }, [user, selectedTimeframe]);

  const loadLeaderboardData = () => {
    // In a real app, this would fetch from API
    setLeaderboardData(sampleData);
  };

  const loadCompetitions = () => {
    setCompetitions(activeCompetitions);
  };

  const findUserRank = () => {
    if (!user) return;
    
    // Simulate user rank calculation
    const userData = {
      username: user.username,
      balance: balance,
      miningSessions: Math.floor(Math.random() * 50) + 10,
      gamesWon: Math.floor(Math.random() * 40) + 5,
      referrals: Math.floor(Math.random() * 20) + 1,
      totalEarnings: balance + (Math.random() * 0.05),
      streak: Math.floor(Math.random() * 20) + 1,
      isPremium: user.isPremium || false
    };
    
    setUserRank(userData);
  };

  const joinCompetition = (competitionId) => {
    // Check if user can join (watch ad requirement)
    setShowAdModal(true);
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return <FontAwesomeIcon icon={faCrown} className="rank-icon gold" />;
      case 2: return <FontAwesomeIcon icon={faMedal} className="rank-icon silver" />;
      case 3: return <FontAwesomeIcon icon={faMedal} className="rank-icon bronze" />;
      default: return <span className="rank-number">{rank}</span>;
    }
  };

  const getRankBadge = (rank) => {
    if (rank <= 3) return 'top-3';
    if (rank <= 10) return 'top-10';
    if (rank <= 50) return 'top-50';
    return 'regular';
  };

  const formatBalance = (balance) => {
    return balance.toFixed(4);
  };

  const getTimeframeLabel = (timeframe) => {
    switch (timeframe) {
      case 'daily': return 'Today';
      case 'weekly': return 'This Week';
      case 'monthly': return 'This Month';
      case 'alltime': return 'All Time';
      default: return 'Today';
    }
  };

  return (
    <div className="enhanced-leaderboard">
      <div className="container">
        {/* Header */}
        <div className="leaderboard-header">
          <h1>🏆 Enhanced Leaderboard</h1>
          <p>Compete with other miners and win amazing rewards!</p>
        </div>

        {/* Timeframe Selector */}
        <div className="timeframe-selector">
          <button 
            className={`timeframe-btn ${selectedTimeframe === 'daily' ? 'active' : ''}`}
            onClick={() => setSelectedTimeframe('daily')}
          >
            Daily
          </button>
          <button 
            className={`timeframe-btn ${selectedTimeframe === 'weekly' ? 'active' : ''}`}
            onClick={() => setSelectedTimeframe('weekly')}
          >
            Weekly
          </button>
          <button 
            className={`timeframe-btn ${selectedTimeframe === 'monthly' ? 'active' : ''}`}
            onClick={() => setSelectedTimeframe('monthly')}
          >
            Monthly
          </button>
          <button 
            className={`timeframe-btn ${selectedTimeframe === 'alltime' ? 'active' : ''}`}
            onClick={() => setSelectedTimeframe('alltime')}
          >
            All Time
          </button>
        </div>

        {/* User Rank Card */}
        {userRank && (
          <div className="user-rank-card">
            <div className="user-rank-header">
              <h2>Your Ranking</h2>
              <span className="timeframe-label">{getTimeframeLabel(selectedTimeframe)}</span>
            </div>
            
            <div className="user-rank-content">
              <div className="user-avatar">
                {userRank.isPremium ? '👑' : '👤'}
              </div>
              
              <div className="user-info">
                <h3>{userRank.username}</h3>
                <div className="user-stats">
                  <span className="stat">
                    <FontAwesomeIcon icon={faCoins} />
                    {formatBalance(userRank.balance)} BTC
                  </span>
                  <span className="stat">
                    <FontAwesomeIcon icon={faFire} />
                    {userRank.streak} day streak
                  </span>
                  <span className="stat">
                    <FontAwesomeIcon icon={faUsers} />
                    {userRank.referrals} referrals
                  </span>
                </div>
              </div>
              
              <div className="user-rank-badge">
                <span className="rank-text">Rank #</span>
                <span className="rank-number">{(Math.floor(Math.random() * 50) + 6)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Active Competitions */}
        <div className="competitions-section">
          <h2>🏆 Active Competitions</h2>
          <div className="competitions-grid">
            {competitions.map(competition => (
              <div key={competition.id} className="competition-card">
                <div className="competition-header">
                  <h3>{competition.title}</h3>
                  <div className="prize-pool">
                    <FontAwesomeIcon icon={faGift} />
                    <span>{competition.prize} BTC</span>
                  </div>
                </div>
                
                <p className="competition-description">{competition.description}</p>
                
                <div className="competition-stats">
                  <div className="stat">
                    <FontAwesomeIcon icon={faUsers} />
                    <span>{competition.participants} participants</span>
                  </div>
                  <div className="stat">
                    <FontAwesomeIcon icon={faClock} />
                    <span>{competition.timeLeft} left</span>
                  </div>
                </div>
                
                <button 
                  className="join-competition-btn"
                  onClick={() => joinCompetition(competition.id)}
                >
                  <FontAwesomeIcon icon={faRocket} />
                  Join Competition
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="leaderboard-section">
          <h2>📊 Top Miners</h2>
          <div className="leaderboard-table">
            <div className="table-header">
              <div className="header-rank">Rank</div>
              <div className="header-user">User</div>
              <div className="header-balance">Balance</div>
              <div className="header-sessions">Sessions</div>
              <div className="header-games">Games</div>
              <div className="header-referrals">Referrals</div>
              <div className="header-streak">Streak</div>
            </div>
            
            <div className="table-body">
              {leaderboardData.map((player, index) => (
                <div 
                  key={player.id} 
                  className={`leaderboard-row ${getRankBadge(player.rank)} ${player.username === user?.username ? 'current-user' : ''}`}
                >
                  <div className="cell-rank">
                    {getRankIcon(player.rank)}
                  </div>
                  
                  <div className="cell-user">
                    <div className="user-info">
                      <div className="user-avatar">
                        {player.avatar}
                        {player.isPremium && (
                          <span className="premium-badge">★</span>
                        )}
                      </div>
                      <div className="user-details">
                        <div className="username">{player.username}</div>
                        <div className="user-level">
                          {player.isPremium ? 'Premium' : 'Regular'}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="cell-balance">
                    <span className="balance-amount">{formatBalance(player.balance)}</span>
                    <span className="balance-currency">BTC</span>
                  </div>
                  
                  <div className="cell-sessions">
                    <FontAwesomeIcon icon={faChartLine} />
                    <span>{player.miningSessions}</span>
                  </div>
                  
                  <div className="cell-games">
                    <FontAwesomeIcon icon={faTrophy} />
                    <span>{player.gamesWon}</span>
                  </div>
                  
                  <div className="cell-referrals">
                    <FontAwesomeIcon icon={faUsers} />
                    <span>{player.referrals}</span>
                  </div>
                  
                  <div className="cell-streak">
                    <FontAwesomeIcon icon={faFire} />
                    <span>{player.streak} days</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Achievement Section */}
        <div className="achievements-section">
          <h2>🏅 Achievements</h2>
          <div className="achievements-grid">
            <div className="achievement-card unlocked">
              <div className="achievement-icon">🥇</div>
              <h3>First Mining Session</h3>
              <p>Complete your first mining session</p>
              <div className="achievement-reward">+0.0001 BTC</div>
            </div>
            
            <div className="achievement-card unlocked">
              <div className="achievement-icon">🎮</div>
              <h3>Game Master</h3>
              <p>Win 10 games</p>
              <div className="achievement-reward">+0.0005 BTC</div>
            </div>
            
            <div className="achievement-card locked">
              <div className="achievement-icon">👥</div>
              <h3>Referral King</h3>
              <p>Get 10 referrals</p>
              <div className="achievement-reward">+0.001 BTC</div>
            </div>
            
            <div className="achievement-card locked">
              <div className="achievement-icon">🔥</div>
              <h3>Streak Master</h3>
              <p>Maintain a 30-day streak</p>
              <div className="achievement-reward">+0.002 BTC</div>
            </div>
          </div>
        </div>

        {/* Rewards Section */}
        <div className="rewards-section">
          <h2>💰 Weekly Rewards</h2>
          <div className="rewards-grid">
            <div className="reward-card">
              <div className="reward-rank">1st Place</div>
              <div className="reward-amount">0.01 BTC</div>
              <div className="reward-description">Weekly Champion</div>
            </div>
            
            <div className="reward-card">
              <div className="reward-rank">2nd Place</div>
              <div className="reward-amount">0.005 BTC</div>
              <div className="reward-description">Runner Up</div>
            </div>
            
            <div className="reward-card">
              <div className="reward-rank">3rd Place</div>
              <div className="reward-amount">0.002 BTC</div>
              <div className="reward-description">Third Place</div>
            </div>
            
            <div className="reward-card">
              <div className="reward-rank">Top 10</div>
              <div className="reward-amount">0.0005 BTC</div>
              <div className="reward-description">Top Performers</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedLeaderboard; 