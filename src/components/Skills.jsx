import Reveal from './Reveal.jsx';
import { skillCategories } from '../data/portfolio.js';

export default function Skills() {
  return (
    <section id="skills" className="skills-section" style={{ maxWidth: '100%', paddingLeft: 0, paddingRight: 0 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '5rem 1.5rem' }}>
        <Reveal className="section-label">Expertise</Reveal>
        <Reveal as="h2" className="section-title">My <span className="gradient-text">Skill Set</span></Reveal>
        <div className="skills-categories">
          {skillCategories.map((cat) => (
            <Reveal key={cat.title} delay={cat.delay}>
              <div className="skill-category-title">{cat.title}</div>
              <div className="skills-grid">
                {cat.skills.map((s) => (
                  <span key={s.name} className="skill-pill">
                    <span>{s.name}</span>
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
