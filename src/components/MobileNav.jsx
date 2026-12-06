import { Icon } from './Icons.jsx';
import { navLinks } from '../data/portfolio.js';
import { cvUrl, cvDownloadName } from '../data/assets.js';

const hireMeStyle = {
  fontSize: '1.1rem',
  padding: '.6rem 1.4rem',
  background: 'var(--gradient-main)',
  WebkitBackgroundClip: 'unset',
  WebkitTextFillColor: 'white',
  backgroundClip: 'unset',
  color: 'white',
  borderRadius: '12px',
  fontWeight: 700,
  opacity: 1,
  marginTop: '1rem',
};

export default function MobileNav({ open, onClose }) {
  return (
    <nav className={`mobile-nav${open ? ' open' : ''}`} id="mobile-nav" aria-label="Mobile navigation">
      <button className="mobile-nav-close" aria-label="Close menu" onClick={onClose}>
        <Icon name="x" size={24} />
      </button>
      {navLinks.map((link) => (
        <a key={link.id} href={`#${link.id}`} className="mobile-link" onClick={onClose}>
          {link.label}
        </a>
      ))}
      <a href={cvUrl} download={cvDownloadName} className="mobile-link" style={{ fontSize: '1.1rem' }} onClick={onClose}>
        Download CV
      </a>
      <a href="#contact" className="mobile-link" style={hireMeStyle} onClick={onClose}>
        Hire Me
      </a>
    </nav>
  );
}
