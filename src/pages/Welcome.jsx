import React from 'react';
import { Link } from 'react-router-dom';
import './Welcome.css';

function Welcome() {
  return (
    <div className="welcome-page">
      <nav className="wp-nav">
        <div className="wp-logo">
          <span className="wp-bracket">&lt;/&gt;</span>CodeCollab<span className="wp-dot">.</span>
        </div>
        <div className="wp-nav-links">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <Link to="/premium">Premium</Link>
          <Link to="/login" className="wp-nav-cta">Sign in</Link>
        </div>
      </nav>

      <section className="wp-hero">
        <div>
          <div className="wp-eyebrow">built by students, for students</div>
          <h1>
            Code together.<br />No setup. No <span className="wp-accent">git push --force</span>.
          </h1>
          <p className="wp-sub">
            CodeCollab IDE is a browser-based editor where your whole team writes, runs, and
            reviews code in the same room — live cursors, zero environment mismatches, zero
            "it works on my machine."
          </p>
          <div className="wp-hero-ctas">
            <Link to="/register" className="wp-btn-primary">Start a project →</Link>
            <a href="#how" className="wp-btn-secondary">See it in action</a>
          </div>
          <div className="wp-stack-note">
            <span className="wp-live-dot" /> Free for students · runs entirely in your browser
          </div>
        </div>

        <div className="wp-editor-mock">
          <div className="wp-editor-titlebar">
            <div className="wp-editor-dots"><span /><span /><span /></div>
            <div className="wp-editor-filename">team-project / main.js</div>
            <div style={{ width: 50 }} />
          </div>
          <div className="wp-editor-body">
            <div className="wp-gutter">1<br />2<br />3<br />4<br />5<br />6<br />7</div>
            <div className="wp-code">
              <div><span className="wp-kw">function</span> <span className="wp-fn">mergeTeam</span>(members) {'{'}</div>
              <div className="wp-cursor-row">
                &nbsp;&nbsp;<span className="wp-kw">const</span> room = <span className="wp-fn">connect</span>(<span className="wp-str">"live"</span>);
                <span className="wp-cursor wp-c1" />
                <span className="wp-cursor-label wp-c1">Tariq</span>
              </div>
              <div className="wp-cursor-row">
                &nbsp;&nbsp;room.<span className="wp-fn">onEdit</span>(sync);
                <span className="wp-cursor wp-c2" />
                <span className="wp-cursor-label wp-c2">Samia</span>
              </div>
              <div>&nbsp;&nbsp;<span className="wp-com">// no merge conflicts, ever</span></div>
              <div>&nbsp;&nbsp;<span className="wp-kw">return</span> room;</div>
              <div>{'}'}</div>
              <div>&nbsp;</div>
            </div>
          </div>
          <div className="wp-editor-footer">
            <span><span className="wp-live-dot" />3 collaborators active</span>
            <span>autosaved 2s ago</span>
          </div>
        </div>
      </section>

      <section className="wp-section">
        <div className="wp-section-head">
          <div className="wp-section-label">the problem</div>
          <h2>Group projects break before you even write code.</h2>
        </div>
        <div className="wp-problems">
          <div className="wp-problem">
            <div className="wp-err-tag">ERROR</div>
            <h3>Environment mismatch</h3>
            <p>One teammate's Node version isn't another's. Hours lost to "works on my machine" before a single feature ships.</p>
          </div>
          <div className="wp-problem">
            <div className="wp-err-tag">CONFLICT</div>
            <h3>File conflicts</h3>
            <p>Three people editing the same file over email or a messy git history, fixing merge conflicts instead of building.</p>
          </div>
          <div className="wp-problem">
            <div className="wp-err-tag">TIMEOUT</div>
            <h3>Hardware limits</h3>
            <p>Heavy IDEs choke on shared lab computers and budget laptops, right when deadlines are closest.</p>
          </div>
        </div>
      </section>

      <section className="wp-section" id="features">
        <div className="wp-section-head">
          <div className="wp-section-label">the fix</div>
          <h2>One editor. One room. Everyone's already in it.</h2>
        </div>
        <div className="wp-features">
          <div className="wp-feature-card">
            <div className="wp-feature-icon wp-icon-green">{'{ }'}</div>
            <h3>Real-time collaboration</h3>
            <p>Watch teammates type, see their cursor, edit the same file at once — no waiting, no overwriting each other.</p>
          </div>
          <div className="wp-feature-card">
            <div className="wp-feature-icon wp-icon-blue">M</div>
            <h3>Monaco-powered editor</h3>
            <p>The same engine behind VS Code — syntax highlighting, autocomplete, and shortcuts you already know.</p>
          </div>
          <div className="wp-feature-card">
            <div className="wp-feature-icon wp-icon-orange">⚿</div>
            <h3>Role-based permissions</h3>
            <p>Set who can edit, comment, or just view — keep control without losing the ability to work together.</p>
          </div>
          <div className="wp-feature-card">
            <div className="wp-feature-icon wp-icon-pink">G</div>
            <h3>Google sign-in</h3>
            <p>One click with your university Google account. No new password, no setup friction.</p>
          </div>
          <div className="wp-feature-card">
            <div className="wp-feature-icon wp-icon-green">▶</div>
            <h3>Built-in video call</h3>
            <p>Jump on a Google Meet without leaving the editor — talk through the bug while looking at the same code.</p>
          </div>
          <div className="wp-feature-card">
            <div className="wp-feature-icon wp-icon-blue">$0</div>
            <h3>Runs in the browser</h3>
            <p>Nothing to install. Works on shared lab PCs and low-spec laptops alike — all you need is a tab open.</p>
          </div>
        </div>
      </section>

      <section className="wp-final-cta" id="how">
        <h2>Your next group project doesn't need a setup guide.</h2>
        <p>Create a room, share the link, start typing.</p>
        <Link to="/register" className="wp-btn-primary">Create your first project →</Link>
        <div className="wp-price-note">$ free_tier --students --unlimited-projects</div>
      </section>

      <footer className="wp-footer">
        <span>CodeCollab IDE</span>
        <span>built for BUBT coursework, 2026</span>
      </footer>
    </div>
  );
}

export default Welcome;