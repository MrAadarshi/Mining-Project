import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAchievements } from '../../context/AchievementContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTrophy, 
  faCrown, 
  faMedal, 
  faStar, 
  faCoins,
  faFire,
  faUsers,
  faChartLine,
  faFilter,
  faSearch
} from '@fortawesome/free-solid-svg-icons';
import './Leaderboard.css';

const Leaderboard = () => {
  const { user } = useAuth();
  const { userLevel, userXP, dailyStreak, getTotalAchievements } = useAchievements();
  const [activeTab, setActiveTab] = useState('mining');
  const [timeFilter, setTimeFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock leaderboard data - in a real app, this would come from an API
  const leaderboardData = {
    mining: [
      { id: 1, username: 'CryptoKing', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CryptoKing', totalMined: 0.125, sessions: 45, level: 15, streak: 28, achievements: 12 },
      { id: 2, username: 'MiningMaster', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MiningMaster', totalMined: 0.098, sessions: 38, level: 12, streak: 21, achievements: 10 },
      { id: 3, username: 'BlockchainPro', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=BlockchainPro', totalMined: 0.087, sessions: 42, level: 11, streak: 15, achievements: 9 },
      { id: 4, username: 'BitcoinHunter', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=BitcoinHunter', totalMined: 0.076, sessions: 35, level: 10, streak: 18, achievements: 8 },
      { id: 5, username: 'CryptoMiner2024', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CryptoMiner2024', totalMined: 0.065, sessions: 29, level: 9, streak: 12, achievements: 7 },
      { id: 6, username: 'DigitalGold', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DigitalGold', totalMined: 0.054, sessions: 31, level: 8, streak: 9, achievements: 6 },
      { id: 7, username: 'HashMaster', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=HashMaster', totalMined: 0.043, sessions: 26, level: 7, streak: 14, achievements: 5 },
      { id: 8, username: 'CryptoElite', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CryptoElite', totalMined: 0.032, sessions: 22, level: 6, streak: 8, achievements: 4 },
      { id: 9, username: 'MiningLegend', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MiningLegend', totalMined: 0.021, sessions: 18, level: 5, streak: 6, achievements: 3 },
      { id: 10, username: 'BitcoinPro', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=BitcoinPro', totalMined: 0.018, sessions: 15, level: 4, streak: 5, achievements: 2 }
    ],
    games: [
      { id: 1, username: 'GameMaster', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=GameMaster', wins: 156, totalGames: 180, winRate: 86.7, totalEarnings: 0.045, level: 18 },
      { id: 2, username: 'PuzzleKing', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=PuzzleKing', wins: 142, totalGames: 165, winRate: 86.1, totalEarnings: 0.038, level: 16 },
      { id: 3, username: 'TriviaChamp', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TriviaChamp', wins: 128, totalGames: 150, winRate: 85.3, totalEarnings: 0.032, level: 14 },
      { id: 4, username: 'MathWizard', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MathWizard', wins: 115, totalGames: 135, winRate: 85.2, totalEarnings: 0.028, level: 13 },
      { id: 5, username: 'CryptoGamer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CryptoGamer', wins: 98, totalGames: 120, winRate: 81.7, totalEarnings: 0.025, level: 11 }
    ],
    achievements: [
      { id: 1, username: 'AchievementHunter', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AchievementHunter', achievements: 25, totalXP: 15000, level: 20, rareAchievements: 8 },
      { id: 2, username: 'TrophyCollector', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TrophyCollector', achievements: 22, totalXP: 13500, level: 18, rareAchievements: 6 },
      { id: 3, username: 'BadgeMaster', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=BadgeMaster', achievements: 20, totalXP: 12000, level: 16, rareAchievements: 5 },
      { id: 4, username: 'MedalSeeker', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MedalSeeker', achievements: 18, totalXP: 11000, level: 15, rareAchievements: 4 },
      { id: 5, username: 'StarGatherer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=StarGatherer', achievements: 16, totalXP: 9500, level: 13, rareAchievements: 3 }
    ],
    referrals: [
      { id: 1, username: 'ReferralKing', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ReferralKing', referrals: 89, totalEarnings: 0.089, activeReferrals: 67, level: 22 },
      { id: 2, username: 'NetworkBuilder', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=NetworkBuilder', referrals: 76, totalEarnings: 0.076, activeReferrals: 58, level: 19 },
      { id: 3, username: 'CommunityLeader', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CommunityLeader', referrals: 64, totalEarnings: 0.064, activeReferrals: 49, level: 17 },
      { id: 4, username: 'SocialMiner', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SocialMiner', referrals: 52, totalEarnings: 0.052, activeReferrals: 41, level: 15 },
      { id: 5, username: 'ReferralPro', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ReferralPro', referrals: 45, totalEarnings: 0.045, activeReferrals: 35, level: 13 }
    ]
  };

  const tabs = [
    { id: 'mining', label: 'Mining', icon: faCoins, color: '#4CAF50' },
    { id: 'games', label: 'Games', icon: faTrophy, color: '#2196F3' },
    { id: 'achievements', label: 'Achievements', icon: faStar, color: '#FF9800' },
    { id: 'referrals', label: 'Referrals', icon: faUsers, color: '#9C27B0' }
  ];

  const timeFilters = [
    { id: 'all', label: 'All Time' },
    { id: 'month', label: 'This Month' },
    { id: 'week', label: 'This Week' },
    { id: 'today', label: 'Today' }
  ];

  const getCurrentUserRank = () => {
    const currentData = leaderboardData[activeTab];
    if (!user || !currentData) return null;

    // Find user in leaderboard (mock implementation)
    const userRank = currentData.findIndex(player => player.username === user.username);
    return userRank >= 0 ? userRank + 1 : null;
  };

  const getCurrentUserStats = () => {
    if (!user) return null;

    switch (activeTab) {
      case 'mining':
        return {
          totalMined: 0.012, // Mock data
          sessions: 8,
          level: userLevel,
          streak: dailyStreak,
          achievements: getTotalAchievements()
        };
      case 'games':
        return {
          wins: 12,
          totalGames: 18,
          winRate: 66.7,
          totalEarnings: 0.008,
          level: userLevel
        };
      case 'achievements':
        return {
          achievements: getTotalAchievements(),
          totalXP: userXP,
          level: userLevel,
          rareAchievements: 2
        };
      case 'referrals':
        return {
          referrals: 3,
          totalEarnings: 0.003,
          activeReferrals: 2,
          level: userLevel
        };
      default:
        return null;
    }
  };

  const filteredData = leaderboardData[activeTab]?.filter(player =>
    player.username.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const currentUserRank = getCurrentUserRank();
  const currentUserStats = getCurrentUserStats();

  const getRankIcon = (rank) => {
    if (rank === 1) return <FontAwesomeIcon icon={faCrown} className="rank-icon gold" />;
    if (rank === 2) return <FontAwesomeIcon icon={faMedal} className="rank-icon silver" />;
    if (rank === 3) return <FontAwesomeIcon icon={faMedal} className="rank-icon bronze" />;
    return null;
  };

  const renderMiningRow = (player, rank) => (
    <div key={player.id} className="leaderboard-row">
      <div className="rank-info">
        <div className="rank-number">{rank}</div>
        {getRankIcon(rank)}
      </div>
      <div className="player-info">
        <img src={player.avatar} alt={player.username} className="player-avatar" />
        <div className="player-details">
          <div className="player-name">{player.username}</div>
          <div className="player-level">Level {player.level}</div>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat">
          <span className="stat-label">Total Mined</span>
          <span className="stat-value">{player.totalMined.toFixed(6)} BTC</span>
        </div>
        <div className="stat">
          <span className="stat-label">Sessions</span>
          <span className="stat-value">{player.sessions}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Streak</span>
          <span className="stat-value">
            <FontAwesomeIcon icon={faFire} /> {player.streak}
          </span>
        </div>
        <div className="stat">
          <span className="stat-label">Achievements</span>
          <span className="stat-value">{player.achievements}</span>
        </div>
      </div>
    </div>
  );

  const renderGamesRow = (player, rank) => (
    <div key={player.id} className="leaderboard-row">
      <div className="rank-info">
        <div className="rank-number">{rank}</div>
        {getRankIcon(rank)}
      </div>
      <div className="player-info">
        <img src={player.avatar} alt={player.username} className="player-avatar" />
        <div className="player-details">
          <div className="player-name">{player.username}</div>
          <div className="player-level">Level {player.level}</div>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat">
          <span className="stat-label">Wins</span>
          <span className="stat-value">{player.wins}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Win Rate</span>
          <span className="stat-value">{player.winRate}%</span>
        </div>
        <div className="stat">
          <span className="stat-label">Games</span>
          <span className="stat-value">{player.totalGames}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Earnings</span>
          <span className="stat-value">{player.totalEarnings.toFixed(6)} BTC</span>
        </div>
      </div>
    </div>
  );

  const renderAchievementsRow = (player, rank) => (
    <div key={player.id} className="leaderboard-row">
      <div className="rank-info">
        <div className="rank-number">{rank}</div>
        {getRankIcon(rank)}
      </div>
      <div className="player-info">
        <img src={player.avatar} alt={player.username} className="player-avatar" />
        <div className="player-details">
          <div className="player-name">{player.username}</div>
          <div className="player-level">Level {player.level}</div>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat">
          <span className="stat-label">Achievements</span>
          <span className="stat-value">{player.achievements}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Total XP</span>
          <span className="stat-value">{player.totalXP.toLocaleString()}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Rare</span>
          <span className="stat-value">{player.rareAchievements}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Level</span>
          <span className="stat-value">{player.level}</span>
        </div>
      </div>
    </div>
  );

  const renderReferralsRow = (player, rank) => (
    <div key={player.id} className="leaderboard-row">
      <div className="rank-info">
        <div className="rank-number">{rank}</div>
        {getRankIcon(rank)}
      </div>
      <div className="player-info">
        <img src={player.avatar} alt={player.username} className="player-avatar" />
        <div className="player-details">
          <div className="player-name">{player.username}</div>
          <div className="player-level">Level {player.level}</div>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat">
          <span className="stat-label">Referrals</span>
          <span className="stat-value">{player.referrals}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Active</span>
          <span className="stat-value">{player.activeReferrals}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Earnings</span>
          <span className="stat-value">{player.totalEarnings.toFixed(6)} BTC</span>
        </div>
        <div className="stat">
          <span className="stat-label">Level</span>
          <span className="stat-value">{player.level}</span>
        </div>
      </div>
    </div>
  );

  const renderLeaderboardRows = () => {
    return filteredData.map((player, index) => {
      const rank = index + 1;
      switch (activeTab) {
        case 'mining':
          return renderMiningRow(player, rank);
        case 'games':
          return renderGamesRow(player, rank);
        case 'achievements':
          return renderAchievementsRow(player, rank);
        case 'referrals':
          return renderReferralsRow(player, rank);
        default:
          return null;
      }
    });
  };

  return (
    <div className="leaderboard-page">
      <div className="container">
        {/* Header */}
        <div className="leaderboard-header">
          <h1 className="gradient-text">Leaderboard</h1>
          <p>Compete with the best miners and earn your place at the top</p>
        </div>

        {/* Current User Stats */}
        {currentUserStats && (
          <div className="current-user-stats card">
            <div className="user-info">
              <img src={user?.avatar} alt={user?.username} className="user-avatar" />
              <div className="user-details">
                <div className="user-name">{user?.username}</div>
                <div className="user-rank">
                  {currentUserRank ? `Rank #${currentUserRank}` : 'Not ranked yet'}
                </div>
              </div>
            </div>
            <div className="user-stats">
              {activeTab === 'mining' && (
                <>
                  <div className="stat">
                    <span className="stat-value">{currentUserStats.totalMined.toFixed(6)} BTC</span>
                    <span className="stat-label">Total Mined</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{currentUserStats.sessions}</span>
                    <span className="stat-label">Sessions</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">
                      <FontAwesomeIcon icon={faFire} /> {currentUserStats.streak}
                    </span>
                    <span className="stat-label">Streak</span>
                  </div>
                </>
              )}
              {activeTab === 'games' && (
                <>
                  <div className="stat">
                    <span className="stat-value">{currentUserStats.wins}</span>
                    <span className="stat-label">Wins</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{currentUserStats.winRate}%</span>
                    <span className="stat-label">Win Rate</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{currentUserStats.totalEarnings.toFixed(6)} BTC</span>
                    <span className="stat-label">Earnings</span>
                  </div>
                </>
              )}
              {activeTab === 'achievements' && (
                <>
                  <div className="stat">
                    <span className="stat-value">{currentUserStats.achievements}</span>
                    <span className="stat-label">Achievements</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{currentUserStats.totalXP.toLocaleString()}</span>
                    <span className="stat-label">Total XP</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{currentUserStats.rareAchievements}</span>
                    <span className="stat-label">Rare</span>
                  </div>
                </>
              )}
              {activeTab === 'referrals' && (
                <>
                  <div className="stat">
                    <span className="stat-value">{currentUserStats.referrals}</span>
                    <span className="stat-label">Referrals</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{currentUserStats.activeReferrals}</span>
                    <span className="stat-label">Active</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{currentUserStats.totalEarnings.toFixed(6)} BTC</span>
                    <span className="stat-label">Earnings</span>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="leaderboard-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              style={{ '--tab-color': tab.color }}
            >
              <FontAwesomeIcon icon={tab.icon} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="leaderboard-filters">
          <div className="search-box">
            <FontAwesomeIcon icon={faSearch} />
            <input
              type="text"
              placeholder="Search players..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="time-filters">
            {timeFilters.map((filter) => (
              <button
                key={filter.id}
                className={`time-filter-btn ${timeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setTimeFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="leaderboard-table card">
          <div className="table-header">
            <h2>{tabs.find(tab => tab.id === activeTab)?.label} Leaderboard</h2>
            <div className="table-stats">
              <span>{filteredData.length} players</span>
            </div>
          </div>
          
          <div className="leaderboard-content">
            {filteredData.length > 0 ? (
              renderLeaderboardRows()
            ) : (
              <div className="empty-leaderboard">
                <FontAwesomeIcon icon={faChartLine} />
                <p>No players found matching your search criteria</p>
              </div>
            )}
          </div>
        </div>

        {/* Rewards Info */}
        <div className="rewards-info card">
          <h3>Leaderboard Rewards</h3>
          <div className="rewards-grid">
            <div className="reward-tier">
              <div className="reward-rank">🥇 1st Place</div>
              <div className="reward-amount">0.001 BTC + 1000 XP</div>
            </div>
            <div className="reward-tier">
              <div className="reward-rank">🥈 2nd Place</div>
              <div className="reward-amount">0.0005 BTC + 750 XP</div>
            </div>
            <div className="reward-tier">
              <div className="reward-rank">🥉 3rd Place</div>
              <div className="reward-amount">0.0003 BTC + 500 XP</div>
            </div>
            <div className="reward-tier">
              <div className="reward-rank">🏆 Top 10</div>
              <div className="reward-amount">0.0001 BTC + 250 XP</div>
            </div>
          </div>
          <p className="rewards-note">
            Rewards are distributed weekly based on your performance in each category.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard; 