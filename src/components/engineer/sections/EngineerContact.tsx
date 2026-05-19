import { motion } from 'framer-motion'
import { ScrollReveal } from '../../shared/ScrollReveal'

export function EngineerContact() {
  return (
    <section id="contact" className="engineer-contact">
      <ScrollReveal>
        <p className="section-label">// contact</p>
        <h2 className="section-title">Let&apos;s build something</h2>
        <p className="contact-intro">
          Open to engineering roles, consulting, and ambitious collaborations.
        </p>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <motion.form
          className="contact-form glass"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="form-row">
            <label>
              <span>$ name</span>
              <input type="text" placeholder="Your name" />
            </label>
            <label>
              <span>$ email</span>
              <input type="email" placeholder="you@company.com" />
            </label>
          </div>
          <label>
            <span>$ message</span>
            <textarea rows={4} placeholder="Tell me about your project..." />
          </label>
          <motion.button
            type="submit"
            className="btn btn--primary"
            data-cursor="hover"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Send Message →
          </motion.button>
        </motion.form>
        <div className="contact-links">
          <a href="mailto:hello@example.com" data-cursor="hover">hello@example.com</a>
          <a href="#" data-cursor="hover">GitHub</a>
          <a href="#" data-cursor="hover">LinkedIn</a>
        </div>
      </ScrollReveal>
      <footer className="world-footer">
        <p>© 2025 · Engineer Mode · Crafted with precision</p>
      </footer>
      <style>{`
        .engineer-contact { padding-bottom: 4rem; }
        .contact-intro {
          color: var(--text-muted);
          margin: -2rem 0 2rem;
          max-width: 480px;
        }
        .contact-form {
          padding: 2rem;
          border-radius: 16px;
          margin-bottom: 2rem;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .contact-form label {
          display: block;
          margin-bottom: 1rem;
        }
        .contact-form label span {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.75rem;
          color: var(--accent);
          display: block;
          margin-bottom: 0.5rem;
        }
        .contact-form input,
        .contact-form textarea {
          width: 100%;
          padding: 0.85rem 1rem;
          background: rgba(0,0,0,0.3);
          border: 1px solid var(--border);
          border-radius: 8px;
          color: var(--text-primary);
          font-family: inherit;
          font-size: 0.95rem;
          transition: border-color 0.2s;
        }
        .contact-form input:focus,
        .contact-form textarea:focus {
          outline: none;
          border-color: var(--accent);
        }
        .contact-links {
          display: flex;
          gap: 2rem;
        }
        .contact-links a {
          color: var(--text-muted);
          font-size: 0.9rem;
        }
        .contact-links a:hover { color: var(--accent); }
        .world-footer {
          margin-top: 4rem;
          padding-top: 2rem;
          border-top: 1px solid var(--border);
          text-align: center;
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        @media (max-width: 600px) {
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
