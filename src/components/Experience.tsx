import { experience } from '../data/portfolio'

export function Experience() {
  return <section id="experience" className="section" aria-labelledby="experience-title">
    <p className="section-kicker">Experience</p>
    <h2 id="experience-title">Building toward useful, production-minded software.</h2>
    <div className="timeline">{experience.map((item) => <article key={`${item.company}-${item.role}`}>
      <p className="timeline-period">{item.period}</p>
      <div><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><p>{item.summary}</p></div>
    </article>)}</div>
  </section>
}
