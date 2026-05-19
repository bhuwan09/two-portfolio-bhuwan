import { motion } from 'framer-motion'
import type { CSSProperties } from 'react'
import { skills } from '../../../data/engineer'
import { ScrollReveal } from '../../shared/ScrollReveal'

export function EngineerSkills() {
  return (
    <section id="skills">
      <ScrollReveal>
        <p className="section-label">// skills</p>
        <h2 className="section-title">Tech stack</h2>
      </ScrollReveal>
      <div className="skills-orbit">
        {skills.map((skill, i) => (
          <ScrollReveal key={skill.name} delay={i * 0.05}>
            <motion.div
              className="skill-node"
              data-cursor="hover"
              whileHover={{ scale: 1.08, zIndex: 10 }}
              style={{
                '--orbit-delay': `${i * 0.1}s`,
              } as CSSProperties}
            >
              <div className="skill-node__ring">
                <svg viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="rgba(99,102,241,0.15)"
                    strokeWidth="4"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="url(#skillGrad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={`${skill.level * 2.83} 283`}
                    transform="rotate(-90 50 50)"
                    initial={{ strokeDasharray: '0 283' }}
                    whileInView={{ strokeDasharray: `${skill.level * 2.83} 283` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.05 }}
                  />
                  <defs>
                    <linearGradient id="skillGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span className="skill-node__icon">{skill.icon}</span>
              <span className="skill-node__name">{skill.name}</span>
              <span className="skill-node__cat">{skill.category}</span>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
      <style>{`
        .skills-orbit {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 1.5rem;
        }
        .skill-node {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1.5rem 1rem;
          background: var(--glass);
          border: 1px solid var(--border);
          border-radius: 16px;
          text-align: center;
          transition: border-color 0.3s, box-shadow 0.3s;
        }
        .skill-node:hover {
          border-color: var(--accent);
          box-shadow: 0 0 40px var(--accent-glow);
        }
        .skill-node__ring {
          width: 80px;
          height: 80px;
          margin-bottom: 0.75rem;
        }
        .skill-node__ring svg { width: 100%; height: 100%; }
        .skill-node__icon {
          position: absolute;
          top: 2.5rem;
          font-size: 1.5rem;
        }
        .skill-node__name {
          font-weight: 600;
          font-size: 0.95rem;
          margin-bottom: 0.25rem;
        }
        .skill-node__cat {
          font-size: 0.7rem;
          color: var(--text-muted);
          font-family: 'JetBrains Mono', monospace;
        }
      `}</style>
    </section>
  )
}
