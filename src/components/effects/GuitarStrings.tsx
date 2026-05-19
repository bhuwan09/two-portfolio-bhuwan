import { motion } from 'framer-motion'

export function GuitarStrings() {
  return (
    <div className="guitar-strings" aria-hidden>
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="guitar-string"
          style={{ left: `${15 + i * 14}%` }}
          animate={{
            scaleY: [1, 1.02 + i * 0.005, 1],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 2 + i * 0.3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      <style>{`
        .guitar-strings {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .guitar-string {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 1px;
          background: linear-gradient(
            to bottom,
            transparent,
            rgba(212,165,116,0.4),
            transparent
          );
          transform-origin: top center;
        }
      `}</style>
    </div>
  )
}
