import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCoins, 
  faRocket, 
  faShieldAlt, 
  faChartLine,
  faPlay,
  faUsers,
  faGlobe,
  faTrophy
} from '@fortawesome/free-solid-svg-icons';
import './Home.css';

const Home = () => {
  const features = [
    {
      icon: faRocket,
      title: 'Fast Mining',
      description: 'Start mining cryptocurrency instantly with our optimized platform'
    },
    {
      icon: faShieldAlt,
      title: 'Secure & Safe',
      description: 'Your earnings and data are protected with enterprise-grade security'
    },
    {
      icon: faChartLine,
      title: 'Real-time Stats',
      description: 'Monitor your mining progress and earnings in real-time'
    },
    {
      icon: faCoins,
      title: 'Instant Rewards',
      description: 'Earn cryptocurrency rewards for every mining session'
    }
  ];

  const stats = [
    { icon: faUsers, value: '50K+', label: 'Active Miners' },
    { icon: faGlobe, value: '150+', label: 'Countries' },
    { icon: faTrophy, value: '$2M+', label: 'Total Rewards' },
    { icon: faCoins, value: '24/7', label: 'Mining Time' }
  ];

  const steps = [
    {
      number: '01',
      title: 'Create Account',
      description: 'Sign up for free and get your mining dashboard'
    },
    {
      number: '02',
      title: 'Start Mining',
      description: 'Click the mine button and watch your earnings grow'
    },
    {
      number: '03',
      title: 'Play Games',
      description: 'Earn extra rewards by playing our crypto games'
    },
    {
      number: '04',
      title: 'Withdraw',
      description: 'Cash out your earnings to your preferred wallet'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-particles">
            {[...Array(30)].map((_, i) => (
              <div key={i} className="hero-particle" style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}></div>
            ))}
          </div>
        </div>
        
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Mine Cryptocurrency
                <span className="gradient-text"> Effortlessly</span>
              </h1>
              <p className="hero-description">
                Join thousands of users earning cryptocurrency through our innovative 
                mining platform. Start your journey to financial freedom today.
              </p>
              <div className="hero-buttons">
                <Link to="/register" className="btn btn-primary btn-lg">
                  <FontAwesomeIcon icon={faRocket} />
                  Get Started Free
                </Link>
                <Link to="/login" className="btn btn-secondary btn-lg">
                  <FontAwesomeIcon icon={faPlay} />
                  Watch Demo
                </Link>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-card glass">
                <div className="mining-animation">
                  <div className="mining-circle">
                    <FontAwesomeIcon icon={faCoins} className="mining-icon" />
                  </div>
                  <div className="mining-particles">
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="mining-particle"></div>
                    ))}
                  </div>
                </div>
                <div className="hero-stats">
                  <div className="stat-item">
                    <span className="stat-value">0.0001</span>
                    <span className="stat-label">BTC/min</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">24/7</span>
                    <span className="stat-label">Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose CryptoMiner?</h2>
            <p>Experience the future of cryptocurrency mining with our cutting-edge platform</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="feature-icon">
                  <FontAwesomeIcon icon={feature.icon} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="stat-icon">
                  <FontAwesomeIcon icon={stat.icon} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Get started in minutes with our simple 4-step process</p>
          </div>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <div key={index} className="step-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="step-number">{step.number}</div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="step-arrow">
                    <FontAwesomeIcon icon={faPlay} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Mining?</h2>
            <p>Join thousands of users already earning cryptocurrency</p>
            <Link to="/register" className="btn btn-primary btn-lg">
              <FontAwesomeIcon icon={faRocket} />
              Start Mining Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 