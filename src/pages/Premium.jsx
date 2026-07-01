import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Premium.css';

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    period: 'forever',
    tag: 'current plan',
    tagColor: 'green',
    features: [
      'Up to 3 projects',
      '3 collaborators per project',
      'Monaco editor with syntax highlighting',
      'Firebase Auth (email + Google)',
      'Community support',
    ],
    cta: 'Your current plan',
    ctaDisabled: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$4',
    period: 'per month',
    tag: 'most popular',
    tagColor: 'blue',
    features: [
      'Unlimited projects',
      'Up to 10 collaborators per project',
      'Google Meet integration in IDE',
      'Priority support',
      'Project history & version snapshots',
    ],
    cta: 'Upgrade to Pro',
    ctaDisabled: false,
  },
  {
    id: 'team',
    name: 'Team',
    price: '$9',
    period: 'per month',
    tag: 'for groups',
    tagColor: 'orange',
    features: [
      'Everything in Pro',
      'Unlimited collaborators',
      'Admin dashboard for team leads',
      'Role-based access controls',
      'Dedicated support channel',
    ],
    cta: 'Upgrade to Team',
    ctaDisabled: false,
  },
];

function Premium() {
  const [selected, setSelected] = useState(null);

  const handleUpgrade = (planId) => {
    setSelected(planId);
    console.log('Upgrade clicked:', planId);
  };

  return (
    <div className="pm-page">
      <nav className="pm-nav">
        <Link to="/" className="pm-logo">
          <span className="pm-bracket">&lt;/&gt;</span>CodeCollab<span className="pm-dot">.</span>
        </Link>
        <div className="pm-nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/settings">Settings</Link>
        </div>
      </nav>

      <div className="pm-container">
        <div className="pm-eyebrow">pricing</div>
        <h1>Simple, student-first pricing</h1>
        <p className="pm-sub">
          Start free. Upgrade when your team needs more room to grow.
          All plans include the core collaborative editor.
        </p>

        <div className="pm-plans">
          {PLANS.map((plan) => (
            <div key={plan.id} className={`pm-plan-card ${plan.id === 'pro' ? 'pm-plan-featured' : ''}`}>
              <div className={`pm-plan-tag pm-tag-${plan.tagColor}`}>{plan.tag}</div>
              <h2>{plan.name}</h2>
              <div className="pm-price">
                {plan.price}<span className="pm-period"> / {plan.period}</span>
              </div>
              <ul className="pm-features">
                {plan.features.map((f) => (
                  <li key={f}><span className="pm-check">✓</span> {f}</li>
                ))}
              </ul>
              <button
                type="button"
                className={`pm-cta-btn ${plan.id === 'pro' ? 'pm-btn-featured' : ''} ${plan.ctaDisabled ? 'pm-btn-disabled' : ''}`}
                disabled={plan.ctaDisabled}
                onClick={() => !plan.ctaDisabled && handleUpgrade(plan.id)}
              >
                {selected === plan.id ? '✓ Request sent!' : plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="pm-note">
          <span className="pm-note-label">note</span>
          This is a student project demo — no real payments are processed.
          Upgrade buttons simulate a subscription flow for demonstration purposes.
        </div>
      </div>
    </div>
  );
}

export default Premium;