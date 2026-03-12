import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>HIGH RISK FITNESS</h3>
            <p>Built for Men Who Lead. No fluff. No gimmicks.</p>
          </div>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">DMCA</a>
            <a href="#">Full Disclosure</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Copyright &copy; 2026 High Risk Fitness LLC. All rights reserved.</p>
          <p className="footer-address">20450 East Ocotillo Road Apt 101, Queen Creek, AZ 85142</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
