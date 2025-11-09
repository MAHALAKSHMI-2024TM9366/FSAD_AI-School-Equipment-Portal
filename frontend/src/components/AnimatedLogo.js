import React from 'react';
import './AnimatedLogo.css';

const AnimatedLogo = () => {
  return (
    <div className="animated-logo">
      <div className="logo-container">
        <div className="logo-icon">
          <i className="fas fa-graduation-cap rotating-icon"></i>
          <div className="sparkle sparkle-1">✨</div>
          <div className="sparkle sparkle-2">⭐</div>
          <div className="sparkle sparkle-3">💫</div>
        </div>
        <div className="logo-text">
          <span className="school-text">School</span>
          <span className="equipment-text">Equipment</span>
          <span className="portal-text">Portal</span>
        </div>
      </div>
    </div>
  );
};

export default AnimatedLogo;
