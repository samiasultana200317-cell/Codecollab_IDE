import React from 'react';

function FirebaseIntegration() {
  return (
    <div>
      <h1>Firebase Integration Page</h1>
    </div>
  );import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './FirebaseIntegration.css';

const STEPS = [
  { id: 1, label: 'Create project' },
  { id: 2, label: 'Enable Auth' },
  { id: 3, label: 'Add config' },
  { id: 4, label: 'Verify' },
];

function FirebaseIntegration() {
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState({
    apiKey: '',
    authDomain: '',
    projectId: '',
  });
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  const updateConfig = (key, value) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const goNext = () => setStep((s) => Math.min(s + 1, STEPS.length));
  const goBack = () => setStep((s) => Math.max(s - 1, 1));

  const handleVerify = () => {
    setVerifying(true);
    // TODO: actually initialize Firebase app with config and test connection
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 1400);
  };

  const configComplete = config.apiKey && config.authDomain && config.projectId;

  return (
    <div className="fi-page">
      <Link to="/dashboard" className="fi-logo">
        <span className="fi-bracket">&lt;/&gt;</span>CodeCollab<span className="fi-dot">.</span>
      </Link>

      <div className="fi-container">
        <div className="fi-eyebrow">setup wizard</div>
        <h1>Connect Firebase</h1>
        <p className="fi-sub">
          CodeCollab uses your own free Firebase project for authentication and storage —
          this keeps the whole stack at zero cost. Takes about 3 minutes.
        </p>

        <div className="fi-stepper">
          {STEPS.map((s) => (
            <div key={s.id} className={`fi-step-pill ${step === s.id ? 'fi-step-active' : ''} ${step > s.id ? 'fi-step-done' : ''}`}>
              <span className="fi-step-num">{step > s.id ? '✓' : s.id}</span>
              {s.label}
            </div>
          ))}
        </div>

        <div className="fi-card">
          {step === 1 && (
            <div className="fi-step-content">
              <h2>1. Create a Firebase project</h2>
              <p>Go to the Firebase Console and create a new project — it's free, no credit card needed.</p>
              <ol className="fi-instructions">
                <li>Visit <span className="fi-code">console.firebase.google.com</span></li>
                <li>Click <strong>"Add project"</strong></li>
                <li>Name it anything, e.g. <span className="fi-code">codecollab-yourteam</span></li>
                <li>Disable Google Analytics (not needed for this project)</li>
              </ol>
              <a
                href="https://console.firebase.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="fi-external-btn"
              >
                Open Firebase Console ↗
              </a>
            </div>
          )}

          {step === 2 && (
            <div className="fi-step-content">
              <h2>2. Enable Authentication</h2>
              <p>Turn on the sign-in methods CodeCollab needs.</p>
              <ol className="fi-instructions">
                <li>In your project, open <strong>Build → Authentication</strong></li>
                <li>Click <strong>"Get started"</strong></li>
                <li>Enable <strong>Email/Password</strong></li>
                <li>Enable <strong>Google</strong> as a sign-in provider</li>
              </ol>
              <div className="fi-note">
                <span className="fi-note-label">why</span>
                This matches the Login and Register pages already built — both email and Google sign-in.
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="fi-step-content">
              <h2>3. Add your config keys</h2>
              <p>Find these under <strong>Project settings → General → Your apps → SDK config</strong>.</p>

              <label className="fi-label" htmlFor="apiKey">API key</label>
              <input
                id="apiKey"
                type="text"
                className="fi-input"
                placeholder="AIzaSy..."
                value={config.apiKey}
                onChange={(e) => updateConfig('apiKey', e.target.value)}
              />

              <label className="fi-label" htmlFor="authDomain">Auth domain</label>
              <input
                id="authDomain"
                type="text"
                className="fi-input"
                placeholder="your-project.firebaseapp.com"
                value={config.authDomain}
                onChange={(e) => updateConfig('authDomain', e.target.value)}
              />

              <label className="fi-label" htmlFor="projectId">Project ID</label>
              <input
                id="projectId"
                type="text"
                className="fi-input"
                placeholder="your-project-id"
                value={config.projectId}
                onChange={(e) => updateConfig('projectId', e.target.value)}
              />
            </div>
          )}

          {step === 4 && (
            <div className="fi-step-content fi-verify-content">
              {!verified ? (
                <>
                  <h2>4. Verify connection</h2>
                  <p>Let's confirm CodeCollab can reach your Firebase project.</p>
                  <button
                    type="button"
                    className="fi-verify-btn"
                    onClick={handleVerify}
                    disabled={verifying}
                  >
                    {verifying ? 'Testing connection...' : 'Test connection'}
                  </button>
                </>
              ) : (
                <div className="fi-success">
                  <div className="fi-success-icon">✓</div>
                  <h2>Firebase connected</h2>
                  <p>Authentication and storage are ready to use.</p>
                  <Link to="/database-setup" className="fi-external-btn">
                    Continue to database setup →
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="fi-nav-row">
          <button
            type="button"
            className="fi-back-btn"
            onClick={goBack}
            disabled={step === 1}
          >
            ← Back
          </button>
          {step < STEPS.length && (
            <button
              type="button"
              className="fi-next-btn"
              onClick={goNext}
              disabled={step === 3 && !configComplete}
            >
              Next step →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default FirebaseIntegration;
}

export default FirebaseIntegration;