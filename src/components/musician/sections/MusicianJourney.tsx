import { motion } from 'framer-motion'
import { musicalJourney } from '../../../data/musician'
import { ScrollReveal } from '../../shared/ScrollReveal'

export function MusicianJourney() {
  return (
    <section id="journey">
      <ScrollReveal>
        <p className="section-label">Musical Journey</p>
        <h2 className="section-title">The path to jazz</h2>
      </ScrollReveal>
      <div className="journey-flow">
        {musicalJourney.map((chapter, i) => (
          <ScrollReveal key={chapter.year} delay={i * 0.12}>
            <article className="journey-card">
              <span className="journey-year">{chapter.year}</span>
              <h3>{chapter.title}</h3>
              <p>{chapter.description}</p>
              <motion.div className="journey-line" />
            </article>
          </ScrollReveal>
        ))}
      </div>
      <style>{`
        .journey-flow {
          display: flex;
          flex-direction: column;
          gap: 0;
        }
        .journey-card {
          position: relative;
          padding: 2.5rem 0 2.5rem 4rem;
          border-left: 1px solid rgba(212,165,116,0.2);
        }
        .journey-year {
          position: absolute;
          left: -1.5rem;
          top: 2.5rem;
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-style: italic;
          color: var(--accent);
          background: var(--bg-primary);
          padding: 0 0.5rem;
        }
        .journey-card h3 {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          margin-bottom: 0.75rem;
        }
        .journey-card p {
          color: var(--text-muted);
          line-height: 1.8;
          font-size: 1.05rem;
          max-width: 560px;
        }
        .journey-line {
          position: absolute;
          left: -4px;
          top: 2.5rem;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 20px var(--accent-glow);
        }
      `}</style>
    </section>
  )
}
