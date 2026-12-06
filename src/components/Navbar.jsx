import { Icon } from './Icons.jsx';
import { navLinks } from '../data/portfolio.js';
import { cvUrl, cvDownloadName } from '../data/assets.js';

export default function Navbar({ active, isDark, menuOpen, onToggleTheme, onOpenMenu }) {
  return (
    <nav>
      <div className="nav-inner">
        <a href="#hero" className="nav-logo">Portfolio</a>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className={active === link.id ? 'active' : ''}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <button className="theme-btn" aria-label="Toggle theme" onClick={onToggleTheme}>
            <Icon name={isDark ? 'sun' : 'moon'} size={17} />
          </button>
          <a href={cvUrl} download={cvDownloadName} className="nav-resume">
            <Icon name="download" size={15} /> Resume
          </a>
          <a href="#contact" className="nav-cta">Hire Me</a>
          <button className="hamburger" aria-label="Open menu" aria-expanded={menuOpen} onClick={onOpenMenu}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}
