import Reveal from './Reveal.jsx';
import { education } from '../data/portfolio.js';

const accents = {
  purple: {
    dot: { borderColor: 'var(--accent-purple)', boxShadow: '0 0 10px rgba(192,132,252,.4)' },
    badge: { background: 'rgba(192,132,252,.1)', borderColor: 'rgba(192,132,252,.2)', color: 'var(--accent-purple)' },
  },
  pink: {
    dot: { borderColor: 'var(--accent-pink)', boxShadow: '0 0 10px rgba(244,114,182,.4)' },
    badge: { background: 'rgba(244,114,182,.1)', borderColor: 'rgba(244,114,182,.2)', color: 'var(--accent-pink)' },
  },
};

export default function Education() {
  return (
    <section id="education">
      <Reveal className="section-label">Academic Journey</Reveal>
      <Reveal as="h2" className="section-title">My <span className="gradient-text">Education</span></Reveal>
      <div className="timeline">
        {education.map((item) => {
          const accent = item.accent ? accents[item.accent] : null;
          return (
            <Reveal key={item.degree} className="timeline-item" delay={item.delay}>
              <div className="timeline-dot" style={accent?.dot} />
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-card">
                <div className="timeline-degree">{item.degree}</div>
                <div className="timeline-school">{item.school}</div>
                <div className="timeline-desc">{item.desc}</div>
                <span className="timeline-badge" style={accent?.badge}>{item.badge}</span>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
