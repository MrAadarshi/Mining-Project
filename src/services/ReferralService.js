import appwriteService from './AppwriteService';

class ReferralService {
  constructor() {
    this.referralData = this.loadReferralData();
  }

  // Load referral data from localStorage
  loadReferralData() {
    try {
      const data = localStorage.getItem('cryptoReferralData');
      return data ? JSON.parse(data) : {
        referrals: {},
        rewards: {},
        settings: {
          rewardPercentage: 0.1, // 10% reward for referrals
          minPayout: 0.001, // Minimum BTC for payout
          maxReferrals: 50 // Maximum referrals per user
        }
      };
    } catch (error) {
      console.error('Error loading referral data:', error);
      return {
        referrals: {},
        rewards: {},
        settings: {
          rewardPercentage: 0.1,
          minPayout: 0.001,
          maxReferrals: 50
        }
      };
    }
  }

  // Save referral data to localStorage
  saveReferralData() {
    try {
      localStorage.setItem('cryptoReferralData', JSON.stringify(this.referralData));
    } catch (error) {
      console.error('Error saving referral data:', error);
    }
  }

  // Generate a unique referral code for a user
  generateReferralCode(userId) {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 8);
    return `${userId.substring(0, 4)}${timestamp}${random}`.toUpperCase();
  }

  // Get or create referral code for a user
  async getUserReferralCode(userId) {
    try {
      console.log('🔗 Getting referral code for user:', userId);
      
      // First try to get from Appwrite user profile
      const userProfile = await appwriteService.getUserProfile(userId);
      if (userProfile && userProfile.referralCode) {
        console.log('✅ Found existing referral code:', userProfile.referralCode);
        return userProfile.referralCode;
      }

      // Generate new referral code if none exists
      const newReferralCode = this.generateReferralCode(userId);
      console.log('🆕 Generated new referral code:', newReferralCode);
      
      // Update user profile with new referral code
      try {
        await appwriteService.updateUserProfile(userId, {
          referralCode: newReferralCode
        });
        console.log('✅ Referral code saved to user profile');
      } catch (updateError) {
        console.error('⚠️ Failed to save referral code to profile, using local version:', updateError);
      }

      return newReferralCode;
    } catch (error) {
      console.error('❌ Error getting user referral code:', error);
      // Fallback to local generation
      const fallbackCode = this.generateReferralCode(userId);
      console.log('🔄 Using fallback referral code:', fallbackCode);
      return fallbackCode;
    }
  }

  // Force generate a new referral code (for debugging)
  async forceGenerateReferralCode(userId) {
    try {
      const newReferralCode = this.generateReferralCode(userId);
      console.log('🔄 Force generating new referral code:', newReferralCode);
      
      await appwriteService.updateUserProfile(userId, {
        referralCode: newReferralCode
      });
      
      return newReferralCode;
    } catch (error) {
      console.error('❌ Error force generating referral code:', error);
      return this.generateReferralCode(userId);
    }
  }

  // Get referral statistics for a user
  async getUserReferralStats(userId) {
    try {
      console.log('📊 Getting referral stats for user:', userId);
      const userProfile = await appwriteService.getUserProfile(userId);
      const referralCode = await this.getUserReferralCode(userId);
      
      // Get all users who were referred by this user
      const referredUsers = await this.getReferredUsers(userId);
      console.log('👥 Referred users found:', referredUsers.length);
      
      // Calculate total earnings from referrals
      const totalReferralEarnings = referredUsers.reduce((total, user) => {
        return total + (user.totalEarnings * this.referralData.settings.rewardPercentage);
      }, 0);

      const stats = {
        referralCode,
        totalReferrals: referredUsers.length,
        activeReferrals: referredUsers.filter(user => user.lastActive > Date.now() - 7 * 24 * 60 * 60 * 1000).length,
        totalEarnings: totalReferralEarnings,
        pendingRewards: this.getPendingRewards(userId),
        maxReferrals: this.referralData.settings.maxReferrals,
        rewardPercentage: this.referralData.settings.rewardPercentage * 100
      };

      console.log('✅ Referral stats calculated:', stats);
      return stats;
    } catch (error) {
      console.error('❌ Error getting user referral stats:', error);
      return {
        referralCode: '',
        totalReferrals: 0,
        activeReferrals: 0,
        totalEarnings: 0,
        pendingRewards: 0,
        maxReferrals: this.referralData.settings.maxReferrals,
        rewardPercentage: this.referralData.settings.rewardPercentage * 100
      };
    }
  }

  // Get list of users referred by a specific user
  async getReferredUsers(userId) {
    try {
      // This would typically query the database for users with matching referredBy field
      // For now, we'll use a simplified approach
      const allUsers = await appwriteService.getAllUsers();
      return allUsers.filter(user => user.referredBy === userId);
    } catch (error) {
      console.error('Error getting referred users:', error);
      return [];
    }
  }

  // Process a referral when a new user signs up
  async processReferral(referralCode, newUserId) {
    try {
      // Find the user who owns this referral code
      const allUsers = await appwriteService.getAllUsers();
      const referrer = allUsers.find(user => user.referralCode === referralCode);
      
      if (!referrer) {
        throw new Error('Invalid referral code');
      }

      // Check if referrer has reached max referrals
      const referredUsers = await this.getReferredUsers(referrer.$id);
      if (referredUsers.length >= this.referralData.settings.maxReferrals) {
        throw new Error('Referrer has reached maximum referrals');
      }

      // Update new user's profile with referrer information
      await appwriteService.updateUserProfile(newUserId, {
        referredBy: referrer.$id,
        referralJoinDate: new Date().toISOString()
      });

      // Update referrer's stats
      await appwriteService.updateUserProfile(referrer.$id, {
        referrals: (referrer.referrals || 0) + 1
      });

      // Add referral reward to pending rewards
      this.addPendingReward(referrer.$id, this.referralData.settings.rewardPercentage);

      console.log(`Referral processed: ${newUserId} referred by ${referrer.$id}`);
      return { success: true, referrerId: referrer.$id };
    } catch (error) {
      console.error('Error processing referral:', error);
      throw error;
    }
  }

  // Add pending reward for a user
  addPendingReward(userId, amount) {
    if (!this.referralData.rewards[userId]) {
      this.referralData.rewards[userId] = 0;
    }
    this.referralData.rewards[userId] += amount;
    this.saveReferralData();
  }

  // Get pending rewards for a user
  getPendingRewards(userId) {
    return this.referralData.rewards[userId] || 0;
  }

  // Claim pending rewards
  async claimRewards(userId) {
    try {
      const pendingRewards = this.getPendingRewards(userId);
      
      if (pendingRewards < this.referralData.settings.minPayout) {
        throw new Error(`Minimum payout is ${this.referralData.settings.minPayout} BTC`);
      }

      // Add rewards to user's balance
      await appwriteService.updateUserBalance(userId, pendingRewards);
      
      // Create transaction record
      await appwriteService.createTransaction(userId, 'referral_reward', pendingRewards, 'Referral program reward');

      // Clear pending rewards
      this.referralData.rewards[userId] = 0;
      this.saveReferralData();

      return { success: true, amount: pendingRewards };
    } catch (error) {
      console.error('Error claiming rewards:', error);
      throw error;
    }
  }

  // Get referral history for a user
  async getReferralHistory(userId) {
    try {
      const referredUsers = await this.getReferredUsers(userId);
      return referredUsers.map(user => ({
        id: user.$id,
        username: user.username,
        email: user.email,
        joinDate: user.referralJoinDate,
        totalEarnings: user.totalEarnings,
        rewardEarned: user.totalEarnings * this.referralData.settings.rewardPercentage,
        isActive: user.lastActive > Date.now() - 7 * 24 * 60 * 60 * 1000
      }));
    } catch (error) {
      console.error('Error getting referral history:', error);
      return [];
    }
  }

  // Share referral link
  generateReferralLink(referralCode) {
    const baseUrl = window.location.origin;
    return `${baseUrl}/register?ref=${referralCode}`;
  }

  // Copy referral link to clipboard
  async copyReferralLink(referralCode) {
    try {
      const link = this.generateReferralLink(referralCode);
      await navigator.clipboard.writeText(link);
      return { success: true, message: 'Referral link copied to clipboard!' };
    } catch (error) {
      console.error('Error copying referral link:', error);
      return { success: false, message: 'Failed to copy referral link' };
    }
  }

  // Update referral settings
  updateSettings(settings) {
    this.referralData.settings = { ...this.referralData.settings, ...settings };
    this.saveReferralData();
  }

  // Get referral settings
  getSettings() {
    return this.referralData.settings;
  }
}

// Create singleton instance
const referralService = new ReferralService();

export default referralService; 