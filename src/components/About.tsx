import { education } from '../data/portfolio'

export function About() {
  return <section id="about" className="section about" aria-labelledby="about-title">
    <div><p className="section-kicker">About</p><h2 id="about-title">Engineering with a language-aware perspective.</h2>
      <p>I moved from linguistics into software engineering, bringing a lasting interest in how people communicate with the systems they use.</p>
      <p>Today I work across frontend craft, backend integrations, and AI automation to build products that are understandable, useful, and grounded in real workflows.</p>
    </div>
    <div className="education"><h3>Education</h3>{education.map((item) => <article key={item.school}>
      <p className="timeline-period">{item.period}</p><h4>{item.school}</h4><p>{item.credential}</p>
    </article>)}</div>
  </section>
}
