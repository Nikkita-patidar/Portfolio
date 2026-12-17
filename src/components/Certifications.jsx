import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import { achievements, certifications } from '../data/portfolioData';

/** One certification/achievement card. Becomes a link if `link` is set. */
function MilestoneCard({ icon, title, subtitle, link, delay }) {
  const content = (
    <>
      <span className="icon-badge">
        <Icon name={icon} size={20} />
      </span>
      <div>
        <h4 className="milestone__title">{title}</h4>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
      {link && <Icon name="external" size={16} className="milestone__arrow" />}
    </>
  );

  return (
    <Reveal as="li" delay={delay}>
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer" className="card glass milestone milestone--link">
          {content}
        </a>
      ) : (
        <div className="card glass milestone">{content}</div>
      )}
    </Reveal>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="section section--alt" aria-labelledby="certs-title">
      <div className="container">
        <SectionHeader
          id="certs-title"
          eyebrow="Certifications & Achievements"
          title="Learning Milestones"
        />

        <div className="milestones">
          <div>
            <h3 className="milestones__heading">
              <Icon name="award" size={20} /> Certifications
            </h3>
            <ul className="milestones__list">
              {certifications.map((c, i) => (
                <MilestoneCard key={c.title} icon="award" title={c.title} subtitle={c.issuer} link={c.link} delay={i * 80} />
              ))}
            </ul>
          </div>

          <div>
            <h3 className="milestones__heading">
              <Icon name="trophy" size={20} /> Achievements
            </h3>
            <ul className="milestones__list">
              {achievements.map((a, i) => (
                <MilestoneCard key={a.title} icon="trophy" title={a.title} link={a.link} delay={i * 80} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
