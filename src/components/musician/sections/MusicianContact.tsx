import { motion } from 'framer-motion'
import { ScrollReveal } from '../../shared/ScrollReveal'

export function MusicianContact() {
  return (
    <section id="contact" className="musician-contact">
      <ScrollReveal>
        <p className="section-label">Connect</p>
        <h2 className="section-title">Let&apos;s make music</h2>
        <p className="contact-poetry">
          Whether it&apos;s a gig, a session, or a conversation about jazz —
          I&apos;d love to hear from you.
        </p>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <motion.div className="contact-cards">
          <a href="mailto:music@example.com" className="contact-card" data-cursor="hover">
            <span>Email</span>
            <strong>music@example.com</strong>
          </a>
          <a href="#" className="contact-card" data-cursor="hover">
            <span>Instagram</span>
            <strong>@jazzguitarist</strong>
          </a>
          <a href="#" className="contact-card" data-cursor="hover">
            <span>Booking</span>
            <strong>Available for events</strong>
          </a>
        </motion.div>
      </ScrollReveal>
      <footer className="world-footer musician-footer">
        <p>© 2025 · Musician Mode · Played with heart</p>
      </footer>
      <style>{`
        .musician-contact { padding-bottom: 6rem; }
        .contact-poetry {
          font-family: var(--font-display);
          font-size: 1.2rem;
          font-style: italic;
          color: var(--text-muted);
          margin: -2rem 0 2.5rem;
          max-width: 480px;
          line-height: 1.7;
        }
        .contact-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }
        .contact-card {
          padding: 1.75rem;
          border: 1px solid var(--border);
          border-radius: 12px;
          transition: background 0.3s, border-color 0.3s;
        }
        .contact-card:hover {
          background: rgba(212,165,116,0.08);
          border-color: var(--accent);
        }
        .contact-card span {
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--accent);
        }
        .contact-card strong {
          display: block;
          margin-top: 0.5rem;
          font-family: var(--font-serif);
          font-size: 1.1rem;
        }
        .musician-footer {
          margin-top: 4rem;
          padding-top: 2rem;
          border-top: 1px solid var(--border);
          text-align: center;
          font-size: 0.85rem;
          color: var(--text-muted);
          font-style: italic;
        }
      `}</style>
    </section>
  )
}
