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
  faChartLine,
  faCheck
} from '@fortawesome/free-solid-svg-icons';
import './EnhancedLeaderboard.css';

const EnhancedLeaderboard = () => {
  const { user, balance } = useAuth();
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [userRank, setUserRank] = useState(null);
  const [competitions, setCompetitions] = useState([]);
  const [selectedTimeframe, setSelectedTimeframe] = useState('daily');
  const [showAdModal, setShowAdModal] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  // Load leaderboard data from localStorage or create initial data
  const getLeaderboardData = () => {
    const stored = localStorage.getItem('crypto_leaderboard_data');
    if (stored) {
      return JSON.parse(stored);
    }
    
    // Initial leaderboard data with stable values
    const initialData = [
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
        rank: 1,
        lastActive: Date.now() - 3600000 // 1 hour ago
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
        rank: 2,
        lastActive: Date.now() - 7200000 // 2 hours ago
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
        rank: 3,
        lastActive: Date.now() - 10800000 // 3 hours ago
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
        rank: 4,
        lastActive: Date.now() - 14400000 // 4 hours ago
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
        rank: 5,
        lastActive: Date.now() - 18000000 // 5 hours ago
      },
      {
        id: 6,
        username: 'CryptoNinja',
        avatar: '🥷',
        balance: 0.0540,
        miningSessions: 25,
        gamesWon: 18,
        referrals: 6,
        totalEarnings: 0.0720,
        streak: 6,
        isPremium: false,
        rank: 6,
        lastActive: Date.now() - 21600000 // 6 hours ago
      },
      {
        id: 7,
        username: 'MiningWizard',
        avatar: '🧙‍♂️',
        balance: 0.0430,
        miningSessions: 22,
        gamesWon: 15,
        referrals: 5,
        totalEarnings: 0.0610,
        streak: 5,
        isPremium: true,
        rank: 7,
        lastActive: Date.now() - 25200000 // 7 hours ago
      },
      {
        id: 8,
        username: 'CryptoExplorer',
        avatar: '🗺️',
        balance: 0.0320,
        miningSessions: 20,
        gamesWon: 12,
        referrals: 4,
        totalEarnings: 0.0500,
        streak: 4,
        isPremium: false,
        rank: 8,
        lastActive: Date.now() - 28800000 // 8 hours ago
      },
      {
        id: 9,
        username: 'BlockchainHero',
        avatar: '🦸‍♂️',
        balance: 0.0210,
        miningSessions: 18,
        gamesWon: 10,
        referrals: 3,
        totalEarnings: 0.0390,
        streak: 3,
        isPremium: false,
        rank: 9,
        lastActive: Date.now() - 32400000 // 9 hours ago
      },
      {
        id: 10,
        username: 'CryptoPioneer',
        avatar: '🏕️',
        balance: 0.0100,
        miningSessions: 15,
        gamesWon: 8,
        referrals: 2,
        totalEarnings: 0.0280,
        streak: 2,
        isPremium: false,
        rank: 10,
        lastActive: Date.now() - 36000000 // 10 hours ago
      }
    ];
    
    localStorage.setItem('crypto_leaderboard_data', JSON.stringify(initialData));
    return initialData;
  };

  // Active competitions with stable data
  const activeCompetitions = [
    {
      id: 1,
      title: 'Weekly Mining Champion',
      description: 'Mine the most BTC this week and win exclusive rewards!',
      prize: '0.005 BTC + Premium Status',
      participants: 156,
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      isActive: true,
      userJoined: false
    },
    {
      id: 2,
      title: 'Referral Master Challenge',
      description: 'Invite the most friends and earn bonus rewards!',
      prize: '0.003 BTC + 1000 XP',
      participants: 89,
      endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
      isActive: true,
      userJoined: false
    },
    {
      id: 3,
      title: 'Daily Streak Contest',
      description: 'Maintain the longest daily login streak!',
      prize: '0.002 BTC + 500 XP',
      participants: 234,
      endDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day from now
      isActive: true,
      userJoined: false
    }
  ];

  // Calculate proper ranking based on total earnings
  const calculateRankings = (data) => {
    return data
      .sort((a, b) => b.totalEarnings - a.totalEarnings)
      .map((user, index) => ({
        ...user,
        rank: index + 1
      }));
  };

  // Update user data in leaderboard
  const updateUserData = () => {
    if (!user) return;
    
    const currentData = getLeaderboardData();
    const userIndex = currentData.findIndex(u => u.username === user.username);
    
    const userData = {
      id: userIndex >= 0 ? currentData[userIndex].id : Date.now(),
      username: user.username,
      avatar: user.avatar || '👤',
      balance: balance,
      miningSessions: parseInt(localStorage.getItem(`crypto_${user.id}_miningSessions`) || '0'),
      gamesWon: parseInt(localStorage.getItem(`crypto_${user.id}_gamesWon`) || '0'),
      referrals: parseInt(localStorage.getItem(`crypto_${user.id}_referrals`) || '0'),
      totalEarnings: parseFloat(localStorage.getItem(`crypto_${user.id}_totalEarnings`) || balance.toString()),
      streak: parseInt(localStorage.getItem(`crypto_${user.id}_streak`) || '1'),
      isPremium: user.isPremium || false,
      lastActive: Date.now()
    };
    
    if (userIndex >= 0) {
      currentData[userIndex] = userData;
    } else {
      currentData.push(userData);
    }
    
    // Recalculate rankings
    const rankedData = calculateRankings(currentData);
    localStorage.setItem('crypto_leaderboard_data', JSON.stringify(rankedData));
    
    return rankedData;
  };

  useEffect(() => {
    loadLeaderboardData();
    loadCompetitions();
    findUserRank();
    
    // Update every 5 minutes
    const interval = setInterval(() => {
      updateUserData();
      loadLeaderboardData();
      findUserRank();
      setLastUpdate(new Date());
    }, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, [user, selectedTimeframe]);

  const loadLeaderboardData = () => {
    const data = getLeaderboardData();
    setLeaderboardData(data);
  };

  const loadCompetitions = () => {
    // Load user's competition status from localStorage
    const userCompetitions = JSON.parse(localStorage.getItem(`crypto_${user?.id}_competitions`) || '[]');
    
    const competitionsWithStatus = activeCompetitions.map(comp => ({
      ...comp,
      userJoined: userCompetitions.includes(comp.id)
    }));
    
    setCompetitions(competitionsWithStatus);
  };

  const findUserRank = () => {
    if (!user) return;
    
    const data = getLeaderboardData();
    const userEntry = data.find(u => u.username === user.username);
    
    if (userEntry) {
      setUserRank(userEntry);
    } else {
      // User not in leaderboard yet
      const userData = {
        username: user.username,
        balance: balance,
        miningSessions: 0,
        gamesWon: 0,
        referrals: 0,
        totalEarnings: balance,
        streak: 1,
        isPremium: user.isPremium || false,
        rank: data.length + 1
      };
      setUserRank(userData);
    }
  };

  const joinCompetition = (competitionId) => {
    if (!user) return;
    
    // Update user's competition status
    const userCompetitions = JSON.parse(localStorage.getItem(`crypto_${user.id}_competitions`) || '[]');
    if (!userCompetitions.includes(competitionId)) {
      userCompetitions.push(competitionId);
      localStorage.setItem(`crypto_${user.id}_competitions`, JSON.stringify(userCompetitions));
      
      // Update competitions state
      setCompetitions(prev => prev.map(comp => 
        comp.id === competitionId ? { ...comp, userJoined: true } : comp
      ));
    }
    
    // Update leaderboard data
    updateUserData();
    loadLeaderboardData();
    findUserRank();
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

  const formatLastActive = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  // Function to update user stats when they perform actions
  const updateUserStats = (action, value = 1) => {
    if (!user) return;
    
    const currentValue = parseInt(localStorage.getItem(`crypto_${user.id}_${action}`) || '0');
    const newValue = currentValue + value;
    localStorage.setItem(`crypto_${user.id}_${action}`, newValue.toString());
    
    // Update total earnings
    const currentEarnings = parseFloat(localStorage.getItem(`crypto_${user.id}_totalEarnings`) || balance.toString());
    if (action === 'miningSessions') {
      const sessionEarnings = value * 0.0001; // Simulate earnings per session
      localStorage.setItem(`crypto_${user.id}_totalEarnings`, (currentEarnings + sessionEarnings).toString());
    }
    
    // Update leaderboard
    updateUserData();
    loadLeaderboardData();
    findUserRank();
  };

  // Expose updateUserStats function globally for other components to use
  useEffect(() => {
    window.updateLeaderboardStats = updateUserStats;
    return () => {
      delete window.updateLeaderboardStats;
    };
  }, [user]);

  return (
    <div className="enhanced-leaderboard">
      <div className="container">
        {/* Header */}
        <div className="leaderboard-header">
          <h1>🏆 Enhanced Leaderboard</h1>
          <p>Compete with other miners and win amazing rewards!</p>
          {lastUpdate && (
            <div className="last-update">
              Last updated: {lastUpdate.toLocaleTimeString()}
            </div>
          )}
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
                <span className="rank-number">{userRank.rank}</span>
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
                    <span>{competition.prize}</span>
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
                    <span>{Math.ceil((competition.endDate - new Date()) / (1000 * 60 * 60 * 24))}d left</span>
                  </div>
                </div>
                
                <button 
                  className={`join-competition-btn ${competition.userJoined ? 'joined' : ''}`}
                  onClick={() => joinCompetition(competition.id)}
                  disabled={competition.userJoined}
                >
                  <FontAwesomeIcon icon={competition.userJoined ? faCheck : faRocket} />
                  {competition.userJoined ? 'Joined' : 'Join Competition'}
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