import React from 'react';
import '../styles/Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <div className="logo">
            <span className="logo-icon">💪</span>
            <h1 className="logo-text">FitFinder</h1>
          </div>
          <p className="tagline">Discover Your Perfect Workout</p>
        </div>
        <nav className="nav">
          <a href="#home" className="nav-link active">Home</a>
          <a href="#classes" className="nav-link">Classes</a>
          <a href="#gyms" className="nav-link">Gyms</a>
          <a href="#about" className="nav-link">About</a>
          <button className="btn-primary">Sign In</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
