import { motion } from 'framer-motion'
import { projects } from '../../../data/engineer'
import { ScrollReveal } from '../../shared/ScrollReveal'

export function EngineerProjects() {
  return (
    <section id="projects">
      <ScrollReveal>
        <p className="section-label">// projects</p>
        <h2 className="section-title">Selected work</h2>
      </ScrollReveal>
      <motion.div className="projects-grid" layout>
        {projects.map((project, i) => (
          <ScrollReveal key={project.id} delay={i * 0.08}>
            <motion.article
              className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
              data-cursor="hover"
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <motion.div
                className="project-preview"
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className="project-preview__glow"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <motion.div className="project-preview__mock">
                  <div className="mock-bar" />
                  <motion.div
                    className="mock-content"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {project.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </motion.div>
                </motion.div>
              </motion.div>
              <motion.div className="project-body">
                <h3>{project.title}</h3>
                <p className="project-tagline">{project.tagline}</p>
                <p className="project-desc">{project.description}</p>
                <div className="project-links">
                  <a href={project.github} data-cursor="hover">
                    GitHub ↗
                  </a>
                  {project.live && (
                    <a href={project.live} data-cursor="hover">
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.article>
          </ScrollReveal>
        ))}
      </motion.div>
      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        .project-card {
          background: var(--glass);
          border: 1px solid var(--border);
          border-radius: 16px;
          overflow: hidden;
          transition: box-shadow 0.3s;
        }
        .project-card:hover {
          box-shadow: 0 24px 60px rgba(99,102,241,0.15);
        }
        .project-card--featured {
          grid-column: span 2;
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .project-preview {
          aspect-ratio: 16/10;
          background: linear-gradient(135deg, #0c0c18, #14102a);
          position: relative;
          overflow: hidden;
        }
        .project-preview__glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 30% 30%, rgba(99,102,241,0.3), transparent 60%);
        }
        .project-preview__mock {
          position: absolute;
          inset: 1rem;
          background: rgba(0,0,0,0.4);
          border-radius: 8px;
          border: 1px solid var(--border);
          padding: 1rem;
        }
        .mock-bar {
          height: 8px;
          width: 40%;
          background: var(--accent);
          border-radius: 4px;
          margin-bottom: 1rem;
          opacity: 0.6;
        }
        .mock-content {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .mock-content span {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          padding: 0.25rem 0.5rem;
          background: rgba(99,102,241,0.2);
          border-radius: 4px;
          color: #a5b4fc;
        }
        .project-body {
          padding: 1.5rem;
        }
        .project-body h3 {
          font-size: 1.25rem;
          margin-bottom: 0.35rem;
        }
        .project-tagline {
          font-size: 0.85rem;
          color: var(--accent);
          margin-bottom: 0.75rem;
        }
        .project-desc {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 1rem;
        }
        .project-links {
          display: flex;
          gap: 1.5rem;
        }
        .project-links a {
          font-size: 0.85rem;
          color: var(--accent);
          font-weight: 500;
        }
        .project-links a:hover { text-decoration: underline; }
        @media (max-width: 768px) {
          .projects-grid { grid-template-columns: 1fr; }
          .project-card--featured {
            grid-column: span 1;
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
