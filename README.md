# CryptoMiner - Modern Cryptocurrency Mining Platform

A modern, professional cryptocurrency mining platform built with React.js, featuring a stunning dark theme design, interactive games, and comprehensive user management.

## 🚀 Features

### ✨ Modern Design
- **Dark Theme**: Sleek dark color scheme with vibrant accents
- **Glassmorphism**: Modern glass-like UI elements with backdrop blur
- **Responsive Design**: Mobile-first approach with perfect responsiveness
- **Smooth Animations**: CSS animations and transitions throughout
- **Typography**: Inter font family with proper hierarchy

### 🔐 Authentication System
- **User Registration**: Complete signup flow with validation
- **User Login**: Secure authentication with remember me
- **Social Login**: Google and Facebook integration ready
- **Password Strength**: Real-time password strength indicator
- **Form Validation**: Comprehensive client-side validation

### ⛏️ Mining Dashboard
- **Real-time Mining**: Live mining simulation with statistics
- **Mining Controls**: Start/stop mining with visual feedback
- **Statistics Display**: Current rate, total earned, mining time, hash rate
- **Premium Features**: Upgrade system with enhanced mining capabilities
- **Ad System**: Watch ads for bonus rewards

### 🎮 Interactive Games
- **Math Solver**: Solve math problems to earn crypto rewards
- **Crypto Dice**: Roll dice and reach target score
- **Puzzle Master**: Slide puzzle game with rewards
- **Crypto Quiz**: Test crypto knowledge for rewards
- **Game Modals**: Beautiful modal-based game interfaces

### 👤 User Profile
- **Profile Management**: Edit user information and settings
- **Statistics Overview**: Comprehensive user statistics
- **Account Settings**: Toggle notifications and security features
- **Premium Status**: Visual premium membership indicators

### 💰 Payment & Withdrawal
- **Multiple Payment Methods**: Bitcoin, Ethereum, PayPal
- **Withdrawal System**: Secure withdrawal with fee calculation
- **Transaction History**: Complete transaction log with status
- **Balance Management**: Real-time balance updates

### 📱 Responsive Navigation
- **Fixed Navigation**: Glassmorphism navigation bar
- **User Menu**: Dropdown with profile and logout options
- **Mobile Menu**: Hamburger menu for mobile devices
- **Balance Display**: Real-time balance in navigation

## 🎨 Design System

### Color Palette
- **Primary Background**: `#0f0f23` (Deep Space Black)
- **Secondary Background**: `#1a1a2e` (Dark Navy)
- **Card Background**: `#16213e` (Rich Blue)
- **Accent**: `#0f3460` (Deep Teal)
- **Highlight Primary**: `#e94560` (Vibrant Pink)
- **Highlight Secondary**: `#d63384` (Deep Pink)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800
- **Responsive**: Clamp-based font sizing

### Spacing System
- **Base Unit**: 8px grid system
- **Spacing Scale**: xs(4px), sm(8px), md(16px), lg(24px), xl(32px), xxl(48px)

## 🛠️ Technology Stack

- **Frontend**: React.js 18.2.0
- **Routing**: React Router DOM 6.3.0
- **Styling**: CSS with Custom Properties (CSS Variables)
- **Icons**: Font Awesome 6.1.1
- **State Management**: React Context API
- **Build Tool**: Create React App

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd crypto-mining-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── Login.js
│   │   ├── Register.js
│   │   └── Auth.css
│   ├── Common/
│   │   ├── LoadingSpinner.js
│   │   └── LoadingSpinner.css
│   ├── Games/
│   │   ├── Games.js
│   │   ├── MathSolverGame.js
│   │   └── Games.css
│   ├── Home/
│   │   ├── Home.js
│   │   └── Home.css
│   ├── Layout/
│   │   ├── Navigation.js
│   │   └── Navigation.css
│   ├── Mining/
│   │   ├── MiningDashboard.js
│   │   └── MiningDashboard.css
│   ├── Payment/
│   │   ├── Payment.js
│   │   └── Payment.css
│   └── Profile/
│       ├── Profile.js
│       └── Profile.css
├── context/
│   └── AuthContext.js
├── styles/
│   └── global.css
├── App.js
└── index.js
```

## 🎯 Key Components

### Authentication Context
- Manages user authentication state
- Handles login/logout functionality
- Stores user data and balance
- Provides mining state management

### Navigation Component
- Fixed top navigation with glassmorphism
- Responsive mobile menu
- User avatar and dropdown menu
- Real-time balance display

### Mining Dashboard
- Live mining simulation
- Real-time statistics updates
- Premium upgrade system
- Ad reward system

### Games System
- Multiple interactive games
- Modal-based game interfaces
- Reward system integration
- Score tracking and validation

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy automatically on push

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## 🎨 Customization

### Colors
Edit CSS variables in `src/styles/global.css`:
```css
:root {
  --bg-primary: #0f0f23;
  --highlight-primary: #e94560;
  /* ... other colors */
}
```

### Fonts
Change the Google Fonts import in `src/styles/global.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700;800&display=swap');
```

### Animations
Modify animation durations and easing in CSS variables:
```css
:root {
  --transition-fast: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-normal: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Design Inspiration**: Modern cryptocurrency platforms
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter)
- **Color Palette**: Carefully selected for accessibility and aesthetics

## 📞 Support

For support and questions, please open an issue in the GitHub repository.

---

**Built with ❤️ using React.js and modern web technologies** 