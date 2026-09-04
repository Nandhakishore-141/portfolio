import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { skills } from '../utils/data';
import SectionLabel from './SectionLabel';
import './Skills.css';

export default function Skills() {
  const sectionRef = useScrollReveal();
  const categories = Object.entries(skills);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="skills" className="section skills" ref={sectionRef}>
      <div className="container">
        <SectionLabel number="05" text="SKILLS" />

        <h2 className="skills__heading reveal">
          Technologies I <span className="text-emerald">work</span> with
        </h2>
      </div>

      <div className="skills__rows">
        {categories.map(([key, category], index) => {
          const isLeft = index % 2 === 0;
          return (
            <div key={key} className="skills__row">
              <div className="skills__row-inner container">
                {/* Label / Title side */}
                <div className={`skills__label-side ${isLeft ? 'reveal-left' : 'reveal-right'}`}
                     style={{ transitionDelay: `${index * 80}ms` }}>
                  <span className="skills__category-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="skills__category-title">{category.title}</h3>
                  <div className="skills__category-line" />
                  <p className="skills__category-count">
                    {category.items.length} technologies
                  </p>
                </div>

                {/* Skills side — interactive hexagonal/card grid */}
                <div className={`skills__items-side ${isLeft ? 'reveal-right' : 'reveal-left'}`}
                     style={{ transitionDelay: `${index * 80 + 120}ms` }}>
                  <div className="skills__items-grid">
                    {category.items.map((skill) => (
                      <div
                        key={skill}
                        className={`skills__chip ${hoveredSkill === skill ? 'skills__chip--active' : ''}`}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                      >
                        <span className="skills__chip-glow" />
                        <span className="skills__chip-text">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
