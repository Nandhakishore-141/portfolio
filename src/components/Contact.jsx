import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { personalData } from '../utils/data';
import SectionLabel from './SectionLabel';
import './Contact.css';

export default function Contact() {
  const sectionRef = useScrollReveal();
  const [copied, setCopied] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="section contact" ref={sectionRef}>
      <div className="grid-bg" />
      <div className="contact__ambient" />

      <div className="container">
        <SectionLabel number="06" text="CONTACT / RESUME" />

        <div className="contact__header">
          <h2 className="contact__heading reveal-blur">
            Let's Build Something <br />
            <span className="text-emerald">Exceptional Together.</span>
          </h2>
          <p className="contact__subheading reveal-blur reveal-delay-1">
            Actively seeking software engineering opportunities, SDE internships, and ambitious projects.
            Feel free to inspect my resume or reach out directly.
          </p>
        </div>

        <div className="contact__grid">
          {/* Left: Interactive Resume Card */}
          <div className="contact__resume-card reveal-left reveal-delay-2">
            <div className="contact__resume-inner">
              <div className="contact__resume-header">
                <div className="contact__resume-tag">
                  <span className="contact__resume-dot" />
                  CURRICULUM VITAE
                </div>
                <span className="contact__resume-badge">VERIFIED PDF</span>
              </div>

              <div className="contact__resume-profile">
                <div className="contact__resume-avatar">
                  <span>NK</span>
                </div>
                <div>
                  <h3 className="contact__resume-name">{personalData.name}</h3>
                  <p className="contact__resume-role">{personalData.role}</p>
                </div>
              </div>

              <div className="contact__resume-meta">
                <div className="contact__resume-meta-item">
                  <span className="contact__resume-meta-label">Education</span>
                  <span className="contact__resume-meta-val">B.Tech (AI &amp; Data Science)</span>
                  <span className="contact__resume-meta-sub">Bannari Amman Institute of Tech (2025–2029)</span>
                </div>

                <div className="contact__resume-meta-item">
                  <span className="contact__resume-meta-label">Primary Stack</span>
                  <div className="contact__resume-tags">
                    {['React.js', 'React Native', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'].map((item) => (
                      <span key={item} className="contact__mini-chip">{item}</span>
                    ))}
                  </div>
                </div>

                <div className="contact__resume-meta-item">
                  <span className="contact__resume-meta-label">Key Highlight</span>
                  <span className="contact__resume-meta-val text-emerald">
                    🏆 Smart India Hackathon (SIH) 6th Place Winner
                  </span>
                </div>
              </div>

              <div className="contact__resume-actions">
                <button
                  type="button"
                  className="btn btn-primary contact__resume-btn"
                  onClick={() => setShowResumeModal(true)}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  Preview Resume
                </button>

                <a
                  href={personalData.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary contact__resume-btn"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  Open in Tab
                </a>

                <a
                  href={personalData.resumeLink}
                  download="Nandhakishore_Resume.pdf"
                  className="btn btn-secondary contact__resume-btn"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Download
                </a>
              </div>
            </div>
          </div>

          {/* Right: Direct Channels & Connect */}
          <div className="contact__info-col reveal-right reveal-delay-3">
            <div className="contact__channels">
              {/* Email Card */}
              <div className="contact__channel-card">
                <div className="contact__channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div className="contact__channel-details">
                  <span className="contact__channel-label">Email Directly</span>
                  <a href={`mailto:${personalData.email}`} className="contact__channel-value">
                    {personalData.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact__channel-copy"
                  onClick={handleCopyEmail}
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <span className="text-emerald">Copied!</span>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                    </svg>
                  )}
                </button>
              </div>

              {/* LinkedIn Card */}
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel-card contact__channel-card--interactive"
              >
                <div className="contact__channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <div className="contact__channel-details">
                  <span className="contact__channel-label">LinkedIn Profile</span>
                  <span className="contact__channel-value">linkedin.com/in/nandhakishore-l</span>
                </div>
                <span className="contact__channel-arrow">↗</span>
              </a>

              {/* GitHub Card */}
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel-card contact__channel-card--interactive"
              >
                <div className="contact__channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </div>
                <div className="contact__channel-details">
                  <span className="contact__channel-label">GitHub Repository</span>
                  <span className="contact__channel-value">github.com/Nandhakishore-141</span>
                </div>
                <span className="contact__channel-arrow">↗</span>
              </a>

              {/* Location Card */}
              <div className="contact__channel-card">
                <div className="contact__channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="contact__channel-details">
                  <span className="contact__channel-label">Location</span>
                  <span className="contact__channel-value">{personalData.location}</span>
                </div>
                <span className="contact__channel-status">Open to Remote / Relocation</span>
              </div>
            </div>

            <div className="contact__cta-row">
              <a
                href={`mailto:${personalData.email}?subject=Opportunity%20Inquiry%20for%20Nandhakishore`}
                className="btn btn-primary contact__primary-cta"
              >
                Send an Email
                <span className="btn-arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Resume Modal Viewer */}
      {showResumeModal && (
        <div className="resume-modal" onClick={() => setShowResumeModal(false)}>
          <div className="resume-modal__content" onClick={(e) => e.stopPropagation()}>
            <div className="resume-modal__bar">
              <div className="resume-modal__title-group">
                <span className="resume-modal__dot" />
                <span className="resume-modal__title">Nandhakishore_Resume.pdf</span>
              </div>
              <div className="resume-modal__actions">
                <a
                  href={personalData.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary resume-modal__btn"
                >
                  New Tab ↗
                </a>
                <a
                  href={personalData.resumeLink}
                  download="Nandhakishore_Resume.pdf"
                  className="btn btn-primary resume-modal__btn"
                >
                  Download PDF
                </a>
                <button
                  type="button"
                  className="resume-modal__close"
                  onClick={() => setShowResumeModal(false)}
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="resume-modal__frame-wrap">
              <iframe
                src={`${personalData.resumeLink}#toolbar=1&navpanes=0`}
                title="Resume Preview"
                className="resume-modal__iframe"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
