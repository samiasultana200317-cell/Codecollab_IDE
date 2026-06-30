import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Register.css';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!agreed) {
      setError('Please accept the Terms and Conditions to continue.');
      return;
    }

    // TODO: connect to Firebase Auth (createUserWithEmailAndPassword)
    console.log('Register attempt:', { name, email });
  };

  const handleGoogleSignUp = () => {
    // TODO: connect to Firebase Google OAuth
    console.log('Google sign-up clicked');
  };

  const passwordsMismatch = confirmPassword.length > 0 && password !== confirmPassword;

  return (
    <div className="rp-page">
      <Link to="/" className="rp-logo">
        <span className="rp-bracket">&lt;/&gt;</span>CodeCollab<span className="rp-dot">.</span>
      </Link>

      <div className="rp-container">
        <div className="rp-terminal">
          <div className="rp-terminal-titlebar">
            <div className="rp-terminal-dots"><span /><span /><span /></div>
            <div className="rp-terminal-filename">setup — init.sh</div>
            <div style={{ width: 50 }} />
          </div>
          <div className="rp-terminal-body">
            <div className="rp-term-line"><span className="rp-prompt">$</span> ./init --new-user</div>
            <div className="rp-term-line lp-step"><span className="rp-ok">✓</span> Allocating workspace</div>
            <div className="rp-term-line lp-step"><span className="rp-ok">✓</span> Free tier: unlimited projects</div>
            <div className="rp-term-line lp-step"><span className="rp-ok">✓</span> Inviting teammates: ready</div>
            <div className="rp-term-line lp-dim">Awaiting account details<span className="rp-blink-cursor">_</span></div>
          </div>
        </div>

        <div className="rp-form-card">
          <div className="rp-eyebrow">join your team</div>
          <h1>Create your account</h1>
          <p className="rp-sub">Set up your workspace in under a minute.</p>

          <button type="button" className="rp-google-btn" onClick={handleGoogleSignUp}>
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84c-.21 1.13-.85 2.09-1.81 2.73v2.27h2.92c1.71-1.57 2.69-3.88 2.69-6.64z"/>
              <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.27c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.71H.96v2.33C2.44 15.98 5.48 18 9 18z"/>
              <path fill="#FBBC05" d="M3.97 10.7c-.18-.54-.28-1.11-.28-1.7s.1-1.16.28-1.7V4.97H.96A8.99 8.99 0 000 9c0 1.45.35 2.83.96 4.03l3.01-2.33z"/>
              <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0 5.48 0 2.44 2.02.96 4.97l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"/>
            </svg>
            Continue with Google
          </button>

          <div className="rp-divider"><span>or sign up with email</span></div>

          <form onSubmit={handleSubmit}>
            <label className="rp-label" htmlFor="name">full name</label>
            <input
              id="name"
              type="text"
              className="rp-input"
              placeholder="Samia Rahman"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label className="rp-label" htmlFor="email">email</label>
            <input
              id="email"
              type="email"
              className="rp-input"
              placeholder="you@bubt.edu.bd"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label className="rp-label" htmlFor="password">password</label>
            <div className="rp-password-wrap">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className="rp-input"
                placeholder="at least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
              />
              <button
                type="button"
                className="rp-show-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'hide' : 'show'}
              </button>
            </div>

            <label className="rp-label" htmlFor="confirmPassword">confirm password</label>
            <input
              id="confirmPassword"
              type={showPassword ? 'text' : 'password'}
              className={`rp-input ${passwordsMismatch ? 'rp-input-error' : ''}`}
              placeholder="re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            {passwordsMismatch && <p className="rp-field-error">Passwords don't match yet</p>}

            <label className="rp-checkbox-row">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <span>
                I agree to the <Link to="/terms">Terms and Conditions</Link>
              </span>
            </label>

            {error && <p className="rp-form-error">{error}</p>}

            <button type="submit" className="rp-submit-btn">
              Create account →
            </button>
          </form>

          <p className="rp-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;