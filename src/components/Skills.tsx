import { skillGroups } from '../data/portfolio'

export function Skills() {
  return <section id="skills" className="section" aria-labelledby="skills-title">
    <p className="section-kicker">Technical toolkit</p>
    <h2 id="skills-title">Across the product stack.</h2>
    <div className="skill-grid">{skillGroups.map((group) => <article key={group.title}>
      <h3>{group.title}</h3>
      <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
    </article>)}</div>
  </section>
}
