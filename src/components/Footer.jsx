import { navLinks, footerCopy } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-logo">Portfolio</div>
        <ul className="footer-links">
          {navLinks.map((link) => (
            <li key={link.id}><a href={`#${link.id}`}>{link.label}</a></li>
          ))}
        </ul>
        <p className="footer-copy">{footerCopy}</p>
      </div>
    </footer>
  );
}
