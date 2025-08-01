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
  faNewspaper,
  faEye,
  faTimes,
  faPaperPlane
} from '@fortawesome/free-solid-svg-icons';
import './EnhancedCommunity.css';

const EnhancedCommunity = () => {
  const { user, balance } = useAuth();
  const [activeTab, setActiveTab] = useState('forums');
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'general' });
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showPostModal, setShowPostModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [activeChatRoom, setActiveChatRoom] = useState('general');
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [selectedHelpTopic, setSelectedHelpTopic] = useState(null);
  const [chatInputFocused, setChatInputFocused] = useState(false);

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
      tags: ['beginner', 'strategy', 'mining'],
      repliesList: [
        { id: 1, author: 'MiningMaster', content: 'Start with short sessions and gradually increase!', timestamp: '1 hour ago' },
        { id: 2, author: 'CryptoPro', content: 'Focus on daily challenges for bonus rewards!', timestamp: '30 min ago' }
      ]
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
      tags: ['gaming', 'rewards', 'fun'],
      repliesList: [
        { id: 1, author: 'LuckyPlayer', content: 'Congrats! Which game was it?', timestamp: '3 hours ago' },
        { id: 2, author: 'GameMaster', content: 'Crypto Puzzle - highly recommend!', timestamp: '2 hours ago' }
      ]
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
      tags: ['referrals', 'earnings', 'tiers'],
      repliesList: [
        { id: 1, author: 'ReferralPro', content: 'Same here! Tier system is great!', timestamp: '5 hours ago' },
        { id: 2, author: 'NewUser', content: 'How do I start with referrals?', timestamp: '4 hours ago' }
      ]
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
      tags: ['challenges', 'daily', 'engagement'],
      repliesList: [
        { id: 1, author: 'DailyUser', content: 'Mining challenges are my favorite!', timestamp: '7 hours ago' },
        { id: 2, author: 'ChallengeChamp', content: 'Same! The rewards are amazing!', timestamp: '6 hours ago' }
      ]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Categories', icon: faComments },
    { id: 'general', name: 'General Discussion', icon: faComments },
    { id: 'mining', name: 'Mining Tips', icon: faRocket },
    { id: 'gaming', name: 'Gaming', icon: faTrophy },
    { id: 'referrals', name: 'Referrals', icon: faUsers },
    { id: 'challenges', name: 'Daily Challenges', icon: faFire },
    { id: 'support', name: 'Support', icon: faQuestionCircle },
    { id: 'news', name: 'Crypto News', icon: faNewspaper },
    { id: 'ideas', name: 'Feature Ideas', icon: faLightbulb }
  ];

  const chatRooms = [
    { id: 'general', name: 'General Chat', online: 234, icon: faUsers },
    { id: 'mining', name: 'Mining Tips', online: 89, icon: faRocket },
    { id: 'gaming', name: 'Gaming', online: 156, icon: faTrophy },
    { id: 'referrals', name: 'Referrals', online: 78, icon: faUsers }
  ];

  // Chat messages for each room
  const roomMessages = {
    general: [
      { id: 1, author: 'CryptoNewbie', avatar: '👤', content: 'Hey everyone! Just started mining today!', time: '2:30 PM' },
      { id: 2, author: 'MiningMaster', avatar: '👑', content: 'Welcome! Feel free to ask any questions!', time: '2:32 PM' },
      { id: 3, author: 'GameMaster', avatar: '🎮', content: 'Anyone playing the new games?', time: '2:35 PM' },
      { id: 4, author: 'ReferralKing', avatar: '👑', content: 'Referral rewards are amazing!', time: '2:40 PM' }
    ],
    mining: [
      { id: 1, author: 'MiningPro', avatar: '⚡', content: 'Best mining strategy: start with 30-minute sessions', time: '2:25 PM' },
      { id: 2, author: 'CryptoMiner', avatar: '🔧', content: 'Daily challenges give the best rewards!', time: '2:28 PM' },
      { id: 3, author: 'MiningMaster', avatar: '👑', content: 'Focus on consistency over long sessions', time: '2:30 PM' }
    ],
    gaming: [
      { id: 1, author: 'GameMaster', avatar: '🎮', content: 'Crypto Puzzle is my favorite game!', time: '2:20 PM' },
      { id: 2, author: 'LuckyPlayer', avatar: '🎯', content: 'Just won 0.0005 BTC from Lucky Dice!', time: '2:22 PM' },
      { id: 3, author: 'GamerPro', avatar: '🏆', content: 'The games here are actually profitable!', time: '2:25 PM' }
    ],
    referrals: [
      { id: 1, author: 'ReferralKing', avatar: '👑', content: 'Tier system is the best feature!', time: '2:15 PM' },
      { id: 2, author: 'ReferralPro', avatar: '📈', content: 'I\'ve earned 0.01 BTC from referrals this month', time: '2:18 PM' },
      { id: 3, author: 'NewReferrer', avatar: '🌟', content: 'How do I get more referrals?', time: '2:20 PM' }
    ]
  };

  const helpTopics = {
    'getting-started': {
      title: 'Getting Started',
      content: [
        'How to start mining: Click the "Start Mining" button on the dashboard',
        'Understanding rewards: You earn BTC for each mining session',
        'Account setup: Complete your profile to unlock all features'
      ]
    },
    'mining': {
      title: 'Mining Guide',
      content: [
        'Mining strategies: Start with short sessions and increase gradually',
        'Session management: You can pause and resume mining anytime',
        'Reward calculations: Rewards are based on session duration and hash rate'
      ]
    },
    'games-challenges': {
      title: 'Games & Challenges',
      content: [
        'How to play games: Click on any game in the Games section',
        'Daily challenges: Complete daily tasks for bonus rewards',
        'Game rewards: Win BTC by playing games and completing challenges'
      ]
    },
    'referrals': {
      title: 'Referral System',
      content: [
        'How referrals work: Share your unique referral link with friends',
        'Tier system: Earn more rewards as you reach higher tiers',
        'Sharing your link: Use social media or direct sharing options'
      ]
    }
  };

  const communityStats = {
    totalMembers: 15420,
    activeToday: 2341,
    totalPosts: 8923,
    totalReplies: 45678
  };

  useEffect(() => {
    loadPosts();
    loadChatMessages();
  }, []);

  // Update chat messages when room changes
  useEffect(() => {
    setChatMessages(roomMessages[activeChatRoom] || []);
  }, [activeChatRoom]);

  const loadPosts = () => {
    setPosts(samplePosts);
  };

  const loadChatMessages = () => {
    setChatMessages(roomMessages[activeChatRoom] || []);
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
        tags: [],
        repliesList: []
      };
      
      setPosts([post, ...posts]);
      setNewPost({ title: '', content: '', category: 'general' });
      setShowCreatePost(false);
      alert('Post created successfully!');
    } else {
      alert('Please fill in both title and content!');
    }
  };

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const handleReply = (postId) => {
    const post = posts.find(p => p.id === postId);
    setSelectedPost(post);
    setShowPostModal(true);
  };

  const handleViewPost = (postId) => {
    const post = posts.find(p => p.id === postId);
    setSelectedPost(post);
    setShowPostModal(true);
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        author: user?.username || 'Anonymous',
        avatar: user?.isPremium ? '👑' : '👤',
        content: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      // Add message to current room
      const updatedMessages = [...chatMessages, message];
      setChatMessages(updatedMessages);
      
      // Update room messages
      roomMessages[activeChatRoom] = updatedMessages;
      
      setNewMessage('');
      
      // Auto-scroll to bottom after sending message
      setTimeout(() => {
        const messagesContainer = document.querySelector('.messages-container');
        if (messagesContainer) {
          messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
      }, 100);
    }
  };

  const handleChatRoomChange = (roomId) => {
    setActiveChatRoom(roomId);
    setChatMessages(roomMessages[roomId] || []);
    
    // Auto-scroll to bottom when changing rooms
    setTimeout(() => {
      const messagesContainer = document.querySelector('.messages-container');
      if (messagesContainer) {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
      }
    }, 100);
  };

  const handleJoinEvent = (eventId) => {
    alert(`Joined event ${eventId}! You will be notified when it starts.`);
  };

  const handleHelpTopic = (topicId) => {
    setSelectedHelpTopic(helpTopics[topicId]);
    setShowHelpModal(true);
  };

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.icon : faComments;
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : 'General';
  };

  const getFilteredPosts = () => {
    if (selectedCategory === 'all') return posts;
    return posts.filter(post => post.category === selectedCategory);
  };

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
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
              {categories.map(category => (
                <button 
                  key={category.id} 
                  className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                >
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
                      <FontAwesomeIcon icon={faTimes} />
                    </button>
                  </div>
                  
                  <div className="modal-body">
                    <div className="form-group">
                      <label>Category</label>
                      <select 
                        value={newPost.category}
                        onChange={(e) => setNewPost({...newPost, category: e.target.value})}
                      >
                        {categories.filter(cat => cat.id !== 'all').map(category => (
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
              {getFilteredPosts().map(post => (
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
                      <button className="action-btn" title="Bookmark">
                        <FontAwesomeIcon icon={faBookmark} />
                      </button>
                      <button className="action-btn" title="Share">
                        <FontAwesomeIcon icon={faShare} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="post-content">
                    <h3 className="post-title" onClick={() => handleViewPost(post.id)} style={{cursor: 'pointer'}}>
                      {post.title}
                    </h3>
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
                        title="Like"
                      >
                        <FontAwesomeIcon icon={faThumbsUp} />
                        <span>{post.likes}</span>
                      </button>
                      
                      <button 
                        className="stat-btn"
                        onClick={() => handleReply(post.id)}
                        title="Reply"
                      >
                        <FontAwesomeIcon icon={faReply} />
                        <span>{post.replies}</span>
                      </button>
                      
                      <div className="stat-btn" title="Views">
                        <FontAwesomeIcon icon={faEye} />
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
                {chatRooms.map(room => (
                  <div 
                    key={room.id}
                    className={`room ${activeChatRoom === room.id ? 'active' : ''}`}
                    onClick={() => handleChatRoomChange(room.id)}
                  >
                    <FontAwesomeIcon icon={room.icon} />
                    <span>{room.name}</span>
                    <span className="online-count">{room.online} online</span>
                  </div>
                ))}
              </div>
              
              <div className="chat-messages">
                <div className="chat-header">
                  <h3>{chatRooms.find(r => r.id === activeChatRoom)?.name}</h3>
                  <span className="room-status">
                    {chatRooms.find(r => r.id === activeChatRoom)?.online} online
                  </span>
                </div>
                
                <div className="messages-container">
                  {chatMessages.length > 0 ? (
                    chatMessages.map(message => (
                      <div key={message.id} className={`message ${message.author === (user?.username || 'Anonymous') ? 'own-message' : ''}`}>
                        <div className="message-avatar">{message.avatar}</div>
                        <div className="message-content">
                          <div className="message-header">
                            <span className="message-author">{message.author}</span>
                            <span className="message-time">{message.time}</span>
                          </div>
                          <div className="message-text">{message.content}</div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="no-messages">
                      <p>No messages yet. Start the conversation!</p>
                    </div>
                  )}
                </div>
                
                <div className="chat-input">
                  <input 
                    type="text" 
                    placeholder="Type your message..."
                    className="message-input"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    onFocus={() => setChatInputFocused(true)}
                    onBlur={() => setChatInputFocused(false)}
                  />
                  <button 
                    className={`send-btn ${newMessage.trim() ? 'active' : ''}`} 
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                  >
                    <FontAwesomeIcon icon={faPaperPlane} />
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
                <button className="join-event-btn" onClick={() => handleJoinEvent(1)}>
                  Join Event
                </button>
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
                <button className="join-event-btn" onClick={() => handleJoinEvent(2)}>
                  Join Event
                </button>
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
                  <li onClick={() => handleHelpTopic('getting-started')}>How to start mining</li>
                  <li onClick={() => handleHelpTopic('getting-started')}>Understanding rewards</li>
                  <li onClick={() => handleHelpTopic('getting-started')}>Account setup guide</li>
                </ul>
              </div>
              
              <div className="help-category">
                <h3>Mining</h3>
                <ul>
                  <li onClick={() => handleHelpTopic('mining')}>Mining strategies</li>
                  <li onClick={() => handleHelpTopic('mining')}>Session management</li>
                  <li onClick={() => handleHelpTopic('mining')}>Reward calculations</li>
                </ul>
              </div>
              
              <div className="help-category">
                <h3>Games & Challenges</h3>
                <ul>
                  <li onClick={() => handleHelpTopic('games-challenges')}>How to play games</li>
                  <li onClick={() => handleHelpTopic('games-challenges')}>Daily challenges guide</li>
                  <li onClick={() => handleHelpTopic('games-challenges')}>Game rewards explained</li>
                </ul>
              </div>
              
              <div className="help-category">
                <h3>Referrals</h3>
                <ul>
                  <li onClick={() => handleHelpTopic('referrals')}>How referrals work</li>
                  <li onClick={() => handleHelpTopic('referrals')}>Tier system explained</li>
                  <li onClick={() => handleHelpTopic('referrals')}>Sharing your link</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Post Detail Modal */}
        {showPostModal && selectedPost && (
          <div className="create-post-modal">
            <div className="modal-content">
              <div className="modal-header">
                <h3>{selectedPost.title}</h3>
                <button 
                  className="close-btn"
                  onClick={() => setShowPostModal(false)}
                >
                  <FontAwesomeIcon icon={faTimes} />
                </button>
              </div>
              
              <div className="modal-body">
                <div className="post-detail">
                  <div className="post-author">
                    <div className="author-avatar">
                      {selectedPost.authorAvatar}
                      {selectedPost.isPremium && (
                        <span className="premium-badge">★</span>
                      )}
                    </div>
                    <div className="author-info">
                      <div className="author-name">{selectedPost.author}</div>
                      <div className="post-meta">
                        <span className="category">
                          <FontAwesomeIcon icon={getCategoryIcon(selectedPost.category)} />
                          {getCategoryName(selectedPost.category)}
                        </span>
                        <span className="timestamp">{selectedPost.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="post-content">
                    <p>{selectedPost.content}</p>
                  </div>
                  
                  <div className="post-stats">
                    <span>👍 {selectedPost.likes}</span>
                    <span>💬 {selectedPost.replies}</span>
                    <span>👁️ {selectedPost.views} views</span>
                  </div>
                  
                  <div className="replies-section">
                    <h4>Replies ({selectedPost.repliesList.length})</h4>
                    {selectedPost.repliesList.map(reply => (
                      <div key={reply.id} className="reply-item">
                        <div className="reply-author">{reply.author}</div>
                        <div className="reply-content">{reply.content}</div>
                        <div className="reply-time">{reply.timestamp}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Help Topic Modal */}
        {showHelpModal && selectedHelpTopic && (
          <div className="create-post-modal">
            <div className="modal-content">
              <div className="modal-header">
                <h3>{selectedHelpTopic.title}</h3>
                <button 
                  className="close-btn"
                  onClick={() => setShowHelpModal(false)}
                >
                  <FontAwesomeIcon icon={faTimes} />
                </button>
              </div>
              
              <div className="modal-body">
                <div className="help-content">
                  {selectedHelpTopic.content.map((item, index) => (
                    <div key={index} className="help-item">
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnhancedCommunity; 