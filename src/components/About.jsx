import { useScrollReveal } from '../hooks/useScrollReveal';
import { personalData } from '../utils/data';
import SectionLabel from './SectionLabel';
import './About.css';

export default function About() {
  const sectionRef = useScrollReveal();

  return (
    <section id="about" className="section about" ref={sectionRef}>
      <div className="container">
        <SectionLabel number="02" text="ABOUT" />

        <div className="about__grid">
          <div className="about__image-col reveal-left" style={{ transitionDelay: '100ms' }}>
            <div className="about__image-wrapper">
              <div className="about__image-frame">
                <img
                  src="/images/about.jpeg"
                  alt="Nandhakishore L"
                  className="about__image"
                  loading="lazy"
                />
                <div className="about__image-overlay" />
              </div>
              <div className="about__image-corner about__image-corner--top" />
              <div className="about__image-corner about__image-corner--bottom" />
              <div className="about__image-tag">
                <span className="about__image-tag-dot" />
                Available for opportunities
              </div>
            </div>
          </div>

          <div className="about__content reveal-right" style={{ transitionDelay: '250ms' }}>
            <h2 className="about__heading">
              Crafting <span className="text-emerald">digital products</span> that feel good to use.
            </h2>

            {personalData.aboutText.map((text, i) => (
              <p key={i} className="about__text">{text}</p>
            ))}

            <div className="about__stats">
              {personalData.stats.map((stat, i) => (
                <div key={i} className="about__stat">
                  <span className="about__stat-number">{stat.number}</span>
                  <span className="about__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
