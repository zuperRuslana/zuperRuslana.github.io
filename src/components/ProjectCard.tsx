import type { Project } from '../data/portfolio'

export function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card">
    <div className="project-meta">
      <span>{project.index} · {project.type}</span>
      <span className={`status status-${project.access}`}>
        {project.access === 'private' ? 'Private case study' : 'Public project'}
      </span>
    </div>
    <h3>{project.name}</h3>
    <p>{project.summary}</p>
    <ul className="project-highlights">
      {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
    </ul>
    <ul className="technology-list" aria-label={`${project.name} technologies`}>
      {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
    </ul>
    {(project.sourceUrl || project.demoUrl) && <div className="project-links">
      {project.sourceUrl && <a href={project.sourceUrl} aria-label={`${project.name} source on GitHub`}>Source <span aria-hidden="true">↗</span></a>}
      {project.demoUrl && <a href={project.demoUrl} aria-label={`${project.name} live demo`}>Live demo <span aria-hidden="true">↗</span></a>}
    </div>}
  </article>
}
