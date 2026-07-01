import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const NAV_ITEMS = [
  { path: '/dashboard', icon: '▦', label: 'Dashboard' },
  { path: '/ide', icon: '{ }', label: 'Open IDE' },
  { path: '/settings', icon: '⚙', label: 'Settings' },
  { path: '/premium', icon: '★', label: 'Premium' },
];

function Sidebar({ userName = 'Samia', userRole = 'Frontend Engineer' }) {
  const location = useLocation();

  return (
    <aside className="sb-sidebar">
      <Link to="/" className="sb-logo">
        <span className="sb-bracket">&lt;/&gt;</span>CodeCollab<span className="sb-dot">.</span>
      </Link>

      <nav className="sb-nav">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sb-nav-item ${location.pathname === item.path ? 'sb-active' : ''}`}
          >
            <span className="sb-nav-icon">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="sb-footer">
        <div className="sb-user-chip">
          <div className="sb-avatar">{userName.charAt(0)}</div>
          <div>
            <div className="sb-user-name">{userName}</div>
            <div className="sb-user-role">{userRole}</div>
          </div>
        </div>
        <Link to="/login" className="sb-logout">Sign out</Link>
      </div>
    </aside>
  );
}

export default Sidebar;