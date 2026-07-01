import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <div className="nf-page">
      <Link to="/" className="nf-logo">
        <span className="nf-bracket">&lt;/&gt;</span>CodeCollab<span className="nf-dot">.</span>
      </Link>

      <div className="nf-container">
        <div className="nf-terminal">
          <div className="nf-terminal-titlebar">
            <div className="nf-dots"><span /><span /><span /></div>
            <div className="nf-filename">shell — error.sh</div>
            <div style={{ width: 50 }} />
          </div>
          <div className="nf-terminal-body">
            <div className="nf-line"><span className="nf-prompt">$</span> GET /this-page</div>
            <div className="nf-line nf-err">Error 404: Route not found</div>
            <div className="nf-line nf-dim">Traceback: page does not exist in this workspace</div>
            <div className="nf-line nf-dim">Suggestion: navigate to a valid route<span className="nf-blink">_</span></div>
          </div>
        </div>

        <h1 className="nf-code">404</h1>
        <p className="nf-title">This page doesn't exist.</p>
        <p className="nf-sub">The route you're looking for isn't part of this workspace — it may have been moved or mistyped.</p>

        <div className="nf-actions">
          <Link to="/" className="nf-btn-primary">Go to homepage</Link>
          <Link to="/dashboard" className="nf-btn-secondary">Open Dashboard</Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;