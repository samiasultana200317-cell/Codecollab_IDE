import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to Firebase Auth
    console.log('Login attempt:', email);
  };

  const handleGoogleSignIn = () => {
    // TODO: connect to Firebase Google OAuth
    console.log('Google sign-in clicked');
  };

  return (
    <div className="lp-page">
      <Link to="/" className="lp-logo">
        <span className="lp-bracket">&lt;/&gt;</span>CodeCollab<span className="lp-dot">.</span>
      </Link>

      <div className="lp-container">
        <div className="lp-terminal">
          <div className="lp-terminal-titlebar">
            <div className="lp-terminal-dots"><span /><span /><span /></div>
            <div className="lp-terminal-filename">auth — session.sh</div>
            <div style={{ width: 50 }} />
          </div>
          <div className="lp-terminal-body">
            <div className="lp-term-line"><span className="lp-prompt">$</span> ./connect --user</div>
            <div className="lp-term-line lp-dim">Establishing secure session...</div>
            <div className="lp-term-line">
              <span className="lp-ok">✓</span> Encrypted channel ready
            </div>
            <div className="lp-term-line lp-dim">Waiting for credentials<span className="lp-blink-cursor">_</span></div>
          </div>
        </div>

        <div className="lp-form-card">
          <div className="lp-eyebrow">welcome back</div>
          <h1>Sign in to your room</h1>
          <p className="lp-sub">Pick up your project where your team left it.</p>

          <button type="button" className="lp-google-btn" onClick={handleGoogleSignIn}>
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84c-.21 1.13-.85 2.09-1.81 2.73v2.27h2.92c1.71-1.57 2.69-3.88 2.69-6.64z"/>
              <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.27c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.71H.96v2.33C2.44 15.98 5.48 18 9 18z"/>
              <path fill="#FBBC05" d="M3.97 10.7c-.18-.54-.28-1.11-.28-1.7s.1-1.16.28-1.7V4.97H.96A8.99 8.99 0 000 9c0 1.45.35 2.83.96 4.03l3.01-2.33z"/>
              <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0 5.48 0 2.44 2.02.96 4.97l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"/>
            </svg>
            Continue with Google
          </button>

          <div className="lp-divider"><span>or sign in with email</span></div>

          <form onSubmit={handleSubmit}>
            <label className="lp-label" htmlFor="email">email</label>
            <input
              id="email"
              type="email"
              className="lp-input"
              placeholder="you@bubt.edu.bd"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="lp-label-row">
              <label className="lp-label" htmlFor="password">password</label>
              <Link to="/forgot-password" className="lp-forgot-link">forgot?</Link>
            </div>
            <div className="lp-password-wrap">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className="lp-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="lp-show-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'hide' : 'show'}
              </button>
            </div>

            <button type="submit" className="lp-submit-btn">
              Sign in →
            </button>
          </form>

          <p className="lp-switch">
            New to CodeCollab? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;