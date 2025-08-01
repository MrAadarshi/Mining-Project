import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCoins, 
  faTrophy, 
  faPlay, 
  faPause, 
  faRedo,
  faStar,
  faGift,
  faLock,
  faUnlock,
  faCrown,
  faDice,
  faPuzzlePiece,
  faBrain,
  faRocket
} from '@fortawesome/free-solid-svg-icons';
import AdModal from '../Ads/AdModal';
import adService from '../../services/AdService';
import './EnhancedGames.css';

const EnhancedGames = () => {
  const { user, balance, updateBalance } = useAuth();
  const [selectedGame, setSelectedGame] = useState(null);
  const [gameStats, setGameStats] = useState({});
  const [showAdModal, setShowAdModal] = useState(false);
  const [currentAd, setCurrentAd] = useState(null);
  const [dailyChallenges, setDailyChallenges] = useState([]);
  const [userProgress, setUserProgress] = useState({});

  // Enhanced games with ad integration
  const games = [
    {
      id: 'crypto-puzzle',
      name: 'Crypto Puzzle',
      description: 'Solve blockchain puzzles to earn BTC',
      icon: faPuzzlePiece,
      reward: 0.0002,
      difficulty: 'Medium',
      requiresAd: true,
      category: 'puzzle'
    },
    {
      id: 'mining-simulator',
      name: 'Mining Simulator',
      description: 'Virtual mining experience with real rewards',
      icon: faRocket,
      reward: 0.0003,
      difficulty: 'Hard',
      requiresAd: true,
      category: 'simulation'
    },
    {
      id: 'crypto-quiz',
      name: 'Crypto Quiz',
      description: 'Test your blockchain knowledge',
      icon: faBrain,
      reward: 0.0001,
      difficulty: 'Easy',
      requiresAd: true,
      category: 'education'
    },
    {
      id: 'lucky-dice',
      name: 'Lucky Dice',
      description: 'Roll dice for instant rewards',
      icon: faDice,
      reward: 0.00015,
      difficulty: 'Easy',
      requiresAd: true,
      category: 'luck'
    },
    {
      id: 'crypto-trading',
      name: 'Crypto Trading',
      description: 'Practice trading with virtual coins',
      icon: faCoins,
      reward: 0.00025,
      difficulty: 'Hard',
      requiresAd: true,
      category: 'trading'
    }
  ];

  // Daily challenges
  const challenges = [
    {
      id: 1,
      title: 'Play 5 Games',
      description: 'Complete 5 different games today',
      reward: 0.0005,
      progress: 0,
      target: 5,
      type: 'games'
    },
    {
      id: 2,
      title: 'Watch 10 Ads',
      description: 'Watch 10 advertisements today',
      reward: 0.001,
      progress: 0,
      target: 10,
      type: 'ads'
    },
    {
      id: 3,
      title: 'Win 3 Games',
      description: 'Win 3 games in any category',
      reward: 0.0008,
      progress: 0,
      target: 3,
      type: 'wins'
    },
    {
      id: 4,
      title: 'Daily Streak',
      description: 'Play games for 7 consecutive days',
      reward: 0.002,
      progress: 0,
      target: 7,
      type: 'streak'
    }
  ];

  useEffect(() => {
    loadUserProgress();
    loadDailyChallenges();
  }, [user]);

  const loadUserProgress = () => {
    const stored = localStorage.getItem(`userGameProgress_${user?.id}`);
    if (stored) {
      setUserProgress(JSON.parse(stored));
    }
  };

  const loadDailyChallenges = () => {
    const today = new Date().toISOString().split('T')[0];
    const stored = localStorage.getItem(`dailyChallenges_${user?.id}_${today}`);
    if (stored) {
      setDailyChallenges(JSON.parse(stored));
    } else {
      setDailyChallenges(challenges);
    }
  };

  const saveUserProgress = (progress) => {
    const newProgress = { ...userProgress, ...progress };
    setUserProgress(newProgress);
    localStorage.setItem(`userGameProgress_${user?.id}`, JSON.stringify(newProgress));
  };

  const saveDailyChallenges = (challengeUpdates) => {
    const updatedChallenges = dailyChallenges.map(challenge => {
      const update = challengeUpdates.find(u => u.id === challenge.id);
      return update ? { ...challenge, ...update } : challenge;
    });
    setDailyChallenges(updatedChallenges);
    
    const today = new Date().toISOString().split('T')[0];
    localStorage.setItem(`dailyChallenges_${user?.id}_${today}`, JSON.stringify(updatedChallenges));
  };

  const handleGameStart = (game) => {
    if (game.requiresAd && adService.canUserViewAd(user?.id)) {
      const ad = adService.getRandomAd();
      setCurrentAd(ad);
      setShowAdModal(true);
      setSelectedGame(game);
    } else if (game.requiresAd) {
      alert('Please wait before playing this game again. Watch an ad to unlock!');
    } else {
      startGame(game);
    }
  };

  const handleAdComplete = () => {
    if (currentAd && user && selectedGame) {
      const result = adService.recordAdView(currentAd.id, user.id);
      if (result) {
        updateBalance(result.userReward);
        startGame(selectedGame);
      }
    }
    setShowAdModal(false);
    setCurrentAd(null);
    setSelectedGame(null);
  };

  const startGame = (game) => {
    // Simulate game completion with random success rate
    const successRate = Math.random();
    const isWin = successRate > 0.3; // 70% win rate
    
    if (isWin) {
      updateBalance(game.reward);
      updateGameStats(game.id, true);
      updateDailyChallenges(game);
      alert(`🎉 Congratulations! You won ${game.reward} BTC!`);
    } else {
      updateGameStats(game.id, false);
      alert('Better luck next time! Try again to earn rewards.');
    }
  };

  const updateGameStats = (gameId, isWin) => {
    const currentStats = gameStats[gameId] || { played: 0, won: 0, totalReward: 0 };
    const newStats = {
      ...currentStats,
      played: currentStats.played + 1,
      won: isWin ? currentStats.won + 1 : currentStats.won,
      totalReward: isWin ? currentStats.totalReward + games.find(g => g.id === gameId)?.reward : currentStats.totalReward
    };
    
    setGameStats(prev => ({ ...prev, [gameId]: newStats }));
    saveUserProgress({ gameStats: { ...gameStats, [gameId]: newStats } });
  };

  const updateDailyChallenges = (game) => {
    const updates = [];
    
    // Update games played challenge
    const gamesChallenge = dailyChallenges.find(c => c.type === 'games');
    if (gamesChallenge) {
      updates.push({
        id: gamesChallenge.id,
        progress: gamesChallenge.progress + 1
      });
    }

    // Update wins challenge
    const winsChallenge = dailyChallenges.find(c => c.type === 'wins');
    if (winsChallenge) {
      updates.push({
        id: winsChallenge.id,
        progress: winsChallenge.progress + 1
      });
    }

    if (updates.length > 0) {
      saveDailyChallenges(updates);
    }
  };

  const claimChallengeReward = (challenge) => {
    if (challenge.progress >= challenge.target) {
      updateBalance(challenge.reward);
      alert(`🎉 Challenge completed! You earned ${challenge.reward} BTC!`);
      
      // Mark challenge as completed
      const updates = [{
        id: challenge.id,
        progress: challenge.target,
        completed: true
      }];
      saveDailyChallenges(updates);
    }
  };

  const getGameStats = (gameId) => {
    return gameStats[gameId] || { played: 0, won: 0, totalReward: 0 };
  };

  const getWinRate = (gameId) => {
    const stats = getGameStats(gameId);
    return stats.played > 0 ? ((stats.won / stats.played) * 100).toFixed(1) : 0;
  };

  return (
    <div className="enhanced-games">
      <div className="container">
        {/* Header */}
        <div className="games-header">
          <h1>🎮 Enhanced Games</h1>
          <p>Play games, watch ads, and earn BTC rewards!</p>
        </div>

        {/* Daily Challenges */}
        <div className="challenges-section">
          <h2>🏆 Daily Challenges</h2>
          <div className="challenges-grid">
            {dailyChallenges.map(challenge => (
              <div key={challenge.id} className="challenge-card card">
                <div className="challenge-header">
                  <h3>{challenge.title}</h3>
                  <span className="challenge-reward">+{challenge.reward} BTC</span>
                </div>
                <p>{challenge.description}</p>
                <div className="challenge-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${Math.min((challenge.progress / challenge.target) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <span className="progress-text">
                    {challenge.progress}/{challenge.target}
                  </span>
                </div>
                {challenge.progress >= challenge.target && !challenge.completed && (
                  <button 
                    className="claim-btn"
                    onClick={() => claimChallengeReward(challenge)}
                  >
                    <FontAwesomeIcon icon={faGift} />
                    Claim Reward
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Games Grid */}
        <div className="games-section">
          <h2>🎯 Available Games</h2>
          <div className="games-grid">
            {games.map(game => {
              const stats = getGameStats(game.id);
              const winRate = getWinRate(game.id);
              
              return (
                <div key={game.id} className="game-card card">
                  <div className="game-header">
                    <div className="game-icon">
                      <FontAwesomeIcon icon={game.icon} />
                    </div>
                    <div className="game-info">
                      <h3>{game.name}</h3>
                      <p>{game.description}</p>
                      <div className="game-meta">
                        <span className="difficulty">{game.difficulty}</span>
                        <span className="reward">+{game.reward} BTC</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="game-stats">
                    <div className="stat">
                      <span className="stat-label">Played</span>
                      <span className="stat-value">{stats.played}</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Win Rate</span>
                      <span className="stat-value">{winRate}%</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Earned</span>
                      <span className="stat-value">{stats.totalReward.toFixed(4)} BTC</span>
                    </div>
                  </div>
                  
                  <button 
                    className={`play-btn ${game.requiresAd ? 'requires-ad' : ''}`}
                    onClick={() => handleGameStart(game)}
                  >
                    <FontAwesomeIcon icon={game.requiresAd ? faLock : faPlay} />
                    {game.requiresAd ? 'Watch Ad to Play' : 'Play Now'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* User Stats */}
        <div className="stats-section">
          <h2>📊 Your Gaming Stats</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <FontAwesomeIcon icon={faTrophy} />
              </div>
              <div className="stat-content">
                <div className="stat-value">
                  {Object.values(gameStats).reduce((total, stats) => total + stats.won, 0)}
                </div>
                <div className="stat-label">Total Wins</div>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <FontAwesomeIcon icon={faPlay} />
              </div>
              <div className="stat-content">
                <div className="stat-value">
                  {Object.values(gameStats).reduce((total, stats) => total + stats.played, 0)}
                </div>
                <div className="stat-label">Games Played</div>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <FontAwesomeIcon icon={faCoins} />
              </div>
              <div className="stat-content">
                <div className="stat-value">
                  {Object.values(gameStats).reduce((total, stats) => total + stats.totalReward, 0).toFixed(4)}
                </div>
                <div className="stat-label">Total Earned</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ad Modal */}
      <AdModal
        isOpen={showAdModal}
        onClose={() => setShowAdModal(false)}
        onAdComplete={handleAdComplete}
        adData={currentAd}
      />
    </div>
  );
};

export default EnhancedGames; 