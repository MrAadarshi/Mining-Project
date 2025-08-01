import { Client, Account, Databases } from 'appwrite';

// Appwrite Configuration
const APPWRITE_ENDPOINT = 'https://nyc.cloud.appwrite.io/v1';
const APPWRITE_PROJECT_ID = '688c66aa0019597ec2a9';
// const APPWRITE_API_KEY = 'standard_2201e8f88fb391f1378ac8090d0daf2c5c5fea6d779b87cf03bf561e3b59242738785a4a2cd5df7d2c8fbe4acdc78d4fe10f8eda4da6aa7c3a84e521c7dc20d62e861b4adc3b63bc9957706f883f26fd467887c9532af32cf281d00cf454792253418cd1786829fc407f218dbb292272b1be7379bd7246cafb7fd0e38f709f0d';

// Database Collection IDs
const DATABASE_ID = '688c66db000ee7235917';
const COLLECTIONS = {
  USERS: 'users',
  MINING_SESSIONS: 'mining_sessions',
  ACHIEVEMENTS: 'achievements',
  COMPETITIONS: 'competitions',
  LEADERBOARD: 'leaderboard',
  TRANSACTIONS: 'transactions'
};

// Initialize Appwrite Client
const client = new Client()
  .setEndpoint(APPWRITE_ENDPOINT)
  .setProject(APPWRITE_PROJECT_ID);

// Initialize Appwrite Services
const account = new Account(client);
const databases = new Databases(client);
// const storage = new Storage(client);
// const functions = new Functions(client);
// const avatars = new Avatars(client);

class AppwriteService {
  // Authentication Methods
  async createAccount(email, password, username) {
    try {
      const user = await account.create(
        'unique()',
        email,
        password,
        username
      );
      
      // Create user profile in database
      await this.createUserProfile(user.$id, username, email);
      
      return user;
    } catch (error) {
      console.error('Error creating account:', error);
      throw error;
    }
  }

  async login(email, password) {
    try {
      console.log('🔐 Attempting Appwrite login for:', email);
      const session = await account.createEmailPasswordSession(email, password);
      console.log('✅ Appwrite session created:', session);
      return session;
    } catch (error) {
      console.error('❌ Appwrite login error:', error);
      console.error('Error details:', {
        message: error.message,
        code: error.code,
        type: error.type
      });
      throw error;
    }
  }

  async logout() {
    try {
      await account.deleteSessions();
    } catch (error) {
      console.error('Error logging out:', error);
      throw error;
    }
  }

  async getCurrentUser() {
    try {
      const user = await account.get();
      return user;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  // User Profile Methods
  async createUserProfile(userId, username, email) {
    try {
      const userProfile = await databases.createDocument(
        DATABASE_ID,
        COLLECTIONS.USERS,
        userId,
        {
          username,
          email,
          balance: 0,
          totalEarnings: 0,
          miningSessions: 0,
          gamesWon: 0,
          referrals: 0,
          streak: 1,
          isPremium: false,
          lastActive: new Date().toISOString(),
          achievements: [],
          referralCode: this.generateReferralCode(),
          referredBy: null
        }
      );
      return userProfile;
    } catch (error) {
      console.error('Error creating user profile:', error);
      throw error;
    }
  }

  async getUserProfile(userId) {
    try {
      const userProfile = await databases.getDocument(
        DATABASE_ID,
        COLLECTIONS.USERS,
        userId
      );
      return userProfile;
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  }

  async createUserProfileIfNotExists(userId, email, username = null) {
    try {
      // First try to get existing profile
      const existingProfile = await this.getUserProfile(userId);
      if (existingProfile) {
        return existingProfile;
      }

      // If no profile exists, create one
      console.log('Creating user profile for:', userId);
      const userProfile = await databases.createDocument(
        DATABASE_ID,
        COLLECTIONS.USERS,
        userId,
        {
          username: username || email.split('@')[0],
          email,
          balance: 0,
          totalEarnings: 0,
          miningSessions: 0,
          gamesWon: 0,
          referrals: 0,
          streak: 1,
          isPremium: false,
          lastActive: new Date().toISOString(),
          achievements: [],
          referralCode: this.generateReferralCode(),
          joinDate: new Date().toISOString()
        }
      );
      return userProfile;
    } catch (error) {
      console.error('Error creating user profile:', error);
      throw error;
    }
  }

  async updateUserProfile(userId, updates) {
    try {
      const updatedProfile = await databases.updateDocument(
        DATABASE_ID,
        COLLECTIONS.USERS,
        userId,
        updates
      );
      return updatedProfile;
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  }

  async getAllUsers(limit = 100) {
    try {
      const users = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.USERS,
        [
          databases.queries.orderDesc('$createdAt'),
          databases.queries.limit(limit)
        ]
      );
      return users.documents;
    } catch (error) {
      console.error('Error getting all users:', error);
      return [];
    }
  }

  // Mining Session Methods
  async createMiningSession(userId, sessionData) {
    try {
      const session = await databases.createDocument(
        DATABASE_ID,
        COLLECTIONS.MINING_SESSIONS,
        'unique()',
        {
          userId,
          startTime: new Date().toISOString(),
          endTime: null,
          duration: 0,
          earnings: 0,
          hashRate: sessionData.hashRate || 0.5,
          status: 'active',
          ...sessionData
        }
      );
      return session;
    } catch (error) {
      console.error('Error creating mining session:', error);
      throw error;
    }
  }

  async updateMiningSession(sessionId, updates) {
    try {
      const updatedSession = await databases.updateDocument(
        DATABASE_ID,
        COLLECTIONS.MINING_SESSIONS,
        sessionId,
        updates
      );
      return updatedSession;
    } catch (error) {
      console.error('Error updating mining session:', error);
      throw error;
    }
  }

  async getUserMiningSessions(userId, limit = 50) {
    try {
      const sessions = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.MINING_SESSIONS,
        [
          databases.queries.equal('userId', userId),
          databases.queries.orderDesc('$createdAt'),
          databases.queries.limit(limit)
        ]
      );
      return sessions.documents;
    } catch (error) {
      console.error('Error getting user mining sessions:', error);
      return [];
    }
  }

  // Leaderboard Methods
  async getLeaderboard(limit = 50) {
    try {
      const leaderboard = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.LEADERBOARD,
        [
          databases.queries.orderDesc('totalEarnings'),
          databases.queries.limit(limit)
        ]
      );
      return leaderboard.documents;
    } catch (error) {
      console.error('Error getting leaderboard:', error);
      return [];
    }
  }

  async updateLeaderboardEntry(userId, userData) {
    try {
      // Check if user exists in leaderboard
      const existingEntry = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.LEADERBOARD,
        [databases.queries.equal('userId', userId)]
      );

      if (existingEntry.documents.length > 0) {
        // Update existing entry
        const updatedEntry = await databases.updateDocument(
          DATABASE_ID,
          COLLECTIONS.LEADERBOARD,
          existingEntry.documents[0].$id,
          {
            ...userData,
            lastUpdated: new Date().toISOString()
          }
        );
        return updatedEntry;
      } else {
        // Create new entry
        const newEntry = await databases.createDocument(
          DATABASE_ID,
          COLLECTIONS.LEADERBOARD,
          'unique()',
          {
            userId,
            ...userData,
            lastUpdated: new Date().toISOString()
          }
        );
        return newEntry;
      }
    } catch (error) {
      console.error('Error updating leaderboard entry:', error);
      throw error;
    }
  }

  // Achievement Methods
  async getUserAchievements(userId) {
    try {
      const achievements = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.ACHIEVEMENTS,
        [databases.queries.equal('userId', userId)]
      );
      return achievements.documents;
    } catch (error) {
      console.error('Error getting user achievements:', error);
      return [];
    }
  }

  async unlockAchievement(userId, achievementId) {
    try {
      const achievement = await databases.createDocument(
        DATABASE_ID,
        COLLECTIONS.ACHIEVEMENTS,
        'unique()',
        {
          userId,
          achievementId,
          unlockedAt: new Date().toISOString(),
          claimed: false
        }
      );
      return achievement;
    } catch (error) {
      console.error('Error unlocking achievement:', error);
      throw error;
    }
  }

  // Competition Methods
  async getActiveCompetitions() {
    try {
      const competitions = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.COMPETITIONS,
        [
          databases.queries.equal('isActive', true),
          databases.queries.orderDesc('$createdAt')
        ]
      );
      return competitions.documents;
    } catch (error) {
      console.error('Error getting active competitions:', error);
      return [];
    }
  }

  async joinCompetition(userId, competitionId) {
    try {
      const participation = await databases.createDocument(
        DATABASE_ID,
        COLLECTIONS.COMPETITIONS,
        'unique()',
        {
          userId,
          competitionId,
          joinedAt: new Date().toISOString(),
          score: 0
        }
      );
      return participation;
    } catch (error) {
      console.error('Error joining competition:', error);
      throw error;
    }
  }

  // Transaction Methods
  async createTransaction(userId, type, amount, description) {
    try {
      const transaction = await databases.createDocument(
        DATABASE_ID,
        COLLECTIONS.TRANSACTIONS,
        'unique()',
        {
          userId,
          type, // 'mining', 'achievement', 'competition', 'referral'
          amount,
          description,
          timestamp: new Date().toISOString()
        }
      );
      return transaction;
    } catch (error) {
      console.error('Error creating transaction:', error);
      throw error;
    }
  }

  async getUserTransactions(userId, limit = 50) {
    try {
      const transactions = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.TRANSACTIONS,
        [
          databases.queries.equal('userId', userId),
          databases.queries.orderDesc('timestamp'),
          databases.queries.limit(limit)
        ]
      );
      return transactions.documents;
    } catch (error) {
      console.error('Error getting user transactions:', error);
      return [];
    }
  }

  // Real-time Subscriptions
  subscribeToLeaderboard(callback) {
    return client.subscribe(
      `databases.${DATABASE_ID}.collections.${COLLECTIONS.LEADERBOARD}.documents`,
      callback
    );
  }

  subscribeToUserProfile(userId, callback) {
    return client.subscribe(
      `databases.${DATABASE_ID}.collections.${COLLECTIONS.USERS}.documents`,
      callback
    );
  }

  // Test database connection
  async testConnection() {
    try {
      // Try to list databases to test connection
      const databaseList = await databases.list();
      console.log('✅ Appwrite connection successful');
      console.log('📊 Available databases:', databaseList.databases);
      
      return {
        success: true,
        message: 'Connection successful',
        databases: databaseList.databases
      };
    } catch (error) {
      console.error('❌ Appwrite connection failed:', error);
      return {
        success: false,
        message: error.message,
        error: error
      };
    }
  }

  // Utility Methods
  generateReferralCode() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  // Migration Methods
  async migrateFromLocalStorage(userId) {
    try {
      // Get existing localStorage data
      const miningHistory = JSON.parse(localStorage.getItem(`crypto_${userId}_miningHistory`) || '[]');
      const userStats = {
        miningSessions: parseInt(localStorage.getItem(`crypto_${userId}_miningSessions`) || '0'),
        gamesWon: parseInt(localStorage.getItem(`crypto_${userId}_gamesWon`) || '0'),
        referrals: parseInt(localStorage.getItem(`crypto_${userId}_referrals`) || '0'),
        streak: parseInt(localStorage.getItem(`crypto_${userId}_streak`) || '1'),
        totalEarnings: parseFloat(localStorage.getItem(`crypto_${userId}_totalEarnings`) || '0')
      };

      // Update user profile with existing data
      await this.updateUserProfile(userId, userStats);

      // Migrate mining history
      for (const session of miningHistory) {
        await this.createMiningSession(userId, session);
      }

      // Update leaderboard
      await this.updateLeaderboardEntry(userId, userStats);

      return true;
    } catch (error) {
      console.error('Error migrating from localStorage:', error);
      throw error;
    }
  }
}

// Create singleton instance
const appwriteService = new AppwriteService();

export default appwriteService; 