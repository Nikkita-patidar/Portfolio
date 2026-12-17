import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import { dsa } from '../data/portfolioData';

export default function DSA() {
  return (
    <section id="dsa" className="section section--alt" aria-labelledby="dsa-title">
      <div className="container">
        <SectionHeader
          id="dsa-title"
          eyebrow="DSA & Problem Solving"
          title="Data Structures & Algorithms"
          subtitle={dsa.intro}
        />

        <ul className="dsa__grid">
          {dsa.topics.map((topic, i) => (
            <Reveal as="li" key={topic.name} className="dsa-topic" delay={i * 60}>
              <Icon name={topic.icon} size={18} />
              <span>{topic.name}</span>
            </Reveal>
          ))}
        </ul>

        <Reveal className="platforms">
          <h3 className="platforms__title">Coding Profiles</h3>
          <ul className="platforms__list">
            {dsa.platforms.map((p) => (
              <li key={p.name}>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="card glass platform-card">
                    <span className="platform-card__name">{p.name}</span>
                    {p.handle && <span className="platform-card__handle">@{p.handle}</span>}
                    {p.note && <span className="platform-card__note">{p.note}</span>}
                    <span className="platform-card__open">
                      View profile <Icon name="external" size={14} />
                    </span>
                  </a>
                ) : (
                  <div className="card glass platform-card platform-card--placeholder">
                    <span className="platform-card__name">{p.name}</span>
                    {p.note && <span className="platform-card__note">{p.note}</span>}
                    <span className="platform-card__handle">Profile link coming soon</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
