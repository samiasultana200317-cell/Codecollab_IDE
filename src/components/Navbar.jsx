import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="nb-nav">
      <Link to="/" className="nb-logo">
        <span className="nb-bracket">&lt;/&gt;</span>CodeCollab<span className="nb-dot">.</span>
      </Link>

      <div className={`nb-links ${menuOpen ? 'nb-links-open' : ''}`}>
        <Link
          to="/"
          className={`nb-link ${isActive('/') ? 'nb-link-active' : ''}`}
          onClick={() => setMenuOpen(false)}
        >
          Home
        </Link>
        <Link
          to="/dashboard"
          className={`nb-link ${isActive('/dashboard') ? 'nb-link-active' : ''}`}
          onClick={() => setMenuOpen(false)}
        >
          Dashboard
        </Link>
        <Link
          to="/premium"
          className={`nb-link ${isActive('/premium') ? 'nb-link-active' : ''}`}
          onClick={() => setMenuOpen(false)}
        >
          Premium
        </Link>
        <Link
          to="/terms"
          className={`nb-link ${isActive('/terms') ? 'nb-link-active' : ''}`}
          onClick={() => setMenuOpen(false)}
        >
          Terms
        </Link>
      </div>

      <div className="nb-actions">
        {isActive('/login') ? (
          <Link to="/register" className="nb-btn-primary">Create account</Link>
        ) : isActive('/register') ? (
          <Link to="/login" className="nb-btn-ghost">Sign in</Link>
        ) : (
          <>
            <Link to="/login" className="nb-btn-ghost">Sign in</Link>
            <Link to="/register" className="nb-btn-primary">Get started</Link>
          </>
        )}
      </div>

      <button
        type="button"
        className="nb-hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? '✕' : '☰'}
      </button>
    </nav>
  );
}

export default Navbar;