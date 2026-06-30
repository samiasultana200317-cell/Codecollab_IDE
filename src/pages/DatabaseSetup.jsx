import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './DatabaseSetup.css';

const COLLECTIONS = [
  { id: 'users', name: 'users', desc: 'Stores profile, role, and auth-linked account data.' },
  { id: 'projects', name: 'projects', desc: 'Project metadata — name, owner, members, created date.' },
  { id: 'files', name: 'files', desc: 'File contents and history per project.' },
  { id: 'sessions', name: 'sessions', desc: 'Live collaboration session state for the IDE.' },
];

function DatabaseSetup() {
  const [created, setCreated] = useState([]);
  const [creating, setCreating] = useState(null);
  const [rulesConfirmed, setRulesConfirmed] = useState(false);

  const handleCreate = (id) => {
    setCreating(id);
    // TODO: actually create the Firestore collection / seed a doc
    setTimeout(() => {
      setCreated((prev) => [...prev, id]);
      setCreating(null);
    }, 900);
  };

  const allCreated = created.length === COLLECTIONS.length;

  return (
    <div className="ds-page">
      <Link to="/dashboard" className="ds-logo">
        <span className="ds-bracket">&lt;/&gt;</span>CodeCollab<span className="ds-dot">.</span>
      </Link>

      <div className="ds-container">
        <div className="ds-eyebrow">setup wizard · step 2</div>
        <h1>Set up Firestore</h1>
        <p className="ds-sub">
          With your Firebase project connected, let's create the collections CodeCollab needs
          to store users, projects, and files.
        </p>

        <div className="ds-collections">
          {COLLECTIONS.map((c) => {
            const isCreated = created.includes(c.id);
            const isCreating = creating === c.id;
            return (
              <div className={`ds-collection-card ${isCreated ? 'ds-card-done' : ''}`} key={c.id}>
                <div className="ds-collection-info">
                  <div className="ds-collection-name">
                    <span className="ds-collection-icon">▤</span>
                    {c.name}
                  </div>
                  <p>{c.desc}</p>
                </div>
                <button
                  type="button"
                  className={`ds-create-btn ${isCreated ? 'ds-btn-done' : ''}`}
                  onClick={() => handleCreate(c.id)}
                  disabled={isCreated || isCreating}
                >
                  {isCreated ? '✓ Created' : isCreating ? 'Creating...' : 'Create'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="ds-card">
          <h2>Security rules</h2>
          <p>
            By default, Firestore blocks all reads/writes. CodeCollab needs rules that let
            signed-in users read/write only their own projects and files.
          </p>
          <pre className="ds-code-block">
{`match /projects/{projectId} {
  allow read, write: if request.auth != null
    && request.auth.uid in resource.data.members;
}`}
          </pre>
          <label className="ds-confirm-row">
            <input
              type="checkbox"
              checked={rulesConfirmed}
              onChange={(e) => setRulesConfirmed(e.target.checked)}
            />
            I've added these rules in Firestore → Rules
          </label>
        </div>

        <div className="ds-footer-row">
          <Link to="/firebase-integration" className="ds-back-btn">← Back to Firebase setup</Link>
          {allCreated && rulesConfirmed ? (
            <Link to="/dashboard" className="ds-finish-btn">
              Finish setup → Go to Dashboard
            </Link>
          ) : (
            <button type="button" className="ds-finish-btn" disabled>
              Complete steps above to continue
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default DatabaseSetup;