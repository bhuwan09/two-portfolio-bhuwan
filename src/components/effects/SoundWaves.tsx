import { motion } from 'framer-motion'

export function SoundWaves({ count = 24 }: { count?: number }) {
  return (
    <motion.div className="sound-waves" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="sound-wave-bar"
          animate={{
            scaleY: [0.3, 0.5 + Math.random() * 0.5, 0.3],
          }}
          transition={{
            duration: 0.8 + Math.random() * 0.6,
            repeat: Infinity,
            delay: i * 0.04,
            ease: 'easeInOut',
          }}
        />
      ))}
      <style>{`
        .sound-waves {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: 3px;
          height: 48px;
          opacity: 0.6;
        }
        .sound-wave-bar {
          width: 3px;
          height: 40px;
          background: linear-gradient(to top, #8b6914, #d4a574, #f5e6d3);
          border-radius: 2px;
          transform-origin: bottom;
        }
      `}</style>
    </motion.div>
  )
}
