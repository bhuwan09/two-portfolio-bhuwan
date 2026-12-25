import { motion } from 'framer-motion'
import { experience } from '../../../data/engineer'
import { ScrollReveal } from '../../shared/ScrollReveal'

export function EngineerExperience() {
  return (
    <section id="experience">
      <ScrollReveal>
        <p className="section-label">// experience</p>
        <h2 className="section-title">Research and development</h2>
      </ScrollReveal>
      <div className="timeline">
        {experience.map((job, i) => (
          <ScrollReveal key={job.company} delay={i * 0.1}>
            <article className="timeline-item">
              <motion.div
                className="timeline-dot"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
              />
              <div className="timeline-content glass">
                <span className="timeline-period">{job.period}</span>
                <h3>{job.role}</h3>
                <p className="timeline-company">{job.company}</p>
                <ul>
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
      <style>{`
        .timeline {
          position: relative;
          padding-left: 2rem;
          border-left: 1px solid var(--border);
        }
        .timeline-item {
          position: relative;
          margin-bottom: 2rem;
        }
        .timeline-dot {
          position: absolute;
          left: -2.35rem;
          top: 1.5rem;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 20px var(--accent-glow);
        }
        .timeline-content {
          padding: 1.75rem;
          border-radius: 12px;
        }
        .timeline-period {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.75rem;
          color: var(--accent);
        }
        .timeline-content h3 {
          font-size: 1.2rem;
          margin: 0.5rem 0 0.25rem;
        }
        .timeline-company {
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }
        .timeline-content ul {
          list-style: none;
        }
        .timeline-content li {
          position: relative;
          padding-left: 1.25rem;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.6;
        }
        .timeline-content li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: var(--accent);
        }
      `}</style>
    </section>
  )
}
