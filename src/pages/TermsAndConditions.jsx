import React from 'react';
import { Link } from 'react-router-dom';
import './TermsAndConditions.css';

const SECTIONS = [
  {
    title: '1. Acceptance of terms',
    body: 'By creating an account and using CodeCollab IDE, you agree to these Terms and Conditions. If you do not agree, please do not use the service.',
  },
  {
    title: '2. Use of service',
    body: 'CodeCollab IDE is provided for educational and collaborative coding purposes. You agree not to use the platform for any unlawful activity or to upload content that infringes on intellectual property rights.',
  },
  {
    title: '3. User accounts',
    body: 'You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account.',
  },
  {
    title: '4. Data and privacy',
    body: 'We use Firebase for authentication and Firestore for data storage. Your project files and profile data are stored securely. We do not sell or share your personal data with third parties.',
  },
  {
    title: '5. Collaboration and content',
    body: 'You retain ownership of the code you write. By sharing a project with teammates, you grant them permission to view and edit the shared files within the CodeCollab platform.',
  },
  {
    title: '6. Premium subscription',
    body: 'Premium plans are offered as a demonstration feature in this student project. No real payments are processed. In a production environment, subscription terms would be governed by a separate payment agreement.',
  },
  {
    title: '7. Limitation of liability',
    body: 'CodeCollab IDE is a student-built project and is provided "as is" without warranty of any kind. We are not liable for any data loss, downtime, or damages resulting from use of the service.',
  },
  {
    title: '8. Changes to terms',
    body: 'We may update these Terms at any time. Continued use of the service after changes constitutes your acceptance of the updated Terms.',
  },
];

function TermsAndConditions() {
  return (
    <div className="tc-page">
      <nav className="tc-nav">
        <Link to="/" className="tc-logo">
          <span className="tc-bracket">&lt;/&gt;</span>CodeCollab<span className="tc-dot">.</span>
        </Link>
        <Link to="/register" className="tc-nav-cta">Back to sign up →</Link>
      </nav>

      <div className="tc-container">
        <div className="tc-eyebrow">legal</div>
        <h1>Terms and Conditions</h1>
        <p className="tc-sub">Last updated: July 2026 · Please read carefully before creating your account.</p>

        <div className="tc-body">
          {SECTIONS.map((s) => (
            <div className="tc-section" key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
            </div>
          ))}
        </div>

        <div className="tc-footer-cta">
          <p>By creating an account, you confirm you have read and agree to these terms.</p>
          <Link to="/register" className="tc-agree-btn">I agree — Create my account →</Link>
        </div>
      </div>
    </div>
  );
}

export default TermsAndConditions;