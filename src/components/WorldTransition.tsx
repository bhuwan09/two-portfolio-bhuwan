import { motion, AnimatePresence } from 'framer-motion'
import { usePersonality } from '../contexts/PersonalityContext'

export function WorldTransition() {
  const { phase, personality } = usePersonality()
  const isEntering = phase === 'entering' && personality

  return (
    <AnimatePresence>
      {isEntering && (
        <motion.div
          className="world-transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {personality === 'engineer' ? (
            <EngineerTransition />
          ) : (
            <MusicianTransition />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function EngineerTransition() {
  return (
    <motion.div className="world-transition__inner world-transition--engineer">
      <div className="glitch-overlay" />
      <motion.div
        className="scan-line"
        initial={{ top: '-10%' }}
        animate={{ top: '110%' }}
        transition={{ duration: 1.8, ease: 'easeInOut' }}
      />
      <div className="grid-burst" />
      <motion.div
        className="transition-text"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.9, 1, 1, 1.05] }}
        transition={{ duration: 2, times: [0, 0.2, 0.7, 1] }}
      >
        <span className="mono">{'>'} initializing_engineer_mode</span>
        <span className="dots">...</span>
      </motion.div>
      <style>{engineerTransitionStyles}</style>
    </motion.div>
  )
}

function MusicianTransition() {
  return (
    <div className="world-transition__inner world-transition--musician">
      <div className="warm-glow" />
      <motion.div className="wave-container">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="sound-bar"
            initial={{ scaleY: 0.2 }}
            animate={{ scaleY: [0.2, 1, 0.3, 0.8, 0.2] }}
            transition={{
              duration: 1.5,
              repeat: 2,
              delay: i * 0.05,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.div>
      <motion.p
        className="transition-poetry"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: [0, 1, 1, 0], y: [20, 0, 0, -10] }}
        transition={{ duration: 2, times: [0, 0.25, 0.75, 1] }}
      >
        Entering the lounge...
      </motion.p>
      <style>{musicianTransitionStyles}</style>
    </div>
  )
}

const engineerTransitionStyles = `
  .world-transition {
    position: fixed;
    inset: 0;
    z-index: 10000;
    pointer-events: none;
  }
  .world-transition__inner {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .world-transition--engineer {
    background: #020204;
  }
  .glitch-overlay {
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(99, 102, 241, 0.03) 2px,
      rgba(99, 102, 241, 0.03) 4px
    );
    animation: glitch 0.15s infinite;
  }
  @keyframes glitch {
    0%, 100% { transform: translate(0); }
    25% { transform: translate(-2px, 1px); }
    50% { transform: translate(2px, -1px); }
    75% { transform: translate(-1px, -2px); }
  }
  .scan-line {
    position: absolute;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, transparent, #6366f1, #a855f7, transparent);
    box-shadow: 0 0 30px #6366f1;
  }
  .grid-burst {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(99,102,241,0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(99,102,241,0.08) 1px, transparent 1px);
    background-size: 40px 40px;
    animation: gridPulse 1.5s ease-out forwards;
  }
  @keyframes gridPulse {
    from { opacity: 0; transform: scale(1.2); }
    to { opacity: 1; transform: scale(1); }
  }
  .transition-text {
    position: relative;
    z-index: 2;
    font-family: 'JetBrains Mono', monospace;
    font-size: clamp(0.9rem, 2vw, 1.2rem);
    color: #6366f1;
    text-shadow: 0 0 20px rgba(99,102,241,0.8);
  }
  .transition-text .dots {
    animation: blink 0.5s step-end infinite;
  }
  @keyframes blink { 50% { opacity: 0; } }
`

const musicianTransitionStyles = `
  .world-transition--musician {
    background: radial-gradient(ellipse at center, #1a1208 0%, #0a0806 70%);
  }
  .warm-glow {
    position: absolute;
    width: 150%;
    height: 150%;
    background: radial-gradient(circle, rgba(212,165,116,0.25) 0%, transparent 60%);
    animation: breathe 2s ease-in-out infinite;
  }
  @keyframes breathe {
    0%, 100% { opacity: 0.5; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.1); }
  }
  .wave-container {
    display: flex;
    align-items: flex-end;
    gap: 6px;
    height: 80px;
    position: relative;
    z-index: 2;
  }
  .sound-bar {
    width: 6px;
    height: 60px;
    background: linear-gradient(to top, #8b6914, #d4a574);
    border-radius: 3px;
    transform-origin: bottom;
  }
  .transition-poetry {
    position: absolute;
    bottom: 30%;
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.5rem, 4vw, 2.5rem);
    font-style: italic;
    color: #d4a574;
    letter-spacing: 0.05em;
    z-index: 2;
  }
`
