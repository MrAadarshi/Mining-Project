# Appwrite Database Setup Guide

## 🚀 Complete Setup Instructions

### Step 1: Create Database

1. **Go to your Appwrite Console**: https://cloud.appwrite.io/console
2. **Navigate to Databases** in the left sidebar
3. **Click "Create Database"**
4. **Database Name**: `Crypto Mining Database`
5. **Database ID**: `688c66db000ee7235917`
6. **Click "Create"**

### Step 2: Create Collections

#### Collection 1: Users
- **Collection Name**: `users`
- **Collection ID**: `users`
- **Permissions**: 
  - Read: `role:all`
  - Write: `role:all`
  - Update: `role:all`
  - Delete: `role:all`

**Attributes to add:**
```
username (string, required, array: false)
email (string, required, array: false)
balance (double, required, array: false, default: 0)
totalEarnings (double, required, array: false, default: 0)
miningSessions (integer, required, array: false, default: 0)
gamesWon (integer, required, array: false, default: 0)
referrals (integer, required, array: false, default: 0)
streak (integer, required, array: false, default: 1)
isPremium (boolean, required, array: false, default: false)
lastActive (string, required, array: false)
achievements (string, required, array: true, default: [])
referralCode (string, required, array: false)
referredBy (string, required, array: false)
```

#### Collection 2: Mining Sessions
- **Collection Name**: `mining_sessions`
- **Collection ID**: `mining_sessions`
- **Permissions**: 
  - Read: `role:all`
  - Write: `role:all`
  - Update: `role:all`
  - Delete: `role:all`

**Attributes to add:**
```
userId (string, required, array: false)
startTime (string, required, array: false)
endTime (string, required, array: false)
duration (integer, required, array: false, default: 0)
earnings (double, required, array: false, default: 0)
hashRate (double, required, array: false, default: 0.5)
status (string, required, array: false, default: "active")
```

#### Collection 3: Achievements
- **Collection Name**: `achievements`
- **Collection ID**: `achievements`
- **Permissions**: 
  - Read: `role:all`
  - Write: `role:all`
  - Update: `role:all`
  - Delete: `role:all`

**Attributes to add:**
```
userId (string, required, array: false)
achievementId (string, required, array: false)
unlockedAt (string, required, array: false)
claimed (boolean, required, array: false, default: false)
```

#### Collection 4: Competitions
- **Collection Name**: `competitions`
- **Collection ID**: `competitions`
- **Permissions**: 
  - Read: `role:all`
  - Write: `role:all`
  - Update: `role:all`
  - Delete: `role:all`

**Attributes to add:**
```
userId (string, required, array: false)
competitionId (string, required, array: false)
joinedAt (string, required, array: false)
score (integer, required, array: false, default: 0)
```

#### Collection 5: Leaderboard
- **Collection Name**: `leaderboard`
- **Collection ID**: `leaderboard`
- **Permissions**: 
  - Read: `role:all`
  - Write: `role:all`
  - Update: `role:all`
  - Delete: `role:all`

**Attributes to add:**
```
userId (string, required, array: false)
username (string, required, array: false)
balance (double, required, array: false)
totalEarnings (double, required, array: false)
miningSessions (integer, required, array: false)
gamesWon (integer, required, array: false)
referrals (integer, required, array: false)
streak (integer, required, array: false)
isPremium (boolean, required, array: false)
lastUpdated (string, required, array: false)
```

#### Collection 6: Transactions
- **Collection Name**: `transactions`
- **Collection ID**: `transactions`
- **Permissions**: 
  - Read: `role:all`
  - Write: `role:all`
  - Update: `role:all`
  - Delete: `role:all`

**Attributes to add:**
```
userId (string, required, array: false)
type (string, required, array: false)
amount (double, required, array: false)
description (string, required, array: false)
timestamp (string, required, array: false)
```

### Step 3: Create Indexes

#### Users Collection Indexes:
- `username` (attribute: username, type: key, orders: ASC)
- `email` (attribute: email, type: key, orders: ASC)
- `referralCode` (attribute: referralCode, type: key, orders: ASC)

#### Mining Sessions Collection Indexes:
- `userId` (attribute: userId, type: key, orders: ASC)
- `status` (attribute: status, type: key, orders: ASC)
- `startTime` (attribute: startTime, type: key, orders: DESC)

#### Leaderboard Collection Indexes:
- `totalEarnings` (attribute: totalEarnings, type: key, orders: DESC)
- `userId` (attribute: userId, type: key, orders: ASC)

#### Transactions Collection Indexes:
- `userId` (attribute: userId, type: key, orders: ASC)
- `timestamp` (attribute: timestamp, type: key, orders: DESC)

### Step 4: Configure Authentication

1. **Go to Authentication** in the left sidebar
2. **Enable Email/Password** authentication
3. **Set up email templates** (optional)
4. **Configure OAuth providers** (optional)

### Step 5: Set Up Storage (Optional)

1. **Go to Storage** in the left sidebar
2. **Create a new bucket** called `user-avatars`
3. **Set permissions** to allow authenticated users to read/write

### Step 6: Test the Setup

After completing the setup, the React app will automatically:
1. **Create user profiles** when users register
2. **Store mining sessions** in the database
3. **Update leaderboards** in real-time
4. **Track achievements** and competitions
5. **Migrate existing data** from localStorage

## 🔧 Troubleshooting

### Common Issues:

1. **Permission Denied**: Make sure collection permissions allow `role:all`
2. **Database Not Found**: Verify the database ID matches exactly
3. **Attribute Errors**: Ensure all required attributes are created
4. **Index Errors**: Create indexes after adding all attributes

### Testing:

1. **Register a new user** - Should create profile in database
2. **Start mining** - Should create mining session
3. **Check leaderboard** - Should show real-time updates
4. **View profile** - Should display user stats

## 🎯 Next Steps

After setup is complete:
1. **Update AuthContext** to use Appwrite authentication
2. **Migrate existing users** from localStorage
3. **Test all features** with real database
4. **Monitor performance** and optimize as needed

The setup will transform your app from localStorage-based to a professional, scalable platform! 🚀 