import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ForgotPassword.css';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }

    // TODO: connect to Firebase Auth (sendPasswordResetEmail)
    console.log('Password reset requested for:', email);
    setSent(true);
  };

  return (
    <div className="fp-page">
      <Link to="/" className="fp-logo">
        <span className="fp-bracket">&lt;/&gt;</span>CodeCollab<span className="fp-dot">.</span>
      </Link>

      <div className="fp-container">
        <div className="fp-terminal">
          <div className="fp-terminal-titlebar">
            <div className="fp-terminal-dots"><span /><span /><span /></div>
            <div className="fp-terminal-filename">auth — reset.sh</div>
            <div style={{ width: 50 }} />
          </div>
          <div className="fp-terminal-body">
            {!sent ? (
              <>
                <div className="fp-term-line"><span className="fp-prompt">$</span> ./reset --request</div>
                <div className="fp-term-line fp-dim">Looking up account<span className="fp-blink-cursor">_</span></div>
              </>
            ) : (
              <>
                <div className="fp-term-line"><span className="fp-prompt">$</span> ./reset --request</div>
                <div className="fp-term-line"><span className="fp-ok">✓</span> Reset link dispatched</div>
                <div className="fp-term-line fp-dim">Check your inbox in a few moments<span className="fp-blink-cursor">_</span></div>
              </>
            )}
          </div>
        </div>

        <div className="fp-form-card">
          {!sent ? (
            <>
              <div className="fp-eyebrow">trouble signing in?</div>
              <h1>Reset your password</h1>
              <p className="fp-sub">
                Enter the email tied to your account — we'll send a link to set a new password.
              </p>

              <form onSubmit={handleSubmit}>
                <label className="fp-label" htmlFor="email">email</label>
                <input
                  id="email"
                  type="email"
                  className="fp-input"
                  placeholder="you@bubt.edu.bd"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                {error && <p className="fp-form-error">{error}</p>}

                <button type="submit" className="fp-submit-btn">
                  Send reset link →
                </button>
              </form>
            </>
          ) : (
            <div className="fp-success">
              <div className="fp-success-icon">✓</div>
              <h1>Check your inbox</h1>
              <p className="fp-sub">
                We sent a password reset link to <strong>{email}</strong>. It may take a minute to arrive — don't forget to check spam.
              </p>
              <button type="button" className="fp-submit-btn" onClick={() => setSent(false)}>
                Use a different email
              </button>
            </div>
          )}

          <p className="fp-switch">
            <Link to="/login">← Back to sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;