import { useState } from 'react';
import { Icon, GithubIcon, LinkedinIcon, TwitterIcon, MailIcon } from './Icons.jsx';
import useTypewriter from '../hooks/useTypewriter.js';
import { person, roles } from '../data/portfolio.js';
import { cvUrl, cvDownloadName, profileUrl } from '../data/assets.js';

function getGreeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : h < 21 ? 'Good evening' : 'Good night';
}

export default function Hero() {
  const [greeting] = useState(getGreeting);
  const typed = useTypewriter(roles);
  const [heroName] = person.heroNameLines;

  return (
    <section id="hero">
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-greeting">
            <span>{greeting}</span> — Welcome to my portfolio
          </div>
          <h1 className="hero-name">{heroName}</h1>
          <div className="hero-role-wrapper">
            <span className="typewriter">{typed}</span>
          </div>
          <p className="hero-tagline">{person.tagline}</p>
          <div className="hero-ctas">
            <a href="#projects" className="btn-outline"><Icon name="folder-open" size={15} /> View Projects</a>
            <a href={cvUrl} download={cvDownloadName} className="btn-outline"><Icon name="download" size={15} /> Download CV</a>
            <a href={`mailto:${person.email}`} className="btn-outline"><Icon name="mail" size={15} /> Get in Touch</a>
          </div>
          <div className="hero-socials">
            <a href={person.github} className="social-link" target="_blank" rel="noopener" aria-label="GitHub"><GithubIcon /></a>
            <a href={person.linkedin} className="social-link" target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href={person.twitter} className="social-link" target="_blank" rel="noopener" aria-label="Twitter"><TwitterIcon /></a>
            <a href={`mailto:${person.email}`} className="social-link" aria-label="Email"><MailIcon /></a>
          </div>
        </div>
        <div className="hero-image-wrap">
          <div className="hero-image-inner">
            <img src={profileUrl} alt={person.fullName} loading="eager" />
          </div>
        </div>
      </div>
    </section>
  );
}
