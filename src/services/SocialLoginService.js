// Social Login Service for Google and Facebook Authentication
class SocialLoginService {
  constructor() {
    this.isInitialized = false;
    this.googleAuth = null;
    this.facebookAuth = null;
  }

  // Initialize social login providers
  async initialize() {
    if (this.isInitialized) return;

    try {
      // Initialize Google Sign-In
      if (window.gapi) {
        await new Promise((resolve) => {
          window.gapi.load('auth2', resolve);
        });
        
        this.googleAuth = await window.gapi.auth2.init({
          client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID || 'your-google-client-id'
        });
      }

      // Initialize Facebook SDK
      if (window.FB) {
        window.FB.init({
          appId: process.env.REACT_APP_FACEBOOK_APP_ID || 'your-facebook-app-id',
          cookie: true,
          xfbml: true,
          version: 'v18.0'
        });
        this.facebookAuth = window.FB;
      }

      this.isInitialized = true;
    } catch (error) {
      console.error('Failed to initialize social login:', error);
    }
  }

  // Google Sign-In
  async signInWithGoogle() {
    try {
      // Check if we have real OAuth credentials
      const clientId = process.env.REACT_APP_GOOGLE_CLIENT_ID;
      
      if (clientId && clientId !== 'your-google-client-id') {
        // Use real OAuth
        const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
          `client_id=${clientId}&` +
          `redirect_uri=${encodeURIComponent(window.location.origin + '/oauth/callback')}&` +
          `response_type=code&` +
          `scope=${encodeURIComponent('email profile')}&` +
          `access_type=offline&` +
          `prompt=consent`;

        window.location.href = googleAuthUrl;
        
        return {
          success: true,
          message: 'Redirecting to Google...'
        };
      } else {
        // Demo mode - simulate OAuth redirect
        return this.simulateOAuthRedirect('google');
      }
    } catch (error) {
      console.error('Google Sign-In error:', error);
      return {
        success: false,
        error: this.getErrorMessage(error, 'Google')
      };
    }
  }

  // Facebook Sign-In
  async signInWithFacebook() {
    try {
      // Check if we have real OAuth credentials
      const appId = process.env.REACT_APP_FACEBOOK_APP_ID;
      
      if (appId && appId !== 'your-facebook-app-id') {
        // Use real OAuth
        const facebookAuthUrl = `https://www.facebook.com/v18.0/dialog/oauth?` +
          `client_id=${appId}&` +
          `redirect_uri=${encodeURIComponent(window.location.origin + '/oauth/callback')}&` +
          `response_type=code&` +
          `scope=${encodeURIComponent('email public_profile')}&` +
          `state=${encodeURIComponent('facebook_login')}`;

        window.location.href = facebookAuthUrl;
        
        return {
          success: true,
          message: 'Redirecting to Facebook...'
        };
      } else {
        // Demo mode - simulate OAuth redirect
        return this.simulateOAuthRedirect('facebook');
      }
    } catch (error) {
      console.error('Facebook Sign-In error:', error);
      return {
        success: false,
        error: this.getErrorMessage(error, 'Facebook')
      };
    }
  }



  // Simulate OAuth redirect for demo purposes
  simulateOAuthRedirect(provider) {
    return new Promise((resolve) => {
      // Simulate network delay
      setTimeout(() => {
        const demoUsers = {
          google: {
            id: 'google_' + Date.now(),
            email: 'demo.google@gmail.com',
            name: 'Demo Google User',
            firstName: 'Demo',
            lastName: 'Google User',
            avatar: 'https://via.placeholder.com/150/4285f4/ffffff?text=G',
            provider: 'google'
          },
          facebook: {
            id: 'facebook_' + Date.now(),
            email: 'demo.facebook@example.com',
            name: 'Demo Facebook User',
            firstName: 'Demo',
            lastName: 'Facebook User',
            avatar: 'https://via.placeholder.com/150/1877f2/ffffff?text=F',
            provider: 'facebook'
          }
        };

        const user = demoUsers[provider];
        
        resolve({
          success: true,
          user: user,
          message: `Demo ${provider} login successful! This is a simulation.`
        });
      }, 1500); // 1.5 second delay to simulate real OAuth
    });
  }

  // Sign Out
  async signOut(provider) {
    try {
      if (provider === 'google' && this.googleAuth) {
        await this.googleAuth.signOut();
      } else if (provider === 'facebook' && this.facebookAuth) {
        this.facebookAuth.logout();
      }
      return { success: true };
    } catch (error) {
      console.error('Sign out error:', error);
      return { success: false, error: 'Failed to sign out' };
    }
  }

  // Get user-friendly error messages
  getErrorMessage(error, provider) {
    if (error.error === 'popup_closed_by_user') {
      return `${provider} login was cancelled`;
    } else if (error.error === 'access_denied') {
      return `${provider} login was denied`;
    } else if (error.error === 'immediate_failed') {
      return `${provider} login failed. Please try again.`;
    } else if (error.message?.includes('not available')) {
      return `${provider} login is not configured. Please use email/password instead.`;
    } else {
      return `${provider} login failed. Please try again or use email/password.`;
    }
  }

  // Check if social login is available
  isAvailable(provider) {
    if (provider === 'google') {
      return !!(window.gapi && this.googleAuth);
    } else if (provider === 'facebook') {
      return !!(window.FB && this.facebookAuth);
    }
    return false;
  }

  // Get provider status
  getProviderStatus() {
    return {
      google: this.isAvailable('google'),
      facebook: this.isAvailable('facebook')
    };
  }
}

// Create singleton instance
const socialLoginService = new SocialLoginService();

export default socialLoginService; 