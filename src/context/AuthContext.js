import React, { createContext, useContext, useState, useEffect } from 'react';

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
  const [loading, setLoading] = useState(true);
  const [balance, setBalance] = useState(0);
  const [isMining, setIsMining] = useState(false);
  const [miningStartTime, setMiningStartTime] = useState(null);
  const [miningEndTime, setMiningEndTime] = useState(null);
  const [miningSession, setMiningSession] = useState({
    totalEarned: 0,
    miningTime: 0,
    currentRate: 0.0001,
    hashRate: 0.5
  });

  // Helper function to get user-specific storage keys
  const getUserStorageKey = (key) => {
    return user ? `crypto_${user.id}_${key}` : `crypto_${key}`;
  };

  // Helper function to get all registered users
  const getAllUsers = () => {
    const usersData = localStorage.getItem('cryptoAllUsers');
    return usersData ? JSON.parse(usersData) : [];
  };

  // Helper function to save all users
  const saveAllUsers = (users) => {
    localStorage.setItem('cryptoAllUsers', JSON.stringify(users));
  };

  // Helper function to check if email already exists
  const isEmailExists = (email) => {
    const users = getAllUsers();
    return users.some(user => user.email.toLowerCase() === email.toLowerCase());
  };

  // Helper function to check if username already exists
  const isUsernameExists = (username) => {
    const users = getAllUsers();
    return users.some(user => user.username.toLowerCase() === username.toLowerCase());
  };

  // Check if user is logged in on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('cryptoUser');
    const savedBalance = localStorage.getItem('cryptoBalance');

    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      
      // Load user-specific data
      const userBalanceKey = `crypto_${userData.id}_balance`;
      const userMiningStateKey = `crypto_${userData.id}_miningState`;
      const userMiningSessionKey = `crypto_${userData.id}_miningSession`;
      
      const savedUserBalance = localStorage.getItem(userBalanceKey);
      const savedUserMiningState = localStorage.getItem(userMiningStateKey);
      const savedUserMiningSession = localStorage.getItem(userMiningSessionKey);

      if (savedUserBalance) {
        setBalance(parseFloat(savedUserBalance));
      }

      if (savedUserMiningState) {
        const miningData = JSON.parse(savedUserMiningState);
        const now = Date.now();
        
        // Check if mining session is still valid (within 1 hour)
        if (miningData.isMining && miningData.endTime && now < miningData.endTime) {
          setIsMining(true);
          setMiningStartTime(miningData.startTime);
          setMiningEndTime(miningData.endTime);
        } else if (miningData.isMining && miningData.endTime && now >= miningData.endTime) {
          // Mining session has expired, stop it and save final balance
          const finalEarnings = miningData.totalEarned || 0;
          const newBalance = parseFloat(savedUserBalance || 0) + finalEarnings;
          setBalance(newBalance);
          localStorage.setItem(userBalanceKey, newBalance.toString());
          
          // Clear mining state
          setIsMining(false);
          setMiningStartTime(null);
          setMiningEndTime(null);
          localStorage.removeItem(userMiningStateKey);
          localStorage.removeItem(userMiningSessionKey);
        }
      }

      if (savedUserMiningSession) {
        setMiningSession(JSON.parse(savedUserMiningSession));
      }
    }

    setLoading(false);
  }, []);

  // Save user data to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('cryptoUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('cryptoUser');
    }
  }, [user]);

  // Save balance to localStorage (user-specific)
  useEffect(() => {
    if (user) {
      const userBalanceKey = `crypto_${user.id}_balance`;
      localStorage.setItem(userBalanceKey, balance.toString());
    }
  }, [balance, user]);

  // Save mining state to localStorage (user-specific)
  useEffect(() => {
    if (user && isMining && miningStartTime && miningEndTime) {
      const userMiningStateKey = `crypto_${user.id}_miningState`;
      const miningState = {
        isMining: true,
        startTime: miningStartTime,
        endTime: miningEndTime,
        totalEarned: miningSession.totalEarned
      };
      localStorage.setItem(userMiningStateKey, JSON.stringify(miningState));
    } else if (user && !isMining) {
      const userMiningStateKey = `crypto_${user.id}_miningState`;
      localStorage.removeItem(userMiningStateKey);
    }
  }, [isMining, miningStartTime, miningEndTime, miningSession.totalEarned, user]);

  // Save mining session to localStorage (user-specific)
  useEffect(() => {
    if (user) {
      const userMiningSessionKey = `crypto_${user.id}_miningSession`;
      localStorage.setItem(userMiningSessionKey, JSON.stringify(miningSession));
    }
  }, [miningSession, user]);

  // Mining timer effect - runs every 500ms when mining is active for faster updates
  useEffect(() => {
    let interval;
    
    if (isMining && miningEndTime) {
      interval = setInterval(() => {
        const now = Date.now();
        
        if (now >= miningEndTime) {
          // Mining session completed (1 hour reached)
          const finalEarnings = miningSession.totalEarned;
          setBalance(prev => prev + finalEarnings);
          
          // Add to mining history
          if (user) {
            addMiningSessionToHistory({
              startTime: miningStartTime,
              endTime: miningEndTime,
              duration: Math.floor((miningEndTime - miningStartTime) / 1000),
              earnings: finalEarnings,
              status: 'completed',
              hashRate: miningSession.hashRate,
              miningRate: miningSession.currentRate
            });
          }
          
          setIsMining(false);
          setMiningStartTime(null);
          setMiningEndTime(null);
          setMiningSession({
            totalEarned: 0,
            miningTime: 0,
            currentRate: 0.0001,
            hashRate: 0.5
          });
          
          // Clear user-specific mining data
          if (user) {
            const userMiningStateKey = `crypto_${user.id}_miningState`;
            const userMiningSessionKey = `crypto_${user.id}_miningSession`;
            localStorage.removeItem(userMiningStateKey);
            localStorage.removeItem(userMiningSessionKey);
          }
        } else {
          // Update mining session
          const elapsedTime = Math.floor((now - miningStartTime) / 1000);
          const newTotalEarned = miningSession.currentRate * (elapsedTime / 60); // Convert to per-minute rate
          
          setMiningSession(prev => ({
            ...prev,
            totalEarned: newTotalEarned,
            miningTime: elapsedTime
          }));
        }
      }, 500); // Update every 500ms instead of 1000ms for faster response
    }
    
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isMining, miningStartTime, miningEndTime, miningSession.currentRate, user]);

  const login = async (email, password) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Check if user exists in stored users
      const users = getAllUsers();
      const existingUser = users.find(user => 
        user.email.toLowerCase() === email.toLowerCase() && 
        user.password === password // In real app, use proper password hashing
      );

      if (!existingUser) {
        return { success: false, error: 'Invalid email or password' };
      }

      // Mock user data (use existing user data)
      const mockUser = {
        id: existingUser.id,
        email: existingUser.email,
        username: existingUser.username,
        avatar: existingUser.avatar,
        joinDate: existingUser.joinDate,
        isPremium: existingUser.isPremium || false
      };

      setUser(mockUser);
      
      // Load user-specific data after login
      const userBalanceKey = `crypto_${mockUser.id}_balance`;
      const userMiningStateKey = `crypto_${mockUser.id}_miningState`;
      const userMiningSessionKey = `crypto_${mockUser.id}_miningSession`;
      
      const savedUserBalance = localStorage.getItem(userBalanceKey);
      const savedUserMiningState = localStorage.getItem(userMiningStateKey);
      const savedUserMiningSession = localStorage.getItem(userMiningSessionKey);

      if (savedUserBalance) {
        setBalance(parseFloat(savedUserBalance));
      } else {
        setBalance(0);
      }

      if (savedUserMiningState) {
        const miningData = JSON.parse(savedUserMiningState);
        const now = Date.now();
        
        // Check if mining session is still valid (within 1 hour)
        if (miningData.isMining && miningData.endTime && now < miningData.endTime) {
          setIsMining(true);
          setMiningStartTime(miningData.startTime);
          setMiningEndTime(miningData.endTime);
        } else if (miningData.isMining && miningData.endTime && now >= miningData.endTime) {
          // Mining session has expired, stop it and save final balance
          const finalEarnings = miningData.totalEarned || 0;
          const newBalance = parseFloat(savedUserBalance || 0) + finalEarnings;
          setBalance(newBalance);
          localStorage.setItem(userBalanceKey, newBalance.toString());
          
          // Clear mining state
          setIsMining(false);
          setMiningStartTime(null);
          setMiningEndTime(null);
          localStorage.removeItem(userMiningStateKey);
          localStorage.removeItem(userMiningSessionKey);
        }
      }

      if (savedUserMiningSession) {
        setMiningSession(JSON.parse(savedUserMiningSession));
      } else {
        setMiningSession({
          totalEarned: 0,
          miningTime: 0,
          currentRate: 0.0001,
          hashRate: 0.5
        });
      }

      return { success: true, user: mockUser };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const register = async (email, password, username) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Check if email already exists
      if (isEmailExists(email)) {
        return { success: false, error: 'Email already registered. Please use a different email or try logging in.' };
      }

      // Check if username already exists
      if (isUsernameExists(username)) {
        return { success: false, error: 'Username already taken. Please choose a different username.' };
      }

      // Validate input
      if (!email || !password || !username) {
        return { success: false, error: 'All fields are required.' };
      }

      if (password.length < 6) {
        return { success: false, error: 'Password must be at least 6 characters long.' };
      }

      if (username.length < 3) {
        return { success: false, error: 'Username must be at least 3 characters long.' };
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        email: email.toLowerCase(),
        username: username,
        password: password, // In real app, hash the password
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        joinDate: new Date().toISOString(),
        isPremium: false
      };

      // Save user to all users list
      const users = getAllUsers();
      users.push(newUser);
      saveAllUsers(users);

      // Set current user
      const mockUser = {
        id: newUser.id,
        email: newUser.email,
        username: newUser.username,
        avatar: newUser.avatar,
        joinDate: newUser.joinDate,
        isPremium: newUser.isPremium
      };

      setUser(mockUser);
      setBalance(0);
      setIsMining(false);
      setMiningStartTime(null);
      setMiningEndTime(null);
      setMiningSession({
        totalEarned: 0,
        miningTime: 0,
        currentRate: 0.0001,
        hashRate: 0.5
      });

      return { success: true, user: mockUser };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    setUser(null);
    setBalance(0);
    setIsMining(false);
    setMiningStartTime(null);
    setMiningEndTime(null);
    setMiningSession({
      totalEarned: 0,
      miningTime: 0,
      currentRate: 0.0001,
      hashRate: 0.5
    });
    localStorage.removeItem('cryptoUser');
  };

  const updateBalance = (amount) => {
    setBalance(prev => prev + amount);
  };

  const startMining = () => {
    const now = Date.now();
    const oneHour = 60 * 60 * 1000; // 1 hour in milliseconds
    const endTime = now + oneHour;
    
    setIsMining(true);
    setMiningStartTime(now);
    setMiningEndTime(endTime);
    setMiningSession({
      totalEarned: 0,
      miningTime: 0,
      currentRate: 0.0001,
      hashRate: 0.5
    });
  };

  const stopMining = () => {
    // Add current session earnings to balance
    const currentEarnings = miningSession.totalEarned;
    setBalance(prev => prev + currentEarnings);
    
    // Add to mining history if session was active
    if (user && miningStartTime && miningEndTime && currentEarnings > 0) {
      addMiningSessionToHistory({
        startTime: miningStartTime,
        endTime: Date.now(),
        duration: Math.floor((Date.now() - miningStartTime) / 1000),
        earnings: currentEarnings,
        status: 'completed',
        hashRate: miningSession.hashRate,
        miningRate: miningSession.currentRate
      });
    }
    
    setIsMining(false);
    setMiningStartTime(null);
    setMiningEndTime(null);
    setMiningSession({
      totalEarned: 0,
      miningTime: 0,
      currentRate: 0.0001,
      hashRate: 0.5
    });
  };

  const upgradeToPremium = () => {
    if (user) {
      setUser(prev => ({ ...prev, isPremium: true }));
      
      // Update user in stored users list
      const users = getAllUsers();
      const updatedUsers = users.map(u => 
        u.id === user.id ? { ...u, isPremium: true } : u
      );
      saveAllUsers(updatedUsers);
    }
  };

  const getMiningProgress = () => {
    if (!isMining || !miningStartTime || !miningEndTime) {
      return 0;
    }
    const now = Date.now();
    const totalDuration = miningEndTime - miningStartTime;
    const elapsed = now - miningStartTime;
    return Math.min((elapsed / totalDuration) * 100, 100);
  };

  const getRemainingTime = () => {
    if (!isMining || !miningEndTime) {
      return 0;
    }
    const now = Date.now();
    const remaining = Math.max(0, miningEndTime - now);
    return Math.floor(remaining / 1000); // Return seconds
  };

  const getMiningHistory = () => {
    if (!user) return [];
    const historyKey = `crypto_${user.id}_miningHistory`;
    const savedHistory = localStorage.getItem(historyKey);
    return savedHistory ? JSON.parse(savedHistory) : [];
  };

  // Enhanced function to add mining session to history
  const addMiningSessionToHistory = (sessionData) => {
    if (!user) return;
    
    const historyKey = `crypto_${user.id}_miningHistory`;
    const savedHistory = localStorage.getItem(historyKey);
    const history = savedHistory ? JSON.parse(savedHistory) : [];
    
    const newSession = {
      id: Date.now(),
      startTime: sessionData.startTime,
      endTime: sessionData.endTime,
      duration: sessionData.duration,
      earnings: sessionData.earnings,
      status: sessionData.status || 'completed',
      date: new Date().toISOString(),
      hashRate: sessionData.hashRate || 0.5,
      miningRate: sessionData.miningRate || 0.0001
    };
    
    const updatedHistory = [newSession, ...history];
    localStorage.setItem(historyKey, JSON.stringify(updatedHistory));
    
    // Dispatch event to notify components about new history entry
    const event = new CustomEvent('miningHistoryUpdated', { 
      detail: { 
        userId: user.id, 
        newSession,
        totalHistory: updatedHistory 
      } 
    });
    window.dispatchEvent(event);
    
    return updatedHistory;
  };

  // Check daily login and achievements when user logs in
  useEffect(() => {
    if (user) {
      // This will be handled by AchievementContext
      // We'll trigger it here to ensure it runs after user is set
      const event = new CustomEvent('userLogin', { detail: { userId: user.id } });
      window.dispatchEvent(event);
    }
  }, [user]);

  const value = {
    user,
    loading,
    balance,
    isMining,
    miningSession,
    miningStartTime,
    miningEndTime,
    login,
    register,
    logout,
    updateBalance,
    startMining,
    stopMining,
    upgradeToPremium,
    getMiningProgress,
    getRemainingTime,
    getMiningHistory,
    addMiningSessionToHistory
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 