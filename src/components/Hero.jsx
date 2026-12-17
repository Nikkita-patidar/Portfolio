import Icon from './Icon';
import SocialLinks from './SocialLinks';
import { personal } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__greeting">Hello, I&apos;m</p>
          <h1 className="hero__name">{personal.name}</h1>
          {/* each role stays on one line; the dot separators are added in CSS */}
          <p className="hero__roles">
            {personal.roles.map((role) => (
              <span key={role} className="hero__role">{role}</span>
            ))}
          </p>

          <p className="hero__headline gradient-text">{personal.headline}</p>
          <p className="hero__intro">{personal.intro}</p>

          <div className="hero__cta">
            <a href="#projects" className="btn btn--primary">
              View Projects <Icon name="arrowRight" size={18} />
            </a>
            <a href={personal.resumeUrl} download={personal.resumeFileName} className="btn btn--ghost">
              <Icon name="download" size={18} /> Download Resume
            </a>
          </div>

          <SocialLinks className="hero__socials" />
        </div>

        <div className="hero__visual">
          <div className="avatar">
            <div className="avatar__halo" aria-hidden="true" />
            {personal.profileImage ? (
              <img
                src={personal.profileImage}
                alt={`Portrait of ${personal.name}`}
                className="avatar__img"
                width="340"
                height="340"
              />
            ) : (
              <div className="avatar__placeholder" role="img" aria-label="Profile photo placeholder">
                {personal.initials}
              </div>
            )}
            <div className="avatar__badge">
              <Icon name="grad" size={16} />
              {personal.education}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
