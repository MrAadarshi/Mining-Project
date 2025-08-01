import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAchievements } from '../../context/AchievementContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faComments, 
  faUsers, 
  faHeart, 
  faShare, 
  faReply,
  faEdit,
  faTrash,
  faFlag,
  faStar,
  faCrown,
  faFire,
  faGift,
  faSmile,
  faImage,
  faPaperPlane
} from '@fortawesome/free-solid-svg-icons';
import './Community.css';

const Community = () => {
  const { user } = useAuth();
  const { userLevel, dailyStreak } = useAchievements();
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState([]);
  const [posts, setPosts] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'general' });
  const [showNewPostForm, setShowNewPostForm] = useState(false);
  const messagesEndRef = useRef(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  // Mock data
  const mockMessages = [
    {
      id: 1,
      userId: 'user1',
      username: 'CryptoKing',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CryptoKing',
      message: 'Just earned 0.001 BTC from mining! 🎉',
      timestamp: new Date(Date.now() - 300000),
      likes: 5,
      isPremium: true
    },
    {
      id: 2,
      userId: 'user2',
      username: 'MiningMaster',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MiningMaster',
      message: 'Anyone else having issues with the mining simulator game?',
      timestamp: new Date(Date.now() - 600000),
      likes: 3,
      isPremium: false
    },
    {
      id: 3,
      userId: 'user3',
      username: 'BlockchainPro',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=BlockchainPro',
      message: 'The new achievements system is amazing! Already unlocked 5 badges 🔥',
      timestamp: new Date(Date.now() - 900000),
      likes: 8,
      isPremium: true
    }
  ];

  const mockPosts = [
    {
      id: 1,
      userId: 'user1',
      username: 'CryptoKing',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CryptoKing',
      title: 'Best Mining Strategies for Beginners',
      content: 'I\'ve been mining for 3 months now and here are my top tips for new miners...',
      category: 'tips',
      timestamp: new Date(Date.now() - 3600000),
      likes: 12,
      replies: 8,
      views: 156,
      isPremium: true,
      isPinned: true
    },
    {
      id: 2,
      userId: 'user2',
      username: 'MiningMaster',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MiningMaster',
      title: 'Weekly Leaderboard Results',
      content: 'Congratulations to all the top miners this week! Here are the results...',
      category: 'news',
      timestamp: new Date(Date.now() - 7200000),
      likes: 15,
      replies: 12,
      views: 234,
      isPremium: false,
      isPinned: false
    },
    {
      id: 3,
      userId: 'user3',
      username: 'BlockchainPro',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=BlockchainPro',
      title: 'New Features Coming Soon',
      content: 'I heard from the developers that we\'re getting some exciting new features...',
      category: 'discussion',
      timestamp: new Date(Date.now() - 10800000),
      likes: 9,
      replies: 6,
      views: 89,
      isPremium: true,
      isPinned: false
    }
  ];

  const mockOnlineUsers = [
    { id: 'user1', username: 'CryptoKing', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CryptoKing', level: 15, isPremium: true },
    { id: 'user2', username: 'MiningMaster', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MiningMaster', level: 12, isPremium: false },
    { id: 'user3', username: 'BlockchainPro', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=BlockchainPro', level: 11, isPremium: true },
    { id: 'user4', username: 'BitcoinHunter', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=BitcoinHunter', level: 10, isPremium: false },
    { id: 'user5', username: 'CryptoMiner2024', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CryptoMiner2024', level: 9, isPremium: false }
  ];

  useEffect(() => {
    setMessages(mockMessages);
    setPosts(mockPosts);
    setOnlineUsers(mockOnlineUsers);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now(),
      userId: user.id,
      username: user.username,
      avatar: user.avatar,
      message: newMessage,
      timestamp: new Date(),
      likes: 0,
      isPremium: user.isPremium
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  const likeMessage = (messageId) => {
    setMessages(prev => 
      prev.map(msg => 
        msg.id === messageId 
          ? { ...msg, likes: msg.likes + 1 }
          : msg
      )
    );
  };

  const createPost = () => {
    if (!newPost.title.trim() || !newPost.content.trim()) return;

    const post = {
      id: Date.now(),
      userId: user.id,
      username: user.username,
      avatar: user.avatar,
      title: newPost.title,
      content: newPost.content,
      category: newPost.category,
      timestamp: new Date(),
      likes: 0,
      replies: 0,
      views: 0,
      isPremium: user.isPremium,
      isPinned: false
    };

    setPosts(prev => [post, ...prev]);
    setNewPost({ title: '', content: '', category: 'general' });
    setShowNewPostForm(false);
  };

  const likePost = (postId) => {
    setPosts(prev => 
      prev.map(post => 
        post.id === postId 
          ? { ...post, likes: post.likes + 1 }
          : post
      )
    );
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getCategoryColor = (category) => {
    const colors = {
      general: '#4CAF50',
      tips: '#2196F3',
      news: '#FF9800',
      discussion: '#9C27B0',
      help: '#F44336'
    };
    return colors[category] || colors.general;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      general: faComments,
      tips: faStar,
      news: faCrown,
      discussion: faUsers,
      help: faHeart
    };
    return icons[category] || icons.general;
  };

  return (
    <div className="community-page">
      <div className="container">
        {/* Header */}
        <div className="community-header">
          <h1 className="gradient-text">Community Hub</h1>
          <p>Connect with fellow miners, share strategies, and stay updated</p>
        </div>

        {/* Stats Overview */}
        <div className="community-stats">
          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faUsers} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{onlineUsers.length}</div>
              <div className="stat-label">Online Now</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faComments} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{messages.length}</div>
              <div className="stat-label">Messages Today</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faStar} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{posts.length}</div>
              <div className="stat-label">Active Posts</div>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon">
              <FontAwesomeIcon icon={faFire} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{dailyStreak}</div>
              <div className="stat-label">Day Streak</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="community-tabs">
          <button 
            className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <FontAwesomeIcon icon={faComments} />
            Live Chat
          </button>
          <button 
            className={`tab-btn ${activeTab === 'forum' ? 'active' : ''}`}
            onClick={() => setActiveTab('forum')}
          >
            <FontAwesomeIcon icon={faUsers} />
            Forum
          </button>
          <button 
            className={`tab-btn ${activeTab === 'online' ? 'active' : ''}`}
            onClick={() => setActiveTab('online')}
          >
            <FontAwesomeIcon icon={faUsers} />
            Online Users
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* Live Chat Tab */}
          {activeTab === 'chat' && (
            <div className="chat-tab">
              <div className="chat-container card">
                <div className="chat-header">
                  <h3>Live Chat</h3>
                  <div className="chat-info">
                    <span className="online-indicator"></span>
                    {onlineUsers.length} online
                  </div>
                </div>
                
                <div className="chat-messages">
                  {messages.map((message) => (
                    <div key={message.id} className="message-item">
                      <div className="message-avatar">
                        <img src={message.avatar} alt={message.username} />
                        {message.isPremium && (
                          <div className="premium-badge">
                            <FontAwesomeIcon icon={faCrown} />
                          </div>
                        )}
                      </div>
                      <div className="message-content">
                        <div className="message-header">
                          <span className="message-username">{message.username}</span>
                          <span className="message-time">{formatTime(message.timestamp)}</span>
                        </div>
                        <div className="message-text">{message.message}</div>
                        <div className="message-actions">
                          <button 
                            className="action-btn"
                            onClick={() => likeMessage(message.id)}
                          >
                            <FontAwesomeIcon icon={faHeart} />
                            {message.likes}
                          </button>
                          <button className="action-btn">
                            <FontAwesomeIcon icon={faReply} />
                            Reply
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                
                <div className="chat-input">
                  <div className="input-actions">
                    <button className="action-btn">
                      <FontAwesomeIcon icon={faSmile} />
                    </button>
                    <button className="action-btn">
                      <FontAwesomeIcon icon={faImage} />
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  />
                  <button className="send-btn" onClick={sendMessage}>
                    <FontAwesomeIcon icon={faPaperPlane} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Forum Tab */}
          {activeTab === 'forum' && (
            <div className="forum-tab">
              <div className="forum-header">
                <h3>Community Forum</h3>
                <button 
                  className="btn btn-primary"
                  onClick={() => setShowNewPostForm(true)}
                >
                  <FontAwesomeIcon icon={faEdit} />
                  New Post
                </button>
              </div>

              {showNewPostForm && (
                <div className="new-post-form card">
                  <h4>Create New Post</h4>
                  <div className="form-group">
                    <input
                      type="text"
                      placeholder="Post title..."
                      value={newPost.title}
                      onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  <div className="form-group">
                    <select
                      value={newPost.category}
                      onChange={(e) => setNewPost(prev => ({ ...prev, category: e.target.value }))}
                    >
                      <option value="general">General</option>
                      <option value="tips">Tips & Strategies</option>
                      <option value="news">News & Updates</option>
                      <option value="discussion">Discussion</option>
                      <option value="help">Help & Support</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <textarea
                      placeholder="Write your post content..."
                      value={newPost.content}
                      onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                      rows={4}
                    />
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-secondary" onClick={() => setShowNewPostForm(false)}>
                      Cancel
                    </button>
                    <button className="btn btn-primary" onClick={createPost}>
                      Post
                    </button>
                  </div>
                </div>
              )}

              <div className="posts-list">
                {posts.map((post) => (
                  <div key={post.id} className="post-item card">
                    <div className="post-header">
                      <div className="post-author">
                        <img src={post.avatar} alt={post.username} className="author-avatar" />
                        <div className="author-info">
                          <div className="author-name">
                            {post.username}
                            {post.isPremium && (
                              <span className="premium-badge">
                                <FontAwesomeIcon icon={faCrown} />
                              </span>
                            )}
                          </div>
                          <div className="post-meta">
                            {formatTime(post.timestamp)} • {post.views} views
                          </div>
                        </div>
                      </div>
                      <div className="post-category" style={{ backgroundColor: getCategoryColor(post.category) }}>
                        <FontAwesomeIcon icon={getCategoryIcon(post.category)} />
                        {post.category}
                      </div>
                    </div>
                    
                    <div className="post-content">
                      <h4 className="post-title">{post.title}</h4>
                      <p className="post-text">{post.content}</p>
                    </div>
                    
                    <div className="post-actions">
                      <button 
                        className="action-btn"
                        onClick={() => likePost(post.id)}
                      >
                        <FontAwesomeIcon icon={faHeart} />
                        {post.likes}
                      </button>
                      <button className="action-btn">
                        <FontAwesomeIcon icon={faReply} />
                        {post.replies} Replies
                      </button>
                      <button className="action-btn">
                        <FontAwesomeIcon icon={faShare} />
                        Share
                      </button>
                      {post.isPinned && (
                        <span className="pinned-badge">
                          <FontAwesomeIcon icon={faStar} />
                          Pinned
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Online Users Tab */}
          {activeTab === 'online' && (
            <div className="online-tab">
              <div className="online-users-list">
                {onlineUsers.map((onlineUser) => (
                  <div key={onlineUser.id} className="online-user-item card">
                    <div className="user-avatar">
                      <img src={onlineUser.avatar} alt={onlineUser.username} />
                      <div className="online-indicator"></div>
                      {onlineUser.isPremium && (
                        <div className="premium-badge">
                          <FontAwesomeIcon icon={faCrown} />
                        </div>
                      )}
                    </div>
                    <div className="user-info">
                      <div className="user-name">{onlineUser.username}</div>
                      <div className="user-level">Level {onlineUser.level}</div>
                    </div>
                                         <div className="user-actions">
                       <button className="action-btn message-btn">
                         <FontAwesomeIcon icon={faComments} />
                         Message
                       </button>
                       <button className="action-btn follow-btn">
                         <FontAwesomeIcon icon={faHeart} />
                         Follow
                       </button>
                     </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Community; 