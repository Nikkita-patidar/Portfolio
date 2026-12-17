import Reveal from './Reveal';

/** Consistent heading used at the top of every section. */
export default function SectionHeader({ eyebrow, title, subtitle, id }) {
  return (
    <Reveal className="section-header">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}
