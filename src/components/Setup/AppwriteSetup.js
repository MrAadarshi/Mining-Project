import React, { useState } from 'react';
import appwriteService from '../../services/AppwriteService';
import './AppwriteSetup.css';

const AppwriteSetup = () => {
  const [setupStatus, setSetupStatus] = useState('');
  const [testStatus, setTestStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSetupDatabase = async () => {
    setIsLoading(true);
    setSetupStatus('Attempting to connect to Appwrite...');
    
    try {
      // Test the connection first
      const testResult = await appwriteService.testConnection();
      if (testResult.success) {
        setSetupStatus('✅ Database connection successful! Your Appwrite is ready to use.');
      } else {
        setSetupStatus('❌ Database connection failed. Please check your Appwrite configuration.');
      }
    } catch (error) {
      setSetupStatus(`❌ Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestDatabase = async () => {
    setIsLoading(true);
    setTestStatus('Testing database connection...');
    
    try {
      const testResult = await appwriteService.testConnection();
      if (testResult.success) {
        setTestStatus('✅ Database test completed successfully!');
      } else {
        setTestStatus('❌ Database test failed. Check console for details.');
      }
    } catch (error) {
      setTestStatus(`❌ Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="appwrite-setup">
      <div className="setup-container">
        <h1>🚀 Appwrite Database Setup</h1>
        <p>This will create the database and collections needed for your crypto mining app.</p>
        
        <div className="setup-actions">
          <button 
            className="setup-btn primary"
            onClick={handleSetupDatabase}
            disabled={isLoading}
          >
            {isLoading ? 'Connecting...' : 'Test Appwrite Connection'}
          </button>
          
          <button 
            className="setup-btn secondary"
            onClick={handleTestDatabase}
            disabled={isLoading}
          >
            {isLoading ? 'Testing...' : 'Test Connection'}
          </button>
        </div>
        
        <div className="status-section">
          {setupStatus && (
            <div className="status-message">
              <h3>Setup Status:</h3>
              <p>{setupStatus}</p>
            </div>
          )}
          
          {testStatus && (
            <div className="status-message">
              <h3>Test Status:</h3>
              <p>{testStatus}</p>
            </div>
          )}
        </div>
        
        <div className="setup-info">
          <h3>Current Configuration:</h3>
          <ul>
            <li>📊 Project ID: <code>688c66aa0019597ec2a9</code></li>
            <li>🌐 Endpoint: <code>https://nyc.cloud.appwrite.io/v1</code></li>
            <li>🗄️ Database ID: <code>688c66db000ee7235917</code></li>
          </ul>
          
          <h3>Required Collections:</h3>
          <ul>
            <li>👥 <code>users</code> - User profiles and stats</li>
            <li>⛏️ <code>mining_sessions</code> - Mining history</li>
            <li>🏆 <code>achievements</code> - User achievements</li>
            <li>🏁 <code>competitions</code> - Competition participation</li>
            <li>📈 <code>leaderboard</code> - Real-time rankings</li>
            <li>💰 <code>transactions</code> - Financial transactions</li>
          </ul>
        </div>
        
        <div className="next-steps">
          <h3>Next Steps:</h3>
          <ol>
            <li>Click "Test Connection" to verify your Appwrite setup</li>
            <li>If connection fails, create the database manually in Appwrite Console</li>
            <li>Create the required collections with <code>role:all</code> permissions</li>
            <li>Enable Email/Password authentication in Appwrite Auth settings</li>
            <li>Start using your app with Appwrite backend!</li>
          </ol>
          
          <div className="manual-setup">
            <h4>Manual Setup Required:</h4>
            <p>Since automatic setup requires server-side permissions, you'll need to create the database and collections manually in the Appwrite Console.</p>
            <a href="https://cloud.appwrite.io/console" target="_blank" rel="noopener noreferrer" className="setup-link">
              🔗 Go to Appwrite Console
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppwriteSetup; 