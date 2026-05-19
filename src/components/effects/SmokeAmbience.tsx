import { motion } from 'framer-motion'

export function SmokeAmbience() {
  return (
    <div className="smoke-ambience" aria-hidden>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="smoke-layer"
          style={{ left: `${20 + i * 25}%` }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.1, 0.25, 0.1],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      <style>{`
        .smoke-ambience {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        .smoke-layer {
          position: absolute;
          bottom: 0;
          width: 200px;
          height: 300px;
          background: radial-gradient(ellipse, rgba(212,165,116,0.15) 0%, transparent 70%);
          filter: blur(40px);
        }
      `}</style>
    </div>
  )
}
