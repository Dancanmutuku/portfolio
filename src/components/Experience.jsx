import { EXPERIENCE } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <p className="section-label">Experience</p>
        <h2 className="section-title">Work History</h2>

        <div className="timeline">
          {EXPERIENCE.map(exp => (
            <div key={exp.id} className="timeline-item fade-in">
              <div className="timeline-period">{exp.period}</div>
              <div className="timeline-role">{exp.role}</div>
              <div className="timeline-company">
                {exp.company}
                <span>— {exp.location}</span>
              </div>

              <ul className="timeline-bullets">
                {exp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="timeline-tags">
                {exp.tags.map(tag => (
                  <span key={tag} className="timeline-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
