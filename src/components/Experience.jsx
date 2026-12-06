import { Fragment } from 'react';
import Reveal from './Reveal.jsx';
import { Icon } from './Icons.jsx';
import { experience } from '../data/portfolio.js';
import { certificateUrl, certificateDownloadName } from '../data/assets.js';

export default function Experience() {
  return (
    <section id="experience">
      <Reveal className="section-label">Career So Far</Reveal>
      <Reveal as="h2" className="section-title">Work <span className="gradient-text">Experience</span></Reveal>
      <Reveal as="p" style={{ color: 'var(--text-secondary)', maxWidth: '520px', marginTop: '.5rem', fontSize: '.93rem' }}>
        Hands-on industry experience building and maintaining real-world web applications.
      </Reveal>
      <div className="exp-list">
        {experience.map((job) => (
          <Reveal key={job.company} className="exp-card">
            <div className="exp-header">
              <div className="exp-role-block">
                <div className="exp-logo"><Icon name="briefcase" size={24} /></div>
                <div>
                  <div className="exp-title">{job.title}</div>
                  <div className="exp-company">{job.company}</div>
                </div>
              </div>
              <div className="exp-meta">
                <span><Icon name="calendar" size={13} /> {job.period}</span>
                <span><Icon name="map-pin" size={13} /> {job.location}</span>
                {job.workType && <span>{job.workType}</span>}
              </div>
            </div>
            <div className="exp-progression">
              {job.stages.map((stage, i) => (
                <Fragment key={stage.label}>
                  {i > 0 && <span className="exp-arrow"><Icon name="arrow-right" size={14} /></span>}
                  <span className={`exp-stage ${stage.current ? 'current' : 'past'}`}>
                    <Icon name={stage.icon} size={13} /> {stage.label}
                  </span>
                </Fragment>
              ))}
            </div>
            <ul className="exp-points">
              {job.points.map((point) => (
                <li key={point.slice(0, 30)}><Icon name="check-circle-2" size={15} /> {point}</li>
              ))}
            </ul>
            {job.certLabel && (
              <a href={certificateUrl} download={certificateDownloadName} className="exp-cert-link" target="_blank" rel="noopener">
                <Icon name="award" size={15} /> {job.certLabel}
              </a>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
