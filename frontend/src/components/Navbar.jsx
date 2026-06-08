import React from 'react';
import './Navbar.css';

// ⚡ FIXED: Switched to a named export to match App.jsx's import statement
export function Navbar({ onNavigate, currentView }) {
  return (
    <nav className="global-navbar-container">
      <div className="nav-brand-logo" onClick={() => onNavigate('hub')}>
        <span className="brand-gold-emblem">👑</span> GOLDEN GROUP
      </div>
      <div className="nav-links-cluster">
        <button className={`nav-link-node ${currentView === 'hub' ? 'active-node' : ''}`} onClick={() => onNavigate('hub')}>Home Hub</button>
        <button className={`nav-link-node ${currentView === 'lawn' ? 'active-node' : ''}`} onClick={() => onNavigate('lawn')}>Luxury Lawn</button>
        <button className={`nav-link-node ${currentView === 'restaurant' ? 'active-node' : ''}`} onClick={() => onNavigate('restaurant')}>Restaurant</button>
        <button className={`nav-link-node ${currentView === 'bar' ? 'active-node' : ''}`} onClick={() => onNavigate('bar')}>Private Vault</button>
      </div>
    </nav>
  );
}