// Ad Service for managing advertisements and revenue
class AdService {
  constructor() {
    this.adData = this.loadAdData();
    this.revenueData = this.loadRevenueData();
  }

  // Load ad data from localStorage
  loadAdData() {
    const stored = localStorage.getItem('cryptoAdData');
    return stored ? JSON.parse(stored) : this.getDefaultAdData();
  }

  // Load revenue data from localStorage
  loadRevenueData() {
    const stored = localStorage.getItem('cryptoRevenueData');
    return stored ? JSON.parse(stored) : this.getDefaultRevenueData();
  }

  // Get default ad data
  getDefaultAdData() {
    return {
      ads: [
        {
          id: 1,
          title: "Premium Crypto Exchange",
          description: "Trade with the best rates and lowest fees",
          duration: 30,
          reward: 0.0001,
          category: "finance",
          active: true
        },
        {
          id: 2,
          title: "Crypto Wallet Security",
          description: "Keep your digital assets safe and secure",
          duration: 25,
          reward: 0.00008,
          category: "security",
          active: true
        },
        {
          id: 3,
          title: "Mining Equipment",
          description: "Get the latest mining hardware",
          duration: 35,
          reward: 0.00012,
          category: "hardware",
          active: true
        },
        {
          id: 4,
          title: "Crypto Investment Platform",
          description: "Invest in the future of finance",
          duration: 28,
          reward: 0.00009,
          category: "investment",
          active: true
        },
        {
          id: 5,
          title: "Blockchain Education",
          description: "Learn about blockchain technology",
          duration: 32,
          reward: 0.00011,
          category: "education",
          active: true
        }
      ],
      settings: {
        minAdInterval: 300, // 5 minutes between ads
        maxAdsPerDay: 50,
        userRevenueShare: 0.25, // 25% to user
        platformRevenueShare: 0.75, // 75% to platform
        adDuration: 30,
        skipAfterSeconds: 25
      }
    };
  }

  // Get default revenue data
  getDefaultRevenueData() {
    return {
      totalRevenue: 0,
      userRevenue: 0,
      platformRevenue: 0,
      adViews: 0,
      dailyStats: {},
      monthlyStats: {},
      userStats: {}
    };
  }

  // Save ad data to localStorage
  saveAdData() {
    localStorage.setItem('cryptoAdData', JSON.stringify(this.adData));
  }

  // Save revenue data to localStorage
  saveRevenueData() {
    localStorage.setItem('cryptoRevenueData', JSON.stringify(this.revenueData));
  }

  // Get a random ad
  getRandomAd() {
    const activeAds = this.adData.ads.filter(ad => ad.active);
    if (activeAds.length === 0) {
      return this.getDefaultAdData().ads[0];
    }
    const randomIndex = Math.floor(Math.random() * activeAds.length);
    return activeAds[randomIndex];
  }

  // Get ad by ID
  getAdById(id) {
    return this.adData.ads.find(ad => ad.id === id);
  }

  // Add new ad
  addAd(adData) {
    const newAd = {
      id: Date.now(),
      ...adData,
      active: true
    };
    this.adData.ads.push(newAd);
    this.saveAdData();
    return newAd;
  }

  // Update ad
  updateAd(id, updates) {
    const adIndex = this.adData.ads.findIndex(ad => ad.id === id);
    if (adIndex !== -1) {
      this.adData.ads[adIndex] = { ...this.adData.ads[adIndex], ...updates };
      this.saveAdData();
      return this.adData.ads[adIndex];
    }
    return null;
  }

  // Delete ad
  deleteAd(id) {
    this.adData.ads = this.adData.ads.filter(ad => ad.id !== id);
    this.saveAdData();
  }

  // Toggle ad status
  toggleAdStatus(id) {
    const ad = this.getAdById(id);
    if (ad) {
      ad.active = !ad.active;
      this.saveAdData();
      return ad;
    }
    return null;
  }

  // Record ad view and calculate revenue
  recordAdView(adId, userId) {
    const ad = this.getAdById(adId);
    if (!ad) return null;

    const today = new Date().toISOString().split('T')[0];
    const now = new Date();

    // Calculate revenue (simplified - in real app, this would come from ad network)
    const adRevenue = this.calculateAdRevenue(ad);
    const userReward = adRevenue * this.adData.settings.userRevenueShare;
    const platformRevenue = adRevenue * this.adData.settings.platformRevenueShare;

    // Update revenue data
    this.revenueData.totalRevenue += adRevenue;
    this.revenueData.userRevenue += userReward;
    this.revenueData.platformRevenue += platformRevenue;
    this.revenueData.adViews += 1;

    // Update daily stats
    if (!this.revenueData.dailyStats[today]) {
      this.revenueData.dailyStats[today] = {
        revenue: 0,
        userRevenue: 0,
        platformRevenue: 0,
        adViews: 0,
        ads: []
      };
    }

    this.revenueData.dailyStats[today].revenue += adRevenue;
    this.revenueData.dailyStats[today].userRevenue += userReward;
    this.revenueData.dailyStats[today].platformRevenue += platformRevenue;
    this.revenueData.dailyStats[today].adViews += 1;
    this.revenueData.dailyStats[today].ads.push({
      adId,
      userId,
      timestamp: now.toISOString(),
      revenue: adRevenue,
      userReward,
      platformRevenue
    });

    // Update user stats
    if (!this.revenueData.userStats[userId]) {
      this.revenueData.userStats[userId] = {
        totalReward: 0,
        adViews: 0,
        lastAdView: null
      };
    }

    this.revenueData.userStats[userId].totalReward += userReward;
    this.revenueData.userStats[userId].adViews += 1;
    this.revenueData.userStats[userId].lastAdView = now.toISOString();

    this.saveRevenueData();

    return {
      ad,
      userReward,
      platformRevenue,
      totalRevenue: adRevenue
    };
  }

  // Calculate ad revenue (simplified calculation)
  calculateAdRevenue(ad) {
    // Base revenue per ad view (in USD)
    const baseRevenue = 0.01; // $0.01 per ad view
    
    // Adjust based on ad duration
    const durationMultiplier = ad.duration / 30;
    
    // Adjust based on ad category
    const categoryMultipliers = {
      finance: 1.2,
      security: 1.1,
      hardware: 1.3,
      investment: 1.4,
      education: 0.9
    };
    
    const categoryMultiplier = categoryMultipliers[ad.category] || 1.0;
    
    // Calculate final revenue
    const revenue = baseRevenue * durationMultiplier * categoryMultiplier;
    
    // Convert to BTC (simplified - in real app, use real exchange rate)
    const usdToBtcRate = 45000; // $45,000 per BTC
    return revenue / usdToBtcRate;
  }

  // Get user ad statistics
  getUserAdStats(userId) {
    return this.revenueData.userStats[userId] || {
      totalReward: 0,
      adViews: 0,
      lastAdView: null
    };
  }

  // Get daily statistics
  getDailyStats(date = null) {
    const targetDate = date || new Date().toISOString().split('T')[0];
    return this.revenueData.dailyStats[targetDate] || {
      revenue: 0,
      userRevenue: 0,
      platformRevenue: 0,
      adViews: 0,
      ads: []
    };
  }

  // Get platform statistics
  getPlatformStats() {
    return {
      totalRevenue: this.revenueData.totalRevenue,
      userRevenue: this.revenueData.userRevenue,
      platformRevenue: this.revenueData.platformRevenue,
      totalAdViews: this.revenueData.adViews,
      activeAds: this.adData.ads.filter(ad => ad.active).length,
      totalAds: this.adData.ads.length
    };
  }

  // Check if user can view ad (cooldown check)
  canUserViewAd(userId) {
    const userStats = this.getUserAdStats(userId);
    if (!userStats.lastAdView) return true;

    const lastView = new Date(userStats.lastAdView);
    const now = new Date();
    const timeDiff = (now - lastView) / 1000; // in seconds

    return timeDiff >= this.adData.settings.minAdInterval;
  }

  // Get time until next ad is available
  getTimeUntilNextAd(userId) {
    const userStats = this.getUserAdStats(userId);
    if (!userStats.lastAdView) return 0;

    const lastView = new Date(userStats.lastAdView);
    const now = new Date();
    const timeDiff = (now - lastView) / 1000; // in seconds
    const remaining = this.adData.settings.minAdInterval - timeDiff;

    return Math.max(0, remaining);
  }

  // Update ad settings
  updateAdSettings(settings) {
    this.adData.settings = { ...this.adData.settings, ...settings };
    this.saveAdData();
  }

  // Get ad settings
  getAdSettings() {
    return this.adData.settings;
  }

  // Reset all data (for testing)
  resetData() {
    this.adData = this.getDefaultAdData();
    this.revenueData = this.getDefaultRevenueData();
    this.saveAdData();
    this.saveRevenueData();
  }
}

// Create singleton instance
const adService = new AdService();

export default adService; 