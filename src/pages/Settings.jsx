import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Settings.css';

function Settings() {
  const [name, setName] = useState('Samia Rahman');
  const [email] = useState('samia@bubt.edu.bd');
  const [role, setRole] = useState('Frontend Engineer');
  const [notifications, setNotifications] = useState({
    teamActivity: true,
    projectUpdates: true,
    productNews: false,
  });
  const [saved, setSaved] = useState(false);

  const toggleNotification = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    // TODO: persist to Firebase Firestore
    console.log('Saving settings:', { name, role, notifications });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="st-page">
      <aside className="st-sidebar">
        <Link to="/" className="st-logo">
          <span className="st-bracket">&lt;/&gt;</span>CodeCollab<span className="st-dot">.</span>
        </Link>

        <nav className="st-nav">
          <Link to="/dashboard" className="st-nav-item">
            <span className="st-nav-icon">▦</span> Dashboard
          </Link>
          <Link to="/ide" className="st-nav-item">
            <span className="st-nav-icon">{'{ }'}</span> Open IDE
          </Link>
          <Link to="/settings" className="st-nav-item st-active">
            <span className="st-nav-icon">⚙</span> Settings
          </Link>
          <Link to="/premium" className="st-nav-item">
            <span className="st-nav-icon">★</span> Premium
          </Link>
        </nav>

        <div className="st-sidebar-footer">
          <div className="st-user-chip">
            <div className="st-avatar">S</div>
            <div>
              <div className="st-user-name">Samia</div>
              <div className="st-user-role">Frontend Engineer</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="st-main">
        <header className="st-header">
          <div className="st-eyebrow">your account</div>
          <h1>Settings</h1>
        </header>

        <form className="st-form" onSubmit={handleSave}>
          <section className="st-section">
            <div className="st-section-head">
              <h2>Profile</h2>
              <p>Your name and role are visible to teammates inside shared projects.</p>
            </div>
            <div className="st-section-body">
              <label className="st-label" htmlFor="name">full name</label>
              <input
                id="name"
                type="text"
                className="st-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <label className="st-label" htmlFor="role">role on team</label>
              <select
                id="role"
                className="st-input"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option>Frontend Engineer</option>
                <option>Backend Engineer</option>
                <option>Database Engineer</option>
                <option>Team Lead</option>
              </select>
            </div>
          </section>

          <section className="st-section">
            <div className="st-section-head">
              <h2>Account & security</h2>
              <p>Manage your sign-in email and password.</p>
            </div>
            <div className="st-section-body">
              <label className="st-label" htmlFor="email">email</label>
              <div className="st-static-field">
                {email}
                <span className="st-badge">verified</span>
              </div>

              <Link to="/forgot-password" className="st-link-btn">
                Change password →
              </Link>
            </div>
          </section>

          <section className="st-section">
            <div className="st-section-head">
              <h2>Notifications</h2>
              <p>Choose what you want to hear about.</p>
            </div>
            <div className="st-section-body">
              <label className="st-toggle-row">
                <div>
                  <div className="st-toggle-title">Team activity</div>
                  <div className="st-toggle-sub">When teammates edit or join a project</div>
                </div>
                <input
                  type="checkbox"
                  checked={notifications.teamActivity}
                  onChange={() => toggleNotification('teamActivity')}
                />
              </label>

              <label className="st-toggle-row">
                <div>
                  <div className="st-toggle-title">Project updates</div>
                  <div className="st-toggle-sub">Comments, role changes, and file conflicts</div>
                </div>
                <input
                  type="checkbox"
                  checked={notifications.projectUpdates}
                  onChange={() => toggleNotification('projectUpdates')}
                />
              </label>

              <label className="st-toggle-row">
                <div>
                  <div className="st-toggle-title">Product news</div>
                  <div className="st-toggle-sub">New features and announcements</div>
                </div>
                <input
                  type="checkbox"
                  checked={notifications.productNews}
                  onChange={() => toggleNotification('productNews')}
                />
              </label>
            </div>
          </section>

          <div className="st-save-row">
            {saved && <span className="st-saved-msg">✓ Changes saved</span>}
            <button type="submit" className="st-save-btn">Save changes</button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default Settings;