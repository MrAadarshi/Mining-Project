import React, { createContext, useContext, useState, useEffect } from 'react';

const AchievementContext = createContext();

export const useAchievements = () => {
  const context = useContext(AchievementContext);
  if (!context) {
    throw new Error('useAchievements must be used within an AchievementProvider');
  }
  return context;
};

export const AchievementProvider = ({ children }) => {
  const [achievements, setAchievements] = useState([]);
  const [dailyStreak, setDailyStreak] = useState(0);
  const [lastLoginDate, setLastLoginDate] = useState(null);
  const [dailyRewards, setDailyRewards] = useState([]);
  const [userLevel, setUserLevel] = useState(1);
  const [userXP, setUserXP] = useState(0);
  const [referralCode, setReferralCode] = useState('');
  const [referrals, setReferrals] = useState([]);
  const [referralEarnings, setReferralEarnings] = useState(0);

  // Achievement definitions
  const achievementDefinitions = [
    { id: 'first_mine', name: 'First Mining', description: 'Complete your first mining session', reward: 0.0001, xp: 100, icon: '⛏️' },
    { id: '10_sessions', name: 'Dedicated Miner', description: 'Complete 10 mining sessions', reward: 0.001, xp: 500, icon: '💎' },
    { id: '24_hours', name: 'Mining Veteran', description: 'Mine for 24 hours total', reward: 0.005, xp: 1000, icon: '🏆' },
    { id: 'first_btc', name: 'BTC Collector', description: 'Earn your first 0.001 BTC', reward: 0.002, xp: 800, icon: '₿' },
    { id: '7_day_streak', name: 'Week Warrior', description: 'Mine for 7 days in a row', reward: 0.003, xp: 1200, icon: '🔥' },
    { id: '30_day_streak', name: 'Monthly Master', description: 'Mine for 30 days in a row', reward: 0.01, xp: 3000, icon: '👑' },
    { id: 'premium_upgrade', name: 'Premium Member', description: 'Upgrade to premium', reward: 0.005, xp: 1500, icon: '⭐' },
    { id: 'referral_master', name: 'Referral Master', description: 'Refer 5 friends', reward: 0.002, xp: 1000, icon: '👥' },
    { id: 'game_champion', name: 'Game Champion', description: 'Win 10 games', reward: 0.001, xp: 600, icon: '🎮' },
    { id: 'mining_expert', name: 'Mining Expert', description: 'Reach level 10', reward: 0.005, xp: 2000, icon: '🎯' }
  ];

  // Daily reward tiers
  const dailyRewardTiers = [
    { day: 1, reward: 0.0001, xp: 50 },
    { day: 2, reward: 0.0001, xp: 50 },
    { day: 3, reward: 0.0002, xp: 100 },
    { day: 4, reward: 0.0001, xp: 50 },
    { day: 5, reward: 0.0002, xp: 100 },
    { day: 6, reward: 0.0001, xp: 50 },
    { day: 7, reward: 0.0005, xp: 300 }, // Weekly bonus
    { day: 14, reward: 0.001, xp: 500 }, // Bi-weekly bonus
    { day: 30, reward: 0.005, xp: 1000 } // Monthly bonus
  ];

  // XP required for each level
  const xpForLevel = (level) => {
    return level * 1000; // 1000 XP per level
  };

  // Listen for user login events
  useEffect(() => {
    const handleUserLogin = (event) => {
      const { userId } = event.detail;
      if (userId) {
        loadAchievementData(userId);
      }
    };

    window.addEventListener('userLogin', handleUserLogin);
    return () => window.removeEventListener('userLogin', handleUserLogin);
  }, []);

  // Load user achievement data
  const loadAchievementData = (userId) => {
    if (!userId) return;

    const achievementKey = `crypto_${userId}_achievements`;
    const streakKey = `crypto_${userId}_streak`;
    const lastLoginKey = `crypto_${userId}_lastLogin`;
    const dailyRewardsKey = `crypto_${userId}_dailyRewards`;
    const levelKey = `crypto_${userId}_level`;
    const xpKey = `crypto_${userId}_xp`;
    const referralKey = `crypto_${userId}_referral`;
    const referralsKey = `crypto_${userId}_referrals`;
    const referralEarningsKey = `crypto_${userId}_referralEarnings`;

    // Load achievements
    const savedAchievements = localStorage.getItem(achievementKey);
    if (savedAchievements) {
      setAchievements(JSON.parse(savedAchievements));
    }

    // Load streak
    const savedStreak = localStorage.getItem(streakKey);
    if (savedStreak) {
      setDailyStreak(parseInt(savedStreak));
    }

    // Load last login
    const savedLastLogin = localStorage.getItem(lastLoginKey);
    if (savedLastLogin) {
      setLastLoginDate(savedLastLogin);
    }

    // Load daily rewards
    const savedDailyRewards = localStorage.getItem(dailyRewardsKey);
    if (savedDailyRewards) {
      setDailyRewards(JSON.parse(savedDailyRewards));
    }

    // Load level and XP
    const savedLevel = localStorage.getItem(levelKey);
    if (savedLevel) {
      setUserLevel(parseInt(savedLevel));
    }

    const savedXP = localStorage.getItem(xpKey);
    if (savedXP) {
      setUserXP(parseInt(savedXP));
    }

    // Load referral data
    const savedReferralCode = localStorage.getItem(referralKey);
    if (savedReferralCode) {
      setReferralCode(savedReferralCode);
    }

    const savedReferrals = localStorage.getItem(referralsKey);
    if (savedReferrals) {
      setReferrals(JSON.parse(savedReferrals));
    }

    const savedReferralEarnings = localStorage.getItem(referralEarningsKey);
    if (savedReferralEarnings) {
      setReferralEarnings(parseFloat(savedReferralEarnings));
    }

    // Check daily login after loading data
    checkDailyLogin(userId);
  };

  // Save user achievement data
  const saveAchievementData = (userId) => {
    if (!userId) return;

    const achievementKey = `crypto_${userId}_achievements`;
    const streakKey = `crypto_${userId}_streak`;
    const lastLoginKey = `crypto_${userId}_lastLogin`;
    const dailyRewardsKey = `crypto_${userId}_dailyRewards`;
    const levelKey = `crypto_${userId}_level`;
    const xpKey = `crypto_${userId}_xp`;
    const referralKey = `crypto_${userId}_referral`;
    const referralsKey = `crypto_${userId}_referrals`;
    const referralEarningsKey = `crypto_${userId}_referralEarnings`;

    localStorage.setItem(achievementKey, JSON.stringify(achievements));
    localStorage.setItem(streakKey, dailyStreak.toString());
    localStorage.setItem(lastLoginKey, lastLoginDate || '');
    localStorage.setItem(dailyRewardsKey, JSON.stringify(dailyRewards));
    localStorage.setItem(levelKey, userLevel.toString());
    localStorage.setItem(xpKey, userXP.toString());
    localStorage.setItem(referralKey, referralCode);
    localStorage.setItem(referralsKey, JSON.stringify(referrals));
    localStorage.setItem(referralEarningsKey, referralEarnings.toString());
  };

  // Check daily login and update streak
  const checkDailyLogin = (userId) => {
    if (!userId) return { reward: 0, xp: 0, streak: 0 };

    const today = new Date().toDateString();
    const lastLogin = lastLoginDate ? new Date(lastLoginDate).toDateString() : null;
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();

    let newStreak = dailyStreak;
    let reward = 0;
    let xp = 0;

    if (lastLogin !== today) {
      if (lastLogin === yesterday) {
        // Consecutive day
        newStreak += 1;
      } else if (lastLogin !== today) {
        // Missed a day, reset streak
        newStreak = 1;
      } else {
        // First time login
        newStreak = 1;
      }

      setDailyStreak(newStreak);
      setLastLoginDate(today);

      // Calculate reward based on streak
      const rewardTier = dailyRewardTiers.find(tier => tier.day === newStreak) || 
                        dailyRewardTiers.find(tier => tier.day === Math.floor(newStreak / 7) * 7) ||
                        dailyRewardTiers[0];

      reward = rewardTier.reward;
      xp = rewardTier.xp;

      // Add to daily rewards history
      const newDailyReward = {
        date: today,
        reward,
        xp,
        streak: newStreak
      };

      setDailyRewards(prev => [...prev, newDailyReward]);

      // Add XP and check for level up
      addXP(xp, userId);

      saveAchievementData(userId);
    }

    return { reward, xp, streak: newStreak };
  };

  // Add XP and check for level up
  const addXP = (xpAmount, userId) => {
    const newXP = userXP + xpAmount;
    setUserXP(newXP);

    // Check for level up
    const currentLevelXP = xpForLevel(userLevel);
    if (newXP >= currentLevelXP) {
      const newLevel = userLevel + 1;
      setUserLevel(newLevel);
      
      // Check for level-based achievements
      checkAchievement('mining_expert', userId);
    }
  };

  // Check and unlock achievements
  const checkAchievement = (achievementId, userId) => {
    if (!userId) return;

    const achievement = achievementDefinitions.find(a => a.id === achievementId);
    if (!achievement) return;

    const alreadyUnlocked = achievements.some(a => a.id === achievementId);
    if (alreadyUnlocked) return;

    const newAchievement = {
      id: achievementId,
      name: achievement.name,
      description: achievement.description,
      reward: achievement.reward,
      xp: achievement.xp,
      icon: achievement.icon,
      unlockedAt: new Date().toISOString()
    };

    setAchievements(prev => [...prev, newAchievement]);
    addXP(achievement.xp, userId);
    saveAchievementData(userId);

    return newAchievement;
  };

  // Generate referral code
  const generateReferralCode = (userId) => {
    if (!userId) return '';

    const code = `${userId.slice(-6)}${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    setReferralCode(code);
    saveAchievementData(userId);
    return code;
  };

  // Add referral
  const addReferral = (referrerId, referredUserId) => {
    if (!referrerId || !referredUserId) return;

    const newReferral = {
      id: referredUserId,
      date: new Date().toISOString(),
      earnings: 0.0005 // Base referral bonus
    };

    setReferrals(prev => [...prev, newReferral]);
    setReferralEarnings(prev => prev + 0.0005);

    // Check for referral achievement
    if (referrals.length + 1 >= 5) {
      checkAchievement('referral_master', referrerId);
    }

    saveAchievementData(referrerId);
  };

  // Get achievement progress
  const getAchievementProgress = (achievementId) => {
    const achievement = achievementDefinitions.find(a => a.id === achievementId);
    if (!achievement) return 0;

    const unlocked = achievements.some(a => a.id === achievementId);
    return unlocked ? 100 : 0;
  };

  // Get total achievements unlocked
  const getTotalAchievements = () => {
    return achievements.length;
  };

  // Get total rewards earned
  const getTotalRewards = () => {
    return achievements.reduce((total, achievement) => total + achievement.reward, 0);
  };

  // Get total XP earned
  const getTotalXP = () => {
    return achievements.reduce((total, achievement) => total + achievement.xp, 0);
  };

  // Get next level progress
  const getNextLevelProgress = () => {
    const currentLevelXP = xpForLevel(userLevel);
    const nextLevelXP = xpForLevel(userLevel + 1);
    const progress = ((userXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
    return Math.max(0, Math.min(100, progress));
  };

  const value = {
    achievements,
    dailyStreak,
    lastLoginDate,
    dailyRewards,
    userLevel,
    userXP,
    referralCode,
    referrals,
    referralEarnings,
    achievementDefinitions,
    dailyRewardTiers,
    loadAchievementData,
    saveAchievementData,
    checkDailyLogin,
    checkAchievement,
    addXP,
    generateReferralCode,
    addReferral,
    getAchievementProgress,
    getTotalAchievements,
    getTotalRewards,
    getTotalXP,
    getNextLevelProgress,
    xpForLevel
  };

  return (
    <AchievementContext.Provider value={value}>
      {children}
    </AchievementContext.Provider>
  );
}; 