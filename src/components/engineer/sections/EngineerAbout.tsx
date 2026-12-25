import { motion } from 'framer-motion'
import { ScrollReveal } from '../../shared/ScrollReveal'

export function EngineerAbout() {
  return (
    <section id="about">
      <ScrollReveal>
        <p className="section-label">// about</p>
        <h2 className="section-title">How I work</h2>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <motion.div className="about-grid">
          <motion.div className="about-card glass">
            <h3>Backend engineering</h3><p>I like tracing a request from the API to the SQL query that answers it.</p>
          </motion.div>
          <motion.div
            className="about-card glass about-card--accent"
            whileHover={{ scale: 1.02 }}
          >
            <h3>Data analytics</h3><p>In telecom research, I asked what happens when the customers we need to identify are a small minority.</p>
          </motion.div>
          <div className="about-card glass">
            <h3>Teaching</h3><p>Teaching guitar taught me to break a difficult idea into small steps and listen for where someone gets stuck.</p>
          </div>
        </motion.div>
      </ScrollReveal>
      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .glass {
          background: var(--glass);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 2rem;
          transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
        }
        .glass:hover {
          transform: translateY(-4px);
          border-color: rgba(99,102,241,0.4);
          box-shadow: 0 20px 60px rgba(99,102,241,0.1);
        }
        .about-card h3 {
          font-size: 1.15rem;
          margin-bottom: 0.75rem;
          color: var(--accent);
        }
        .about-card p {
          color: var(--text-muted);
          line-height: 1.7;
          font-size: 0.95rem;
        }
        .about-card--accent {
          border-color: rgba(168,85,247,0.3);
        }
      `}</style>
    </section>
  )
}
