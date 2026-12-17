import Icon from './Icon';

/**
 * A project card showing only the project name.
 * - With a githubUrl: the whole card is a link that opens the repo in a new tab.
 * - Without one: a non-clickable card labelled "Link coming soon",
 *   so the site never shows a broken link.
 */
export default function ProjectCard({ project, index, style }) {
  const number = String(index + 1).padStart(2, '0');

  const body = (
    <>
      <span className="project-card__number" aria-hidden="true">{number}</span>
      <h3 className="project-card__title">{project.name}</h3>
      <span className="project-card__cta">
        <Icon name="github" size={18} />
        {project.githubUrl ? 'View on GitHub' : 'Link coming soon'}
        {project.githubUrl && <Icon name="external" size={15} className="project-card__arrow" />}
      </span>
    </>
  );

  if (!project.githubUrl) {
    return (
      <li className="card project-card project-card--pending pop-in" style={style}>
        {body}
      </li>
    );
  }

  return (
    <li className="pop-in" style={style}>
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="card glass project-card"
        aria-label={`${project.name} — view source code on GitHub (opens in a new tab)`}
      >
        {body}
      </a>
    </li>
  );
}
