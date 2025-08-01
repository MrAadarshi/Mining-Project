import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AchievementProvider } from './context/AchievementContext';
import './styles/global.css';

// Layout Components
import Navigation from './components/Layout/Navigation';
import LoadingSpinner from './components/Common/LoadingSpinner';

// Page Components
import Home from './components/Home/Home';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import MiningDashboard from './components/Mining/MiningDashboard';
import MiningHistory from './components/Mining/MiningHistory';
import EnhancedGames from './components/Games/EnhancedGames';
import Achievements from './components/Achievements/Achievements';
import Leaderboard from './components/Leaderboard/Leaderboard';
import Community from './components/Community/Community';
import Profile from './components/Profile/Profile';
import Payment from './components/Payment/Payment';
import AdminPanel from './components/Admin/AdminPanel';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  return user ? children : <Navigate to="/login" replace />;
};

// Admin Route Component
const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  // Check if user is admin (you can modify this logic)
  const isAdmin = user && (user.email === 'admin@crypto.com' || user.isAdmin);
  
  return isAdmin ? children : <Navigate to="/dashboard" replace />;
};

// Public Route Component (redirects to dashboard if logged in)
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  return user ? <Navigate to="/dashboard" replace /> : children;
};

const AppContent = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Router>
      <div className="app">
        {user && <Navigation />}
        <main className={user ? 'main-content' : ''}>
          <Routes>
            <Route path="/" element={
              user ? <Navigate to="/dashboard" replace /> : <Home />
            } />
            <Route path="/login" element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } />
            <Route path="/register" element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <MiningDashboard />
              </ProtectedRoute>
            } />
            <Route path="/history" element={
              <ProtectedRoute>
                <MiningHistory />
              </ProtectedRoute>
            } />
            <Route path="/games" element={
              <ProtectedRoute>
                <EnhancedGames />
              </ProtectedRoute>
            } />
            <Route path="/achievements" element={
              <ProtectedRoute>
                <Achievements />
              </ProtectedRoute>
            } />
            <Route path="/leaderboard" element={
              <ProtectedRoute>
                <Leaderboard />
              </ProtectedRoute>
            } />
            <Route path="/community" element={
              <ProtectedRoute>
                <Community />
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
            <Route path="/payment" element={
              <ProtectedRoute>
                <Payment />
              </ProtectedRoute>
            } />
            <Route path="/admin" element={
              <AdminRoute>
                <AdminPanel />
              </AdminRoute>
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AchievementProvider>
        <AppContent />
      </AchievementProvider>
    </AuthProvider>
  );
};

export default App; 