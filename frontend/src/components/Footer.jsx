import React from 'react';
import './Footer.css';

// ⚡ FIXED: Switched to a named export to resolve the Uncaught SyntaxError
export function Footer() {
  return (
    <footer className="global-footer-container">
      <div className="footer-gold-divider"></div>
      <p>© 2026 Golden Group of Warora Assets Inc. All Rights Reserved.</p>
    </footer>
  );
}