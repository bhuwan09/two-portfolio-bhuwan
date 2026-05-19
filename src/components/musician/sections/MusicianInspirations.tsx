import { motion } from 'framer-motion'
import { inspirations } from '../../../data/musician'
import { ScrollReveal } from '../../shared/ScrollReveal'

export function MusicianInspirations() {
  return (
    <section id="inspirations">
      <ScrollReveal>
        <p className="section-label">Influences</p>
        <h2 className="section-title">Inspirations</h2>
      </ScrollReveal>
      <motion.div className="inspirations-carousel">
        {inspirations.map((person, i) => (
          <ScrollReveal key={person.name} delay={i * 0.1}>
            <motion.blockquote
              className="inspiration-card"
              data-cursor="hover"
              whileHover={{ y: -6 }}
            >
              <cite>{person.name}</cite>
              <span className="inspiration-era">{person.era}</span>
              <p>&ldquo;{person.note}&rdquo;</p>
            </motion.blockquote>
          </ScrollReveal>
        ))}
      </motion.div>
      <style>{`
        .inspirations-carousel {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.25rem;
        }
        .inspiration-card {
          padding: 2rem 1.5rem;
          background: rgba(26, 18, 8, 0.5);
          border-left: 3px solid var(--accent);
          border-radius: 0 12px 12px 0;
        }
        .inspiration-card cite {
          font-family: var(--font-serif);
          font-size: 1.25rem;
          font-style: normal;
          font-weight: 600;
          display: block;
        }
        .inspiration-era {
          font-size: 0.75rem;
          color: var(--accent);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .inspiration-card p {
          margin-top: 1rem;
          font-style: italic;
          color: var(--text-muted);
          line-height: 1.6;
        }
      `}</style>
    </section>
  )
}
