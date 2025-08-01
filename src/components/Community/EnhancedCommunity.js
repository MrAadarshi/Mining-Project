import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUsers, 
  faComments, 
  faThumbsUp, 
  faShare, 
  faBookmark,
  faEdit,
  faTrash,
  faReply,
  faGift,
  faTrophy,
  faFire,
  faStar,
  faCrown,
  faRocket,
  faLightbulb,
  faQuestionCircle,
  faNewspaper
} from '@fortawesome/free-solid-svg-icons';
import './EnhancedCommunity.css';

const EnhancedCommunity = () => {
  const { user, balance } = useAuth();
  const [activeTab, setActiveTab] = useState('forums');
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'general' });
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  // Sample community data
  const samplePosts = [
    {
      id: 1,
      title: 'Best mining strategy for beginners?',
      content: 'Hey everyone! I just started mining and was wondering what the best strategy is for beginners. Any tips would be greatly appreciated!',
      author: 'CryptoNewbie',
      authorAvatar: '👤',
      category: 'mining',
      likes: 24,
      replies: 8,
      views: 156,
      timestamp: '2 hours ago',
      isPremium: false,
      tags: ['beginner', 'strategy', 'mining']
    },
    {
      id: 2,
      title: 'Just won 0.001 BTC from games! 🎮',
      content: 'Guys, I just won 0.001 BTC from the Crypto Puzzle game! The games here are actually fun and rewarding. Highly recommend trying them out!',
      author: 'GameMaster',
      authorAvatar: '🎮',
      category: 'gaming',
      likes: 42,
      replies: 12,
      views: 234,
      timestamp: '4 hours ago',
      isPremium: true,
      tags: ['gaming', 'rewards', 'fun']
    },
    {
      id: 3,
      title: 'Referral program is amazing!',
      content: 'I\'ve earned 0.005 BTC just from referrals this week. The tier system is really motivating. Anyone else having success with referrals?',
      author: 'ReferralKing',
      authorAvatar: '👑',
      category: 'referrals',
      likes: 67,
      replies: 15,
      views: 445,
      timestamp: '6 hours ago',
      isPremium: true,
      tags: ['referrals', 'earnings', 'tiers']
    },
    {
      id: 4,
      title: 'Daily challenges are addictive!',
      content: 'The daily challenges are keeping me engaged every day. Love the variety and the rewards are great. What\'s your favorite challenge?',
      author: 'ChallengeChamp',
      authorAvatar: '🏆',
      category: 'challenges',
      likes: 38,
      replies: 9,
      views: 189,
      timestamp: '8 hours ago',
      isPremium: false,
      tags: ['challenges', 'daily', 'engagement']
    }
  ];

  const categories = [
    { id: 'general', name: 'General Discussion', icon: faComments },
    { id: 'mining', name: 'Mining Tips', icon: faRocket },
    { id: 'gaming', name: 'Gaming', icon: faTrophy },
    { id: 'referrals', name: 'Referrals', icon: faUsers },
    { id: 'challenges', name: 'Daily Challenges', icon: faFire },
    { id: 'support', name: 'Support', icon: faQuestionCircle },
    { id: 'news', name: 'Crypto News', icon: faNewspaper },
    { id: 'ideas', name: 'Feature Ideas', icon: faLightbulb }
  ];

  const communityStats = {
    totalMembers: 15420,
    activeToday: 2341,
    totalPosts: 8923,
    totalReplies: 45678
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = () => {
    setPosts(samplePosts);
  };

  const handleCreatePost = () => {
    if (newPost.title.trim() && newPost.content.trim()) {
      const post = {
        id: Date.now(),
        title: newPost.title,
        content: newPost.content,
        author: user?.username || 'Anonymous',
        authorAvatar: user?.isPremium ? '👑' : '👤',
        category: newPost.category,
        likes: 0,
        replies: 0,
        views: 0,
        timestamp: 'Just now',
        isPremium: user?.isPremium || false,
        tags: []
      };
      
      setPosts([post, ...posts]);
      setNewPost({ title: '', content: '', category: 'general' });
      setShowCreatePost(false);
    }
  };

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const handleReply = (postId) => {
    setSelectedPost(posts.find(post => post.id === postId));
  };

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.icon : faComments;
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : 'General';
  };

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  return (
    <div className="enhanced-community">
      <div className="container">
        {/* Header */}
        <div className="community-header">
          <h1>👥 Enhanced Community</h1>
          <p>Connect with fellow miners, share strategies, and grow together!</p>
        </div>

        {/* Community Stats */}
        <div className="community-stats">
          <div className="stat-card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faUsers} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{formatNumber(communityStats.totalMembers)}</div>
              <div className="stat-label">Total Members</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faFire} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{formatNumber(communityStats.activeToday)}</div>
              <div className="stat-label">Active Today</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faComments} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{formatNumber(communityStats.totalPosts)}</div>
              <div className="stat-label">Total Posts</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faReply} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{formatNumber(communityStats.totalReplies)}</div>
              <div className="stat-label">Total Replies</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="community-tabs">
          <button 
            className={`tab-btn ${activeTab === 'forums' ? 'active' : ''}`}
            onClick={() => setActiveTab('forums')}
          >
            <FontAwesomeIcon icon={faComments} />
            Forums
          </button>
          
          <button 
            className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <FontAwesomeIcon icon={faUsers} />
            Live Chat
          </button>
          
          <button 
            className={`tab-btn ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => setActiveTab('events')}
          >
            <FontAwesomeIcon icon={faTrophy} />
            Events
          </button>
          
          <button 
            className={`tab-btn ${activeTab === 'help' ? 'active' : ''}`}
            onClick={() => setActiveTab('help')}
          >
            <FontAwesomeIcon icon={faQuestionCircle} />
            Help Center
          </button>
        </div>

        {/* Forums Section */}
        {activeTab === 'forums' && (
          <div className="forums-section">
            <div className="forums-header">
              <h2>💬 Community Forums</h2>
              <button 
                className="create-post-btn"
                onClick={() => setShowCreatePost(true)}
              >
                <FontAwesomeIcon icon={faEdit} />
                Create Post
              </button>
            </div>

            {/* Category Filter */}
            <div className="category-filter">
              <button className="category-btn active">All Categories</button>
              {categories.map(category => (
                <button key={category.id} className="category-btn">
                  <FontAwesomeIcon icon={category.icon} />
                  {category.name}
                </button>
              ))}
            </div>

            {/* Create Post Modal */}
            {showCreatePost && (
              <div className="create-post-modal">
                <div className="modal-content">
                  <div className="modal-header">
                    <h3>Create New Post</h3>
                    <button 
                      className="close-btn"
                      onClick={() => setShowCreatePost(false)}
                    >
                      ×
                    </button>
                  </div>
                  
                  <div className="modal-body">
                    <div className="form-group">
                      <label>Category</label>
                      <select 
                        value={newPost.category}
                        onChange={(e) => setNewPost({...newPost, category: e.target.value})}
                      >
                        {categories.map(category => (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label>Title</label>
                      <input 
                        type="text"
                        value={newPost.title}
                        onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                        placeholder="Enter post title..."
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Content</label>
                      <textarea 
                        value={newPost.content}
                        onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                        placeholder="Write your post content..."
                        rows={6}
                      />
                    </div>
                  </div>
                  
                  <div className="modal-footer">
                    <button 
                      className="cancel-btn"
                      onClick={() => setShowCreatePost(false)}
                    >
                      Cancel
                    </button>
                    <button 
                      className="submit-btn"
                      onClick={handleCreatePost}
                    >
                      Create Post
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Posts List */}
            <div className="posts-list">
              {posts.map(post => (
                <div key={post.id} className="post-card">
                  <div className="post-header">
                    <div className="post-author">
                      <div className="author-avatar">
                        {post.authorAvatar}
                        {post.isPremium && (
                          <span className="premium-badge">★</span>
                        )}
                      </div>
                      <div className="author-info">
                        <div className="author-name">{post.author}</div>
                        <div className="post-meta">
                          <span className="category">
                            <FontAwesomeIcon icon={getCategoryIcon(post.category)} />
                            {getCategoryName(post.category)}
                          </span>
                          <span className="timestamp">{post.timestamp}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="post-actions">
                      <button className="action-btn">
                        <FontAwesomeIcon icon={faBookmark} />
                      </button>
                      <button className="action-btn">
                        <FontAwesomeIcon icon={faShare} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="post-content">
                    <h3 className="post-title">{post.title}</h3>
                    <p className="post-text">{post.content}</p>
                    
                    {post.tags.length > 0 && (
                      <div className="post-tags">
                        {post.tags.map(tag => (
                          <span key={tag} className="tag">#{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="post-footer">
                    <div className="post-stats">
                      <button 
                        className="stat-btn"
                        onClick={() => handleLike(post.id)}
                      >
                        <FontAwesomeIcon icon={faThumbsUp} />
                        <span>{post.likes}</span>
                      </button>
                      
                      <button 
                        className="stat-btn"
                        onClick={() => handleReply(post.id)}
                      >
                        <FontAwesomeIcon icon={faReply} />
                        <span>{post.replies}</span>
                      </button>
                      
                      <div className="stat-btn">
                        <FontAwesomeIcon icon={faUsers} />
                        <span>{post.views} views</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Live Chat Section */}
        {activeTab === 'chat' && (
          <div className="chat-section">
            <h2>💬 Live Chat</h2>
            <div className="chat-container">
              <div className="chat-rooms">
                <div className="room active">
                  <FontAwesomeIcon icon={faUsers} />
                  <span>General Chat</span>
                  <span className="online-count">234 online</span>
                </div>
                <div className="room">
                  <FontAwesomeIcon icon={faRocket} />
                  <span>Mining Tips</span>
                  <span className="online-count">89 online</span>
                </div>
                <div className="room">
                  <FontAwesomeIcon icon={faTrophy} />
                  <span>Gaming</span>
                  <span className="online-count">156 online</span>
                </div>
              </div>
              
              <div className="chat-messages">
                <div className="messages-container">
                  <div className="message">
                    <div className="message-avatar">👤</div>
                    <div className="message-content">
                      <div className="message-header">
                        <span className="message-author">CryptoNewbie</span>
                        <span className="message-time">2:30 PM</span>
                      </div>
                      <div className="message-text">Hey everyone! Just started mining today!</div>
                    </div>
                  </div>
                  
                  <div className="message">
                    <div className="message-avatar">👑</div>
                    <div className="message-content">
                      <div className="message-header">
                        <span className="message-author">MiningMaster</span>
                        <span className="message-time">2:32 PM</span>
                      </div>
                      <div className="message-text">Welcome! Feel free to ask any questions!</div>
                    </div>
                  </div>
                </div>
                
                <div className="chat-input">
                  <input 
                    type="text" 
                    placeholder="Type your message..."
                    className="message-input"
                  />
                  <button className="send-btn">
                    <FontAwesomeIcon icon={faRocket} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Events Section */}
        {activeTab === 'events' && (
          <div className="events-section">
            <h2>🎉 Community Events</h2>
            <div className="events-grid">
              <div className="event-card">
                <div className="event-header">
                  <h3>Weekly Mining Competition</h3>
                  <span className="event-status active">Active</span>
                </div>
                <p>Compete with other miners for weekly prizes!</p>
                <div className="event-details">
                  <div className="event-prize">🏆 Prize: 0.01 BTC</div>
                  <div className="event-participants">👥 234 participants</div>
                  <div className="event-time">⏰ 2 days left</div>
                </div>
                <button className="join-event-btn">Join Event</button>
              </div>
              
              <div className="event-card">
                <div className="event-header">
                  <h3>Referral Challenge</h3>
                  <span className="event-status active">Active</span>
                </div>
                <p>Get the most referrals this month!</p>
                <div className="event-details">
                  <div className="event-prize">🏆 Prize: 0.015 BTC</div>
                  <div className="event-participants">👥 156 participants</div>
                  <div className="event-time">⏰ 5 days left</div>
                </div>
                <button className="join-event-btn">Join Event</button>
              </div>
            </div>
          </div>
        )}

        {/* Help Center Section */}
        {activeTab === 'help' && (
          <div className="help-section">
            <h2>❓ Help Center</h2>
            <div className="help-categories">
              <div className="help-category">
                <h3>Getting Started</h3>
                <ul>
                  <li>How to start mining</li>
                  <li>Understanding rewards</li>
                  <li>Account setup guide</li>
                </ul>
              </div>
              
              <div className="help-category">
                <h3>Mining</h3>
                <ul>
                  <li>Mining strategies</li>
                  <li>Session management</li>
                  <li>Reward calculations</li>
                </ul>
              </div>
              
              <div className="help-category">
                <h3>Games & Challenges</h3>
                <ul>
                  <li>How to play games</li>
                  <li>Daily challenges guide</li>
                  <li>Game rewards explained</li>
                </ul>
              </div>
              
              <div className="help-category">
                <h3>Referrals</h3>
                <ul>
                  <li>How referrals work</li>
                  <li>Tier system explained</li>
                  <li>Sharing your link</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnhancedCommunity; 