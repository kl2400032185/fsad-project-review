import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand & Tagline */}
          <div className="footer-brand">
            <h2 className="logo" style={{ color: '#fff', marginBottom: '10px' }}>Way2Stay</h2>
            <p className="tagline">Way2Stay – Your Home Away From Home</p>
            <p style={{ marginTop: '10px', fontSize: '0.9rem', opacity: 0.8 }}>
              Stay Local. Travel Better.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/explore">Explore</Link></li>
              <li><Link to="/homestays">Homestays</Link></li>
              <li><Link to="/attractions">Local Attractions</Link></li>
              <li><Link to="/register">Join Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>Email: <a href="mailto:support@way2stay.com">support@way2stay.com</a></p>
            <p>Phone: +91 98765 43210</p>
            <div style={{ marginTop: '15px' }}>
              <p>24/7 Customer Support</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Way2Stay. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;