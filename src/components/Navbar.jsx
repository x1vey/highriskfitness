import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar-container glass-panel">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <Dumbbell className="brand-icon" />
          <span className="brand-text">HIGH RISK FITNESS</span>
        </Link>
        <nav className="navbar-nav">
          <Link to="/" className="nav-link">System</Link>
          <Link to="/training" className="btn-primary nav-cta">Apply Now</Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
