import { motion } from 'framer-motion'
import { certifications } from '../../../data/engineer'
import { ScrollReveal } from '../../shared/ScrollReveal'

export function EngineerCertifications() {
  return (
    <section id="certifications">
      <ScrollReveal>
        <p className="section-label">// certifications</p>
        <h2 className="section-title">Credentials</h2>
      </ScrollReveal>
      <motion.div className="certs-grid">
        {certifications.map((cert, i) => (
          <ScrollReveal key={cert.name} delay={i * 0.08}>
            <motion.div
              className="cert-card glass"
              data-cursor="hover"
              whileHover={{ rotateY: 5, rotateX: -5 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <span className="cert-year">{cert.year}</span>
              <h3>{cert.name}</h3>
              <p>{cert.issuer}</p>
            </motion.div>
          </ScrollReveal>
        ))}
      </motion.div>
      <style>{`
        .certs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.25rem;
        }
        .cert-card {
          padding: 1.5rem;
          border-radius: 12px;
        }
        .cert-year {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          color: var(--accent);
        }
        .cert-card h3 {
          font-size: 1rem;
          margin: 0.5rem 0 0.25rem;
        }
        .cert-card p {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
      `}</style>
    </section>
  )
}
