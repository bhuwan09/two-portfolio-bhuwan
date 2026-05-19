import { motion } from 'framer-motion'
import { usePersonality } from '../../contexts/PersonalityContext'
import { CodeParticles } from '../effects/CodeParticles'
import { SmokeAmbience } from '../effects/SmokeAmbience'
import { SoundWaves } from '../effects/SoundWaves'

interface Props {
  exiting?: boolean
}

export function PersonalityGateway({ exiting }: Props) {
  const { selectPersonality } = usePersonality()

  return (
    <motion.div
      className="gateway"
      initial={{ opacity: 0 }}
      animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.08 : 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(8px)' }}
      transition={{ duration: 0.8 }}
    >
      <header className="gateway__header">
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="gateway__eyebrow"
        >
          One Person · Two Extraordinary Worlds
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="gateway__title"
        >
          Which world would you like to enter?
        </motion.h1>
      </header>

      <div className="gateway__split">
        {/* ENGINEER SIDE */}
        <motion.button
          type="button"
          className="gateway__panel gateway__panel--engineer"
          data-cursor="hover"
          onClick={() => selectPersonality('engineer')}
          whileHover={{ flex: 1.15 }}
          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        >
          <CodeParticles />
          <motion.div
            className="gateway__grid-overlay"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <div className="gateway__panel-content">
            <span className="gateway__emoji">💻</span>
            <h2>The Engineer</h2>
            <p className="gateway__tagline">
              Build Systems. Solve Problems. Create the Future.
            </p>
            <div className="gateway__terminal">
              <span className="prompt">$</span> enter --mode engineer
            </div>
            <span className="gateway__cta">Enter The Engineer&apos;s World →</span>
          </div>
          <div className="gateway__neon-line gateway__neon-line--left" />
        </motion.button>

        {/* DIVIDER */}
        <div className="gateway__divider">
          <motion.div
            className="gateway__divider-glow"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </div>

        {/* MUSICIAN SIDE */}
        <motion.button
          type="button"
          className="gateway__panel gateway__panel--musician"
          data-cursor="hover"
          onClick={() => selectPersonality('musician')}
          whileHover={{ flex: 1.15 }}
          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        >
          <SmokeAmbience />
          <div className="gateway__vinyl" />
          <div className="gateway__guitar-silhouette" />
          <motion.div className="gateway__panel-content">
            <span className="gateway__emoji">🎸</span>
            <h2>The Musician</h2>
            <p className="gateway__tagline gateway__tagline--serif">
              Feel Rhythm. Express Emotion. Live Through Music.
            </p>
            <SoundWaves count={16} />
            <span className="gateway__cta gateway__cta--warm">
              Enter The Musician&apos;s World →
            </span>
          </motion.div>
          <motion.div
            className="gateway__warm-light"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
        </motion.button>
      </div>

      <style>{gatewayStyles}</style>
    </motion.div>
  )
}

const gatewayStyles = `
  .gateway {
    position: fixed;
    inset: 0;
    z-index: 5000;
    background: #030305;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .gateway__header {
    text-align: center;
    padding: 2rem 1.5rem 1rem;
    z-index: 10;
  }
  .gateway__eyebrow {
    font-size: 0.75rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #666;
    margin-bottom: 0.75rem;
  }
  .gateway__title {
    font-family: 'DM Sans', sans-serif;
    font-size: clamp(1.25rem, 3vw, 1.75rem);
    font-weight: 300;
    color: #ccc;
    letter-spacing: -0.02em;
  }
  .gateway__split {
    flex: 1;
    display: flex;
    min-height: 0;
  }
  .gateway__panel {
    flex: 1;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border: none;
    cursor: pointer;
    text-align: center;
    transition: flex 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .gateway__panel--engineer {
    background: linear-gradient(135deg, #050508 0%, #0a0a18 50%, #0c0820 100%);
  }
  .gateway__panel--musician {
    background: linear-gradient(225deg, #0a0806 0%, #14100c 50%, #1a1208 100%);
  }
  .gateway__grid-overlay {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px);
    background-size: 32px 32px;
    pointer-events: none;
  }
  .gateway__panel-content {
    position: relative;
    z-index: 5;
    padding: 2rem;
    max-width: 420px;
  }
  .gateway__emoji {
    font-size: 3rem;
    display: block;
    margin-bottom: 1rem;
  }
  .gateway__panel h2 {
    font-family: 'DM Sans', sans-serif;
    font-size: clamp(1.75rem, 4vw, 2.5rem);
    font-weight: 600;
    margin-bottom: 1rem;
    letter-spacing: -0.03em;
  }
  .gateway__panel--engineer h2 {
    color: #e0e0ff;
    text-shadow: 0 0 40px rgba(99,102,241,0.5);
  }
  .gateway__panel--musician h2 {
    font-family: 'Playfair Display', serif;
    color: #f5ebe0;
    text-shadow: 0 0 40px rgba(212,165,116,0.4);
  }
  .gateway__tagline {
    font-size: clamp(0.95rem, 2vw, 1.1rem);
    line-height: 1.6;
    color: #8888aa;
    margin-bottom: 1.5rem;
  }
  .gateway__tagline--serif {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: clamp(1.1rem, 2.5vw, 1.35rem);
    color: #a89078;
  }
  .gateway__terminal {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.8rem;
    color: #6366f1;
    background: rgba(99,102,241,0.08);
    border: 1px solid rgba(99,102,241,0.2);
    padding: 0.6rem 1rem;
    border-radius: 6px;
    margin-bottom: 1.5rem;
    text-align: left;
  }
  .gateway__terminal .prompt {
    color: #a855f7;
    margin-right: 0.5rem;
  }
  .gateway__cta {
    display: inline-block;
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #6366f1;
    border-bottom: 1px solid rgba(99,102,241,0.5);
    padding-bottom: 0.25rem;
    transition: color 0.3s, border-color 0.3s;
  }
  .gateway__panel--engineer:hover .gateway__cta {
    color: #a855f7;
    border-color: #a855f7;
  }
  .gateway__cta--warm {
    color: #d4a574;
    border-color: rgba(212,165,116,0.5);
  }
  .gateway__panel--musician:hover .gateway__cta--warm {
    color: #f5e6d3;
    border-color: #f5e6d3;
  }
  .gateway__divider {
    width: 2px;
    background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.15), transparent);
    position: relative;
    flex-shrink: 0;
  }
  .gateway__divider-glow {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 8px;
    height: 80px;
    background: linear-gradient(to bottom, #6366f1, #d4a574);
    border-radius: 4px;
    filter: blur(4px);
  }
  .gateway__neon-line {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, #6366f1, #a855f7, transparent);
    opacity: 0.6;
  }
  .gateway__vinyl {
    position: absolute;
    width: 280px;
    height: 280px;
    border-radius: 50%;
    border: 2px solid rgba(212,165,116,0.15);
    background: repeating-radial-gradient(
      circle at center,
      #1a1208 0px,
      #1a1208 2px,
      #14100c 2px,
      #14100c 4px
    );
    opacity: 0.4;
    right: -60px;
    bottom: -60px;
    animation: spin 20s linear infinite;
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  .gateway__guitar-silhouette {
    position: absolute;
    left: 10%;
    bottom: 15%;
    width: 120px;
    height: 200px;
    opacity: 0.08;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 140'%3E%3Cellipse cx='40' cy='25' rx='22' ry='18' fill='%23d4a574'/%3E%3Crect x='38' y='40' width='4' height='90' fill='%23d4a574'/%3E%3C/svg%3E") center/contain no-repeat;
  }
  .gateway__warm-light {
    position: absolute;
    top: -20%;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    height: 50%;
    background: radial-gradient(ellipse, rgba(212,165,116,0.2), transparent 70%);
    pointer-events: none;
  }
  @media (max-width: 900px) {
    .gateway__split {
      flex-direction: column;
    }
    .gateway__divider {
      width: 100%;
      height: 2px;
    }
    .gateway__divider-glow {
      width: 80px;
      height: 8px;
    }
    .gateway__panel {
      min-height: 45vh;
    }
  }
`
