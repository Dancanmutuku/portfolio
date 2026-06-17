import { PROJECTS } from '../data'

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <p className="section-label">Projects</p>
        <h2 className="section-title">Selected Work</h2>

        <div className="projects-grid">
          {PROJECTS.map(p => (
            <div key={p.id} className="project-card fade-in">
              <div className="project-cat">{p.category}</div>
              <div className="project-name">{p.name}</div>
              <p className="project-desc">{p.description}</p>
              <div className="project-stack">
                {p.stack.map(s => <span key={s}>{s}</span>)}
              </div>
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--green)',
                  marginTop: '4px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                ↗ View on GitHub
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
