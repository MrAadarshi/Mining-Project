import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTimes, 
  faPlay, 
  faPause, 
  faVolumeUp, 
  faVolumeMute,
  faExternalLinkAlt
} from '@fortawesome/free-solid-svg-icons';
import './AdModal.css';

const AdModal = ({ isOpen, onClose, onAdComplete, adData }) => {
  const [timeLeft, setTimeLeft] = useState(30); // 30 seconds ad
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [adProgress, setAdProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setInterval(() => {
      if (!isPaused) {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            onAdComplete();
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, isPaused, onAdComplete]);

  useEffect(() => {
    if (isOpen) {
      setTimeLeft(30);
      setAdProgress(0);
      setIsPaused(false);
      setIsMuted(false);
    }
  }, [isOpen]);

  useEffect(() => {
    const progress = ((30 - timeLeft) / 30) * 100;
    setAdProgress(progress);
  }, [timeLeft]);

  const handleSkip = () => {
    if (timeLeft <= 5) { // Allow skip after 25 seconds
      onAdComplete();
    }
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <div className="ad-modal-overlay">
      <div className="ad-modal">
        {/* Ad Header */}
        <div className="ad-header">
          <div className="ad-info">
            <span className="ad-label">Advertisement</span>
            <span className="ad-sponsor">Sponsored Content</span>
          </div>
          <div className="ad-controls">
            <button 
              className="ad-control-btn"
              onClick={toggleMute}
              title={isMuted ? "Unmute" : "Mute"}
            >
              <FontAwesomeIcon icon={isMuted ? faVolumeMute : faVolumeUp} />
            </button>
            <button 
              className="ad-control-btn"
              onClick={togglePause}
              title={isPaused ? "Play" : "Pause"}
            >
              <FontAwesomeIcon icon={isPaused ? faPlay : faPause} />
            </button>
            <button 
              className="ad-close-btn"
              onClick={onClose}
              title="Close"
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>
          </div>
        </div>

        {/* Ad Content */}
        <div className="ad-content">
          <div className="ad-video-container">
            <div className="ad-placeholder">
              <div className="ad-placeholder-content">
                <div className="ad-logo">📺</div>
                <h3>Advertisement</h3>
                <p>Watch this ad to start mining and earn BTC!</p>
                <div className="ad-timer">
                  <span className="timer-text">Time remaining: {formatTime(timeLeft)}</span>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${adProgress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ad Footer */}
          <div className="ad-footer">
            <div className="ad-actions">
              {timeLeft <= 5 ? (
                <button 
                  className="skip-ad-btn"
                  onClick={handleSkip}
                >
                  Skip Ad
                </button>
              ) : (
                <span className="skip-timer">
                  Skip in {timeLeft - 5} seconds
                </span>
              )}
            </div>
            <div className="ad-reward">
              <span className="reward-text">Reward: +0.0001 BTC</span>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
};

export default AdModal; 