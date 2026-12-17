import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container">
        <SectionHeader id="education-title" eyebrow="Education" title="Academic Journey" />

        <ol className="timeline">
          {education.map((item, i) => (
            <Reveal as="li" key={`${item.degree}-${item.period}`} className="timeline__item" delay={i * 100}>
              <span className="timeline__dot" aria-hidden="true" />
              <div className="card glass timeline__card">
                <div className="timeline__top">
                  <span className="timeline__period">{item.period}</span>
                  {item.score && <span className="timeline__score">{item.score}</span>}
                </div>
                <h3 className="card__title">{item.degree}</h3>
                <p className="timeline__institution">{item.institution}</p>
                <p className="timeline__place">
                  <Icon name="mapPin" size={15} /> {item.place}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
