import React, { createContext, useContext, useState, useEffect } from 'react';
import appwriteService from '../services/AppwriteService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMining, setIsMining] = useState(false);
  const [miningSession, setMiningSession] = useState(null);
  const [currentSessionId, setCurrentSessionId] = useState(null);

  // Initialize auth state
  useEffect(() => {
    initializeAuth();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const initializeAuth = async () => {
    try {
      setLoading(true);
      
      // Check if user is already logged in
      const currentUser = await appwriteService.getCurrentUser();
      
      if (currentUser) {
        setUser(currentUser);
        
        // Get or create user profile from database
        const profile = await appwriteService.createUserProfileIfNotExists(
          currentUser.$id, 
          currentUser.email, 
          currentUser.name
        );
        setUserProfile(profile);
        
        // Migrate data from localStorage if needed
        await migrateFromLocalStorage(currentUser.$id);
      }
    } catch (error) {
      console.log('No user logged in or error:', error);
    } finally {
      setLoading(false);
    }
  };

  const migrateFromLocalStorage = async (userId) => {
    try {
      // Check if migration is needed
      const migrationKey = `crypto_${userId}_migrated`;
      const alreadyMigrated = localStorage.getItem(migrationKey);
      
      if (!alreadyMigrated) {
        await appwriteService.migrateFromLocalStorage(userId);
        localStorage.setItem(migrationKey, 'true');
        console.log('Data migrated successfully');
      }
    } catch (error) {
      console.error('Migration error:', error);
    }
  };

  const register = async (email, password, username) => {
    try {
      setLoading(true);
      
      // Create account in Appwrite
      const newUser = await appwriteService.createAccount(email, password, username);
      
      // Get user profile
      const profile = await appwriteService.getUserProfile(newUser.$id);
      
      setUser(newUser);
      setUserProfile(profile);
      
      return { success: true, user: newUser };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      console.log('🔐 Attempting login for:', email);
      
      // Login with Appwrite
      await appwriteService.login(email, password);
      console.log('✅ Appwrite login successful');
      
      // Get current user
      const currentUser = await appwriteService.getCurrentUser();
      console.log('👤 Current user:', currentUser);
      setUser(currentUser);
      
      // Get or create user profile
      console.log('📊 Getting/creating user profile...');
      const profile = await appwriteService.createUserProfileIfNotExists(
        currentUser.$id, 
        currentUser.email, 
        currentUser.name
      );
      console.log('✅ User profile:', profile);
      setUserProfile(profile);
      
      return { success: true, user: currentUser };
    } catch (error) {
      console.error('❌ Login error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await appwriteService.logout();
      setUser(null);
      setUserProfile(null);
      setIsMining(false);
      setMiningSession(null);
      setCurrentSessionId(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const startMining = async () => {
    if (!user) {
      console.error('No user logged in');
      return;
    }

    try {
      setIsMining(true);
      
      // Create mining session in database
      const sessionData = {
        hashRate: 0.5 + Math.random() * 0.5, // Random hash rate between 0.5-1.0
        startTime: new Date().toISOString()
      };
      
      const session = await appwriteService.createMiningSession(user.$id, sessionData);
      setCurrentSessionId(session.$id);
      
      // Update local state
      setMiningSession({
        startTime: new Date(),
        hashRate: sessionData.hashRate,
        earnings: 0,
        duration: 0
      });
      
      // Update user stats
      await updateUserStats('miningSessions', 1);
      
      console.log('Mining started:', session);
    } catch (error) {
      console.error('Error starting mining:', error);
      setIsMining(false);
    }
  };

  const stopMining = async () => {
    if (!user || !currentSessionId) {
      console.error('No active mining session');
      return;
    }

    try {
      setIsMining(false);
      
      const endTime = new Date();
      const duration = Math.floor((endTime - miningSession.startTime.getTime()) / 1000);
      const earnings = duration * 0.000001; // 0.000001 BTC per second
      
      // Update mining session in database
      await appwriteService.updateMiningSession(currentSessionId, {
        endTime: endTime.toISOString(),
        duration,
        earnings,
        status: 'completed'
      });
      
      // Update user balance and earnings
      await updateUserBalance(earnings);
      await updateUserStats('totalEarnings', earnings);
      
      // Create transaction record
      await appwriteService.createTransaction(
        user.$id,
        'mining',
        earnings,
        `Mining session: ${duration}s`
      );
      
      // Update leaderboard
      await updateLeaderboard();
      
      // Clear session
      setMiningSession(null);
      setCurrentSessionId(null);
      
      console.log('Mining stopped. Earnings:', earnings);
    } catch (error) {
      console.error('Error stopping mining:', error);
    }
  };

  const updateUserBalance = async (amount) => {
    if (!userProfile) return;
    
    try {
      const newBalance = userProfile.balance + amount;
      const updatedProfile = await appwriteService.updateUserProfile(user.$id, {
        balance: newBalance
      });
      setUserProfile(updatedProfile);
    } catch (error) {
      console.error('Error updating balance:', error);
    }
  };

  const updateUserStats = async (stat, value = 1) => {
    if (!userProfile) return;
    
    try {
      const updates = {};
      updates[stat] = userProfile[stat] + value;
      
      const updatedProfile = await appwriteService.updateUserProfile(user.$id, updates);
      setUserProfile(updatedProfile);
      
      // Update leaderboard
      await updateLeaderboard();
    } catch (error) {
      console.error('Error updating user stats:', error);
    }
  };

  const updateLeaderboard = async () => {
    if (!userProfile) return;
    
    try {
      await appwriteService.updateLeaderboardEntry(user.$id, {
        username: userProfile.username,
        balance: userProfile.balance,
        totalEarnings: userProfile.totalEarnings,
        miningSessions: userProfile.miningSessions,
        gamesWon: userProfile.gamesWon,
        referrals: userProfile.referrals,
        streak: userProfile.streak,
        isPremium: userProfile.isPremium
      });
    } catch (error) {
      console.error('Error updating leaderboard:', error);
    }
  };

  const getMiningProgress = () => {
    if (!miningSession) return 0;
    const elapsed = (Date.now() - miningSession.startTime.getTime()) / 1000;
    return Math.min((elapsed / 3600) * 100, 100); // 1 hour = 100%
  };

  const getRemainingTime = () => {
    if (!miningSession) return 0;
    const elapsed = (Date.now() - miningSession.startTime.getTime()) / 1000;
    return Math.max(3600 - elapsed, 0); // 1 hour sessions
  };

  const getMiningHistory = async () => {
    if (!user) return [];
    
    try {
      const sessions = await appwriteService.getUserMiningSessions(user.$id);
      return sessions.map(session => ({
        id: session.$id,
        startTime: new Date(session.startTime),
        endTime: session.endTime ? new Date(session.endTime) : null,
        duration: session.duration,
        earnings: session.earnings,
        hashRate: session.hashRate,
        status: session.status
      }));
    } catch (error) {
      console.error('Error getting mining history:', error);
      return [];
    }
  };

  const getUserTransactions = async () => {
    if (!user) return [];
    
    try {
      const transactions = await appwriteService.getUserTransactions(user.$id);
      return transactions.map(tx => ({
        id: tx.$id,
        type: tx.type,
        amount: tx.amount,
        description: tx.description,
        timestamp: new Date(tx.timestamp)
      }));
    } catch (error) {
      console.error('Error getting transactions:', error);
      return [];
    }
  };

  const unlockAchievement = async (achievementId) => {
    if (!user) return;
    
    try {
      await appwriteService.unlockAchievement(user.$id, achievementId);
      
      // Update user profile achievements
      const updatedProfile = await appwriteService.getUserProfile(user.$id);
      setUserProfile(updatedProfile);
      
      console.log('Achievement unlocked:', achievementId);
    } catch (error) {
      console.error('Error unlocking achievement:', error);
    }
  };

  const joinCompetition = async (competitionId) => {
    if (!user) return;
    
    try {
      await appwriteService.joinCompetition(user.$id, competitionId);
      console.log('Joined competition:', competitionId);
    } catch (error) {
      console.error('Error joining competition:', error);
    }
  };

  // Computed values
  const balance = userProfile?.balance || 0;
  const totalEarnings = userProfile?.totalEarnings || 0;
  const miningSessions = userProfile?.miningSessions || 0;
  const gamesWon = userProfile?.gamesWon || 0;
  const referrals = userProfile?.referrals || 0;
  const streak = userProfile?.streak || 1;
  const isPremium = userProfile?.isPremium || false;

  const value = {
    user,
    userProfile,
    loading,
    isMining,
    miningSession,
    balance,
    totalEarnings,
    miningSessions,
    gamesWon,
    referrals,
    streak,
    isPremium,
    register,
    login,
    logout,
    startMining,
    stopMining,
    getMiningProgress,
    getRemainingTime,
    getMiningHistory,
    getUserTransactions,
    unlockAchievement,
    joinCompetition,
    updateUserStats,
    updateUserBalance
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 