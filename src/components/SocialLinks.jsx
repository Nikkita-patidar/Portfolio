import Icon from './Icon';
import { socials } from '../data/portfolioData';

/** GitHub / LinkedIn / Email icon links — reused in Hero, Contact and Footer. */
export default function SocialLinks({ className = '' }) {
  const links = [
    { name: 'GitHub', href: socials.github, icon: 'github', external: true },
    { name: 'LinkedIn', href: socials.linkedin, icon: 'linkedin', external: true },
    { name: 'Email', href: `mailto:${socials.email}`, icon: 'mail', external: false },
  ];

  return (
    <ul className={`social-links ${className}`.trim()}>
      {links.map((link) => (
        <li key={link.name}>
          <a
            href={link.href}
            className="social-link"
            aria-label={link.name}
            title={link.name}
            {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
          >
            <Icon name={link.icon} size={20} />
          </a>
        </li>
      ))}
    </ul>
  );
}
