import { useEffect, useState } from 'react';
import { personalData } from '../utils/data';
import './Hero.css';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [tiltStyle, setTiltStyle] = useState({});

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  // Subtle parallax tilt on the photo
  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltStyle({
      transform: `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.02)`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({ transform: 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)' });
  };

  return (
    <section id="home" className="hero">
      <div className="grid-bg" />
      <div className="hero__ambient" />
      <div className="hero__container container">
        <div className="hero__content">
          <div className={`hero__label ${loaded ? 'hero__reveal' : ''}`}>
            <span className="hero__label-dot" />
            <span className="hero__label-text">{personalData.heroLabel}</span>
          </div>

          <div className={`hero__greeting ${loaded ? 'hero__reveal' : ''}`} style={{ transitionDelay: '200ms' }}>
            Hello, I'm
          </div>

          <h1 className={`hero__name ${loaded ? 'hero__reveal' : ''}`} style={{ transitionDelay: '350ms' }}>
            <span className="hero__name-first">{personalData.firstName}</span>
            <span className="hero__name-last"> L</span>
          </h1>

          <p className={`hero__tagline ${loaded ? 'hero__reveal' : ''}`} style={{ transitionDelay: '500ms' }}>
            {personalData.tagline}
          </p>

          <div className={`hero__tech ${loaded ? 'hero__reveal' : ''}`} style={{ transitionDelay: '650ms' }}>
            {personalData.techStack.map((tech, i) => (
              <span key={tech} className="hero__tech-tag">
                {tech}
                {i < personalData.techStack.length - 1 && <span className="hero__tech-dot">·</span>}
              </span>
            ))}
          </div>

          <div className={`hero__actions ${loaded ? 'hero__reveal' : ''}`} style={{ transitionDelay: '800ms' }}>
            <a href="#projects" className="btn btn-primary" onClick={(e) => {
              e.preventDefault();
              const target = document.querySelector('#projects');
              if (target) {
                const top = target.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({ top, behavior: 'smooth' });
              }
            }}>
              View My Work
              <span className="btn-arrow">→</span>
            </a>
            <a
              href={personalData.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              download="Nandhakishore_Resume.pdf"
              className="btn btn-secondary"
            >
              Download CV
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </a>
          </div>
        </div>

        <div
          className={`hero__image-wrapper ${loaded ? 'hero__reveal' : ''}`}
          style={{ transitionDelay: '450ms' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="hero__image-glow" />
          <div className="hero__image-frame" style={tiltStyle}>
            <img
              src="/images/hero.jpeg"
              alt={`${personalData.name} — ${personalData.role}`}
              className="hero__image"
              loading="eager"
            />
            <div className="hero__image-overlay" />
          </div>
        </div>
      </div>

      <div className={`hero__scroll-indicator ${loaded ? 'hero__reveal' : ''}`} style={{ transitionDelay: '1200ms' }}>
        <span className="hero__scroll-text">Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
