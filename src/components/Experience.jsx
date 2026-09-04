import { useScrollReveal } from '../hooks/useScrollReveal';
import { experience } from '../utils/data';
import SectionLabel from './SectionLabel';
import './Experience.css';

export default function Experience() {
  const sectionRef = useScrollReveal();

  return (
    <section id="experience" className="section experience" ref={sectionRef}>
      <div className="container">
        <SectionLabel number="04" text="EXPERIENCE" />

        <h2 className="experience__heading reveal">
          Experience &amp; <span className="text-emerald">Milestones</span>
        </h2>
      </div>

      <div className="experience__timeline">
        {/* Center spine */}
        <div className="experience__spine" />

        {experience.map((exp, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div
              key={exp.id}
              className={`experience__row ${isLeft ? 'experience__row--left' : 'experience__row--right'}`}
            >
              <div className="experience__row-inner container">
                {/* Content card */}
                <div
                  className={`experience__card ${isLeft ? 'reveal-left' : 'reveal-right'}`}
                  style={{ transitionDelay: `${index * 130}ms` }}
                >
                  <div className="experience__card-inner">
                    <div className="experience__card-header">
                      <div className="experience__card-header-meta">
                        <span className="experience__card-number">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {exp.tag && (
                          <span className="experience__card-tag">{exp.tag}</span>
                        )}
                      </div>
                      <span className="experience__card-period">{exp.period}</span>
                    </div>
                    <h3 className="experience__card-role">{exp.role}</h3>
                    <p className="experience__card-company">{exp.company}</p>
                    <div className="section-divider" />
                    <ul className="experience__card-list">
                      {exp.description.map((item, i) => (
                        <li key={i} className="experience__card-item">{item}</li>
                      ))}
                    </ul>
                  </div>
                  {/* Connector to center */}
                  <div className="experience__connector">
                    <div className="experience__connector-line" />
                    <div className="experience__connector-dot" />
                  </div>
                </div>

                {/* Empty side */}
                <div className="experience__spacer" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
