import SocialLinks from './SocialLinks';
import { navLinks, personal } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="navbar__brand">
            <span className="brand-mark">{personal.initials}</span>
            <span className="brand-name">{personal.name}</span>
          </a>
          <p className="muted">{personal.headline}</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="footer__links">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinks />
      </div>
      <p className="footer__copy">
        © {year} {personal.name}. Built with React.
      </p>
    </footer>
  );
}
