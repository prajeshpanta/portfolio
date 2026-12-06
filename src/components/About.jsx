import Reveal from './Reveal.jsx';
import { Icon } from './Icons.jsx';
import { aboutParagraphs, highlights } from '../data/portfolio.js';

export default function About() {
  return (
    <div className="about-strip" id="about">
      <div className="about-strip-inner">
        <Reveal className="about-text">
          <div className="section-label">About Me</div>
          <h2 className="section-title">Engineering the <span className="gradient-text">future</span></h2>
          {aboutParagraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>
        <div className="about-highlights">
          {highlights.map((h) => (
            <Reveal key={h.title} className="highlight-card" delay={h.delay}>
              <div className="highlight-icon"><Icon name={h.icon} size={17} /></div>
              <div className="highlight-title">{h.title}</div>
              <div className="highlight-sub">{h.sub}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
