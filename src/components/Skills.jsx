import { useState } from 'react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import { skillCategories } from '../data/portfolioData';

/**
 * Skill cards grouped by category. The tab bar lets visitors focus on
 * one category ("interactive skill categories"). No percentages are
 * shown on purpose — only the technologies themselves.
 */
export default function Skills() {
  const [activeId, setActiveId] = useState('all');

  const visible =
    activeId === 'all' ? skillCategories : skillCategories.filter((c) => c.id === activeId);

  return (
    <section id="skills" className="section section--alt" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader
          id="skills-title"
          eyebrow="Technical Skills"
          title="Technologies I Work With"
          subtitle="Pick a category to focus on it."
        />

        <Reveal className="filter-bar" role="group" aria-label="Filter skills by category">
          <button
            type="button"
            className={`chip ${activeId === 'all' ? 'is-active' : ''}`}
            aria-pressed={activeId === 'all'}
            onClick={() => setActiveId('all')}
          >
            All
          </button>
          {skillCategories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`chip ${activeId === c.id ? 'is-active' : ''}`}
              aria-pressed={activeId === c.id}
              onClick={() => setActiveId(c.id)}
            >
              {c.title}
            </button>
          ))}
        </Reveal>

        {/* `key` forces a re-mount so the cards re-animate when the filter changes */}
        <div className="skills__grid" key={activeId}>
          {visible.map((cat, i) => (
            <article key={cat.id} className="card glass skill-card pop-in" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="skill-card__head">
                <span className="icon-badge">
                  <Icon name={cat.icon} size={22} />
                </span>
                <h3 className="card__title">{cat.title}</h3>
              </div>
              <ul className="tag-list">
                {cat.skills.map((s) => (
                  <li key={s} className="tag">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
