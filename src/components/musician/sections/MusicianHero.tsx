import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { SoundWaves } from '../../effects/SoundWaves'
import { GuitarStrings } from '../../effects/GuitarStrings'

export function MusicianHero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 150])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section className="musician-hero" id="hero" ref={ref}>
      <motion.div className="musician-hero__bg" style={{ y, opacity }}>
        <GuitarStrings />
        <div className="hero-spotlight" />
      </motion.div>

      <motion.div
        className="musician-hero__content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.3, duration: 1 }}
      >
        <p className="section-label">Jazz Guitarist</p>
        <h1>
          Where <em>rhythm</em> meets <em>soul</em>
        </h1>
        <p className="musician-hero__sub">
          Improvisation, harmony, and the timeless language of jazz — expressed
          through six strings and infinite feeling.
        </p>
        <SoundWaves count={32} />
        <div className="musician-hero__actions">
          <a href="#audio" className="btn-warm" data-cursor="hover">
            Listen
          </a>
          <a href="#performances" className="btn-outline-warm" data-cursor="hover">
            Performances
          </a>
        </div>
      </motion.div>

      <style>{`
        .musician-hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          position: relative;
          padding-top: 6rem !important;
          max-width: 100% !important;
        }
        .musician-hero__bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        .hero-spotlight {
          position: absolute;
          top: 10%;
          left: 50%;
          transform: translateX(-50%);
          width: 60%;
          height: 60%;
          background: radial-gradient(ellipse, rgba(212,165,116,0.2), transparent 70%);
        }
        .musician-hero__content {
          position: relative;
          z-index: 2;
          max-width: 700px;
        }
        .musician-hero h1 {
          font-family: var(--font-serif);
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 500;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }
        .musician-hero h1 em {
          font-style: italic;
          color: var(--accent);
        }
        .musician-hero__sub {
          font-family: var(--font-display);
          font-size: clamp(1.1rem, 2.5vw, 1.35rem);
          line-height: 1.7;
          color: var(--text-muted);
          margin-bottom: 2rem;
        }
        .musician-hero .sound-waves {
          margin: 0 auto 2rem;
        }
        .musician-hero__actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .btn-warm {
          padding: 0.9rem 2rem;
          background: linear-gradient(135deg, #8b6914, #d4a574);
          color: #0a0806;
          font-weight: 600;
          border-radius: 999px;
          font-size: 0.9rem;
          letter-spacing: 0.05em;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-warm:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(212,165,116,0.4);
        }
        .btn-outline-warm {
          padding: 0.9rem 2rem;
          border: 1px solid var(--border);
          color: var(--text-primary);
          border-radius: 999px;
          font-size: 0.9rem;
          transition: border-color 0.2s, color 0.2s;
        }
        .btn-outline-warm:hover {
          border-color: var(--accent);
          color: var(--accent);
        }
      `}</style>
    </section>
  )
}
