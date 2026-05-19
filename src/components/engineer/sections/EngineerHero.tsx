import { motion, useMotionValue, useTransform } from 'framer-motion'
import { useEffect } from 'react'

export function EngineerHero() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useTransform(mouseY, [-300, 300], [5, -5])
  const rotateY = useTransform(mouseX, [-300, 300], [-5, 5])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2)
      mouseY.set(e.clientY - window.innerHeight / 2)
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [mouseX, mouseY])

  return (
    <section className="engineer-hero" id="hero">
      <motion.div
        className="engineer-hero__card"
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
      >
        <div className="engineer-hero__terminal">
          <motion.div className="terminal-bar">
            <span /><span /><span />
            <code>~/portfolio — zsh</code>
          </motion.div>
          <pre className="terminal-body">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.4, staggerChildren: 0.1 }}
            >
              {`const engineer = {
  name: "Your Name",
  role: "Software Engineer",
  passion: ["systems", "AI", "craft"],
  status: "building the future"
};

engineer.ship();`}
            </motion.span>
          </pre>
        </div>
      </motion.div>

      <motion.div
        className="engineer-hero__text"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.3, duration: 0.8 }}
      >
        <p className="section-label">Software Engineer</p>
        <h1>
          I architect <span className="gradient-text">scalable systems</span> and
          craft intelligent software.
        </h1>
        <p className="engineer-hero__sub">
          Full-stack engineer specializing in distributed systems, AI integration,
          and premium user experiences.
        </p>
        <motion.div className="engineer-hero__actions">
          <a href="#projects" className="btn btn--primary" data-cursor="hover">
            View Projects
          </a>
          <a href="#contact" className="btn btn--ghost" data-cursor="hover">
            Get in Touch
          </a>
        </motion.div>
      </motion.div>

      <style>{`
        .engineer-hero {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          padding-top: 8rem !important;
          max-width: 1400px !important;
        }
        .engineer-hero__card {
          transform-style: preserve-3d;
        }
        .engineer-hero__terminal {
          background: var(--glass);
          backdrop-filter: blur(24px);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 25px 80px rgba(99,102,241,0.15), 0 0 0 1px rgba(255,255,255,0.05) inset;
        }
        .terminal-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          background: rgba(0,0,0,0.3);
          border-bottom: 1px solid var(--border);
        }
        .terminal-bar span {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #ff5f57;
        }
        .terminal-bar span:nth-child(2) { background: #febc2e; }
        .terminal-bar span:nth-child(3) { background: #28c840; }
        .terminal-bar code {
          margin-left: auto;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          color: var(--text-muted);
        }
        .terminal-body {
          padding: 1.5rem;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.8rem;
          line-height: 1.7;
          color: #a5b4fc;
          overflow-x: auto;
        }
        .engineer-hero__text h1 {
          font-size: clamp(2rem, 4.5vw, 3.25rem);
          font-weight: 600;
          line-height: 1.15;
          letter-spacing: -0.03em;
          margin-bottom: 1.25rem;
        }
        .gradient-text {
          background: linear-gradient(135deg, #6366f1, #a855f7, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .engineer-hero__sub {
          color: var(--text-muted);
          font-size: 1.05rem;
          line-height: 1.7;
          margin-bottom: 2rem;
          max-width: 480px;
        }
        .engineer-hero__actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .btn {
          display: inline-flex;
          padding: 0.85rem 1.75rem;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 500;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn--primary {
          background: linear-gradient(135deg, #6366f1, #7c3aed);
          color: #fff;
          box-shadow: 0 4px 24px rgba(99,102,241,0.4);
        }
        .btn--primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(99,102,241,0.5);
        }
        .btn--ghost {
          border: 1px solid var(--border);
          color: var(--text-primary);
        }
        .btn--ghost:hover {
          border-color: var(--accent);
          color: var(--accent);
        }
        @media (max-width: 900px) {
          .engineer-hero {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .engineer-hero__sub { margin-inline: auto; }
          .engineer-hero__actions { justify-content: center; }
        }
      `}</style>
    </section>
  )
}
