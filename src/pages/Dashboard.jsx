import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const SAMPLE_PROJECTS = [
  { id: 1, name: 'CodeCollab IDE', lang: 'JavaScript', members: 3, updated: '2h ago', color: 'green' },
  { id: 2, name: 'DBMS Lab Assignment', lang: 'Python', members: 2, updated: '1d ago', color: 'blue' },
  { id: 3, name: 'Algorithms Practice', lang: 'C++', members: 1, updated: '4d ago', color: 'orange' },
];

const SAMPLE_TEAM = [
  { id: 1, name: 'Samia', role: 'Frontend', status: 'online', color: 'green' },
  { id: 2, name: 'Tariq', role: 'Backend', status: 'online', color: 'blue' },
  { id: 3, name: 'Nusrat', role: 'Database', status: 'away', color: 'orange' },
];

function Dashboard() {
  const [projects] = useState(SAMPLE_PROJECTS);

  return (
    <div className="db-page">
      <aside className="db-sidebar">
        <Link to="/" className="db-logo">
          <span className="db-bracket">&lt;/&gt;</span>CodeCollab<span className="db-dot">.</span>
        </Link>

        <nav className="db-nav">
          <Link to="/dashboard" className="db-nav-item db-active">
            <span className="db-nav-icon">▦</span> Dashboard
          </Link>
          <Link to="/ide" className="db-nav-item">
            <span className="db-nav-icon">{'{ }'}</span> Open IDE
          </Link>
          <Link to="/settings" className="db-nav-item">
            <span className="db-nav-icon">⚙</span> Settings
          </Link>
          <Link to="/premium" className="db-nav-item">
            <span className="db-nav-icon">★</span> Premium
          </Link>
        </nav>

        <div className="db-sidebar-footer">
          <div className="db-user-chip">
            <div className="db-avatar db-avatar-green">S</div>
            <div>
              <div className="db-user-name">Samia</div>
              <div className="db-user-role">Frontend Engineer</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="db-main">
        <header className="db-header">
          <div>
            <div className="db-eyebrow">your workspace</div>
            <h1>Good to see you, Samia</h1>
          </div>
          <button type="button" className="db-new-btn">+ New project</button>
        </header>

        <div className="db-content-grid">
          <section className="db-projects">
            <div className="db-section-title">
              <h2>Projects</h2>
              <span className="db-count">{projects.length}</span>
            </div>

            <div className="db-project-grid">
              {projects.map((p) => (
                <Link to="/ide" key={p.id} className="db-project-card">
                  <div className={`db-project-tag db-tag-${p.color}`}>{p.lang}</div>
                  <h3>{p.name}</h3>
                  <div className="db-project-meta">
                    <span>👥 {p.members} member{p.members > 1 ? 's' : ''}</span>
                    <span>{p.updated}</span>
                  </div>
                </Link>
              ))}

              <button type="button" className="db-project-card db-project-create">
                <span className="db-plus">+</span>
                <span>Start a new project</span>
              </button>
            </div>
          </section>

          <aside className="db-team-panel">
            <div className="db-section-title">
              <h2>Team activity</h2>
            </div>
            <div className="db-team-list">
              {SAMPLE_TEAM.map((member) => (
                <div className="db-team-row" key={member.id}>
                  <div className={`db-avatar db-avatar-${member.color}`}>
                    {member.name.charAt(0)}
                  </div>
                  <div className="db-team-info">
                    <div className="db-team-name">{member.name}</div>
                    <div className="db-team-role">{member.role}</div>
                  </div>
                  <span className={`db-status db-status-${member.status}`}>
                    {member.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="db-tip">
              <span className="db-tip-label">tip</span>
              Invite a teammate from any project's settings to start a live session together.
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;