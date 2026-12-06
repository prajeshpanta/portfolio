import Reveal from './Reveal.jsx';
import ProjectCard from './ProjectCard.jsx';
import GithubProjects from './GithubProjects.jsx';
import { projects } from '../data/portfolio.js';

export default function Projects() {
  return (
    <section id="projects">
      <Reveal className="section-label">Featured Work</Reveal>
      <Reveal as="h2" className="section-title">Things I've <span className="gradient-text">Built</span></Reveal>
      <Reveal as="p" style={{ color: 'var(--text-secondary)', maxWidth: '520px', marginTop: '.5rem', fontSize: '.93rem' }}>
        A selection of my most significant projects, from deep learning research to production-ready systems.
      </Reveal>
      <div className="projects-grid">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
      <GithubProjects />
    </section>
  );
}
