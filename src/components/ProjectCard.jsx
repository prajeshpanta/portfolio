import Reveal from './Reveal.jsx';
import { Icon, GithubIcon } from './Icons.jsx';

// 3D tilt on hover (mouse only), exactly like the original data-tilt behaviour.
const canTilt = () => window.matchMedia('(pointer:fine)').matches;

function onTilt(e) {
  if (!canTilt()) return;
  const card = e.currentTarget;
  const r = card.getBoundingClientRect();
  const x = e.clientX - r.left - r.width / 2;
  const y = e.clientY - r.top - r.height / 2;
  card.style.transform = `perspective(1000px) rotateX(${(-y / r.height) * 7}deg) rotateY(${(x / r.width) * 7}deg) translateY(-5px)`;
}

function onTiltEnd(e) {
  if (!canTilt()) return;
  e.currentTarget.style.transform = '';
}

export default function ProjectCard({ project }) {
  const { badge } = project;
  return (
    <Reveal className="project-card" delay={project.delay} data-tilt="" onMouseMove={onTilt} onMouseLeave={onTiltEnd}>
      <div className={`project-badge${badge.className ? ` ${badge.className}` : ''}`} style={badge.style}>
        <Icon name={badge.icon} size={10} /> {badge.label}
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.desc}</p>
      <div className="tech-stack">
        {project.tech.map((t) => (
          <span key={t} className="tech-tag">{t}</span>
        ))}
      </div>
      <div className="project-footer">
        <a href={project.link} className="project-link" target="_blank" rel="noopener">
          <GithubIcon size={15} /> View on GitHub <Icon name="arrow-right" size={13} />
        </a>
      </div>
    </Reveal>
  );
}
