import { motion } from 'framer-motion'
import { useMemo } from 'react'

const SNIPPETS = [
  'const build = () => future',
  'async solve(problem)',
  'interface System { scale: true }',
  'git push origin main',
  'npm run deploy',
  '{ ...state, optimized }',
  'SELECT * FROM innovation',
  'docker compose up',
  'export default App',
  'await fetch(api)',
]

export function CodeParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        text: SNIPPETS[i % SNIPPETS.length],
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: 15 + Math.random() * 20,
        delay: Math.random() * 5,
        size: 0.65 + Math.random() * 0.35,
      })),
    [],
  )

  return (
    <motion.div className="code-particles" aria-hidden>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="code-particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            fontSize: `${p.size}rem`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.15, 0.5, 0.15],
            x: [0, Math.random() * 20 - 10, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {p.text}
        </motion.span>
      ))}
      <style>{`
        .code-particles {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        .code-particle {
          position: absolute;
          font-family: 'JetBrains Mono', monospace;
          color: rgba(99, 102, 241, 0.35);
          white-space: nowrap;
        }
      `}</style>
    </motion.div>
  )
}
