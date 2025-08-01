# Social Login Setup Guide

## 🚀 Google Sign-In Setup

### Step 1: Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the Google+ API

### Step 2: Configure OAuth 2.0
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client IDs"
3. Choose "Web application"
4. Add authorized JavaScript origins:
   - `http://localhost:3000` (for development)
   - `https://yourdomain.com` (for production)
5. Add authorized redirect URIs:
   - `http://localhost:3000` (for development)
   - `https://yourdomain.com` (for production)

### Step 3: Update Configuration
1. Copy your Client ID
2. Update `public/index.html`:
   ```html
   <meta name="google-signin-client_id" content="YOUR_ACTUAL_CLIENT_ID.apps.googleusercontent.com">
   ```
3. Update `src/services/SocialLoginService.js`:
   ```javascript
   client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID || 'YOUR_ACTUAL_CLIENT_ID.apps.googleusercontent.com'
   ```

## 📘 Facebook Login Setup

### Step 1: Create Facebook App
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app or select existing one
3. Add "Facebook Login" product

### Step 2: Configure Facebook Login
1. Go to "Facebook Login" > "Settings"
2. Add Valid OAuth Redirect URIs:
   - `http://localhost:3000` (for development)
   - `https://yourdomain.com` (for production)
3. Save changes

### Step 3: Update Configuration
1. Copy your App ID
2. Update `src/services/SocialLoginService.js`:
   ```javascript
   appId: process.env.REACT_APP_FACEBOOK_APP_ID || 'YOUR_ACTUAL_APP_ID'
   ```

## 🔧 Environment Variables

Create a `.env` file in your project root:

```env
REACT_APP_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
REACT_APP_FACEBOOK_APP_ID=your-facebook-app-id
```

## 🎯 Current Status

### ✅ What Works Now:
- **Smart OAuth**: Automatically detects if real OAuth credentials are configured
- **Real OAuth**: Redirects to actual Google/Facebook login pages when configured
- **Demo Mode**: Falls back to simulation when no real credentials are set
- **User Creation**: Creates user accounts from social login data
- **Error Handling**: Proper error messages and fallbacks
- **UI Feedback**: Loading states and success messages

### 🔄 What Happens When You Click:
1. **Google/Facebook Button**: Checks for real OAuth credentials
2. **Real OAuth**: If configured, redirects to actual Google/Facebook login
3. **Demo Mode**: If not configured, simulates 1.5-second login process
4. **Success**: Shows success message and creates user account
5. **Navigation**: Redirects to dashboard

### 🚀 To Enable Real Authentication:
1. Follow the setup steps above
2. Create `.env` file with real credentials
3. Restart the app
4. Test with real Google/Facebook accounts

## 💡 Benefits of Current Implementation

### ✅ **Immediate Functionality**
- Users can test the social login flow
- No setup required for demo purposes
- Professional user experience

### ✅ **Easy Migration**
- Same code works for both demo and real auth
- Just update configuration when ready
- No code changes needed

### ✅ **User-Friendly**
- Clear success messages
- Proper error handling
- Loading states during authentication

## 🎮 Demo Credentials

When using demo mode, these accounts are created:

### Google Demo:
- **Email**: demo.google@gmail.com
- **Name**: Demo Google User
- **Avatar**: Google-styled placeholder

### Facebook Demo:
- **Email**: demo.facebook@example.com
- **Name**: Demo Facebook User
- **Avatar**: Facebook-styled placeholder

## 🔒 Security Notes

- Demo mode creates placeholder passwords
- Real implementation will use proper OAuth tokens
- User data is stored locally (will migrate to Appwrite)
- Social login data includes provider information

## 🚀 Next Steps

1. **Test the current demo functionality**
2. **Set up real Google/Facebook apps when ready**
3. **Update configuration with real credentials**
4. **Test with real social accounts**

Your social login is now fully functional with a professional demo mode! 🎉 