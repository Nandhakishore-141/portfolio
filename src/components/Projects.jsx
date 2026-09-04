import { useScrollReveal } from '../hooks/useScrollReveal';
import { projects } from '../utils/data';
import SectionLabel from './SectionLabel';
import './Projects.css';

export default function Projects() {
  const sectionRef = useScrollReveal();

  return (
    <section id="projects" className="section projects" ref={sectionRef}>
      <div className="container">
        <SectionLabel number="03" text="PROJECTS" />

        <h2 className="projects__heading reveal">
          Featured &amp; Shipped <span className="text-emerald">Projects</span>
        </h2>
      </div>

      <div className="projects__timeline">
        {/* Center spine */}
        <div className="projects__spine" />

        {projects.map((project, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div
              key={project.id}
              className={`projects__row ${isLeft ? 'projects__row--left' : 'projects__row--right'}`}
            >
              <div className="projects__row-inner container">
                {/* Project card */}
                <div
                  className={`projects__card ${isLeft ? 'reveal-left' : 'reveal-right'}`}
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  <div className="projects__card-inner">
                    {/* Header with Number & Badge */}
                    <div className="projects__card-header">
                      <span className="projects__card-number">{project.number}</span>
                      {project.badge && (
                        <span className={`projects__card-badge ${project.isHackathon ? 'projects__card-badge--hackathon' : ''} ${project.isMain ? 'projects__card-badge--main' : ''}`}>
                          {project.badge}
                        </span>
                      )}
                    </div>

                    {/* Visual preview banner */}
                    <div className="projects__card-preview">
                      <div className="projects__card-gradient">
                        <div className="projects__card-grid" />
                        <span className="projects__card-preview-number">{project.number}</span>
                        <span className="projects__card-preview-name">{project.title}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="projects__card-title">{project.title}</h3>
                    <p className="projects__card-subtitle">{project.subtitle}</p>
                    <div className="section-divider" />
                    <p className="projects__card-description">{project.description}</p>

                    <div className="projects__card-tech">
                      {project.tech.map((t) => (
                        <span key={t} className="projects__card-tech-tag">{t}</span>
                      ))}
                    </div>

                    <div className="projects__card-links">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="projects__card-link"
                        >
                          {project.link.includes('vercel.app') ? 'Live Demo' : 'View Project'}
                          <span className="projects__card-arrow">↗</span>
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="projects__card-link projects__card-link--muted"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                          </svg>
                          Source Code
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Connector to center spine */}
                  <div className="projects__connector">
                    <div className="projects__connector-line" />
                    <div className="projects__connector-dot" />
                  </div>
                </div>

                {/* Empty spacer for alternating layout */}
                <div className="projects__spacer" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
