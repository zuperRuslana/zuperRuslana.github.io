import { projects } from '../data/portfolio'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  return <section id="projects" className="section" aria-labelledby="projects-title">
    <p className="section-kicker">Selected engineering</p>
    <h2 id="projects-title">Products, agents, and systems built end to end.</h2>
    <div className="project-grid">
      {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
    </div>
  </section>
}
