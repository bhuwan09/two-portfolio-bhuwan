import { motion } from 'framer-motion'
import { performances } from '../../../data/musician'
import { ScrollReveal } from '../../shared/ScrollReveal'

export function MusicianPerformances() {
  return (
    <section id="performances">
      <ScrollReveal>
        <p className="section-label">From my repertoire</p>
        <h2 className="section-title">Performances</h2>
      </ScrollReveal>
      <div className="performances-grid">
        {performances.map((perf, i) => (
          <ScrollReveal key={perf.venue} delay={i * 0.1}>
            <motion.article
              className="perf-card"
              data-cursor="hover"
              whileHover={{ scale: 1.02 }}
            >
              <span className="perf-type">{perf.type}</span>
              <h3>{perf.venue}</h3>
              {perf.date && <span>{perf.date}</span>}
              <p>{perf.description}</p>
            </motion.article>
          </ScrollReveal>
        ))}
      </div>
      <style>{`
        .performances-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1.5rem;
        }
        .perf-card {
          padding: 2rem;
          background: linear-gradient(145deg, rgba(26,18,8,0.8), rgba(20,16,12,0.9));
          border: 1px solid var(--border);
          border-radius: 12px;
          transition: box-shadow 0.3s;
        }
        .perf-card:hover {
          box-shadow: 0 20px 50px rgba(0,0,0,0.4), 0 0 60px rgba(212,165,116,0.1);
        }
        .perf-type {
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--accent);
        }
        .perf-card h3 {
          font-family: var(--font-serif);
          font-size: 1.35rem;
          margin: 0.75rem 0 0.35rem;
        }
        .perf-card time {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-style: italic;
        }
        .perf-card p {
          margin-top: 1rem;
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.7;
        }
      `}</style>
    </section>
  )
}
