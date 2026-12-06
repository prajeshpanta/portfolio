import Reveal from './Reveal.jsx';
import ContactForm from './ContactForm.jsx';
import { Icon, GithubIcon } from './Icons.jsx';
import { person } from '../data/portfolio.js';
import { cvUrl, cvDownloadName } from '../data/assets.js';

function ContactItem({ href, icon, label, value, external }) {
  const inner = (
    <>
      <div className="contact-link-icon">{icon}</div>
      <div>
        <div className="contact-link-label">{label}</div>
        <div className="contact-link-value">{value}</div>
      </div>
    </>
  );
  if (!href) return <div className="contact-link-item">{inner}</div>;
  return (
    <a href={href} className="contact-link-item" {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
      {inner}
    </a>
  );
}

export default function Contact() {
  return (
    <section id="contact" style={{ background: 'var(--bg-secondary)', maxWidth: '100%', paddingLeft: 0, paddingRight: 0 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '5rem 1.5rem' }}>
        <Reveal className="section-label">Get In Touch</Reveal>
        <Reveal as="h2" className="section-title">Let's <span className="gradient-text">Connect</span></Reveal>
        <div className="contact-layout">
          <Reveal className="contact-info">
            <h3>Open to opportunities</h3>
            <p>
              Whether you're looking for a developer to join your team, want to collaborate on an AI project, or just
              want to say hello — my inbox is always open.
            </p>
            <div className="contact-links">
              <ContactItem href={`mailto:${person.email}`} icon={<Icon name="mail" size={17} />} label="Email" value={person.email} />
              <ContactItem href={`tel:${person.phone}`} icon={<Icon name="phone" size={17} />} label="Phone" value={person.phone} />
              <ContactItem icon={<Icon name="map-pin" size={17} />} label="Location" value={person.location} />
              <ContactItem href={person.github} external icon={<GithubIcon size={17} />} label="GitHub" value="github.com/prajeshpanta" />
            </div>
            <div className="contact-resume-card">
              <div className="contact-resume-text">
                <div className="contact-link-icon"><Icon name="file-text" size={17} /></div>
                <div>
                  <div className="contact-resume-title">Want the full picture?</div>
                  <div className="contact-resume-sub">Grab my resume — experience, projects & skills in one PDF.</div>
                </div>
              </div>
              <a href={cvUrl} download={cvDownloadName} className="btn-outline">
                <Icon name="download" size={15} /> Download CV
              </a>
            </div>
          </Reveal>
          <Reveal className="contact-form-card" delay={2}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
