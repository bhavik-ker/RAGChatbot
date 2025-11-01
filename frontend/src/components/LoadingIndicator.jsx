import React, { useState, useEffect } from 'react';

/**
 * LoadingIndicator Component
 * Shows enhanced typing animation while bot is thinking
 */
const LoadingIndicator = ({ stage = 'thinking' }) => {
  const [currentStage, setCurrentStage] = useState(0);
  
  const stages = [
    { text: 'Reading your question...', icon: '👀', duration: 1000 },
    { text: 'Searching documents...', icon: '🔍', duration: 1500 },
    { text: 'Finding relevant information...', icon: '📚', duration: 2000 },
    { text: 'Generating response...', icon: '🤔', duration: 2500 },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStage((prev) => (prev + 1) % stages.length);
    }, 2000);

    return () => clearInterval(timer);
  }, [stages.length]);

  const currentInfo = stages[currentStage];

  return (
    <div className="message bot">
      <div className="message-content">
        <div className="loading-indicator">
          <div className="loading-header">
            <span className="loading-icon">{currentInfo.icon}</span>
            <span className="loading-text">{currentInfo.text}</span>
          </div>
          
          <div className="typing-animation">
            <div className="typing-dots">
              <span className="dot-1"></span>
              <span className="dot-2"></span>
              <span className="dot-3"></span>
            </div>
          </div>
          
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ 
                animationDuration: '2s',
                animationIterationCount: 'infinite'
              }}
            ></div>
          </div>
          
          <div className="loading-footer">
            <small>Powered by AI • Processing your Philippine History question</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingIndicator;
