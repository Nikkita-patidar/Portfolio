import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';
import { projects } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader
          id="projects-title"
          eyebrow="Projects"
          title="Things I've Built"
          subtitle="Click a project to view its source code on GitHub."
        />

        <ul className="projects__grid">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={i}
              style={{ animationDelay: `${i * 80}ms` }}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
