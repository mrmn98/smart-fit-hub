import React from 'react';
import './Logo.css';

const Logo: React.FC = () => {
  return (
    <div className="logo-container">
      <div className="logo">
        <span className="logo-s">S</span>
        <div className="logo-text">
          <span className="smart">Smart</span>
          <span className="fit-hub">Fit Hub</span>
        </div>
      </div>
    </div>
  );
};

export default Logo;