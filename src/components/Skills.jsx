import { SKILLS } from '../data'

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <p className="section-label">Skills</p>
        <h2 className="section-title">Tech Stack</h2>

        <div className="skills-grid">
          {SKILLS.map(cat => (
            <div key={cat.category} className="skill-category fade-in">
              <div className="skill-category-name">{cat.category}</div>
              <div className="skill-tags">
                {cat.items.map(item => (
                  <span key={item} className="skill-tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
