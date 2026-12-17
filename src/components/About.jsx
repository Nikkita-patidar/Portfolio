import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import { about, personal } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader id="about-title" eyebrow="About Me" title="Who I Am" />

        <div className="about__grid">
          <Reveal className="about__text">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <Reveal className="about__side" delay={120}>
            <div className="card glass objective-card">
              <h3 className="card__title">
                <Icon name="zap" size={18} /> Career Objective
              </h3>
              <p>{personal.objective}</p>
            </div>

            <dl className="highlights">
              {about.highlights.map((h) => (
                <div key={h.label} className="card glass highlight">
                  <dt>{h.label}</dt>
                  <dd>{h.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
