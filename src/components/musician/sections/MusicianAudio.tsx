import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { INSTAGRAM_POST_URL } from '../../../data/musician'
import { ScrollReveal } from '../../shared/ScrollReveal'
import { SoundWaves } from '../../effects/SoundWaves'

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } }
  }
}

export function MusicianAudio() {
  useEffect(() => {
    if (window.instgrm) {
      window.instgrm.Embeds.process()
    }
  }, [])

  const tracks = [
    { title: 'Midnight Blue', duration: '4:32', mood: 'Ballad' },
    { title: 'Autumn Leaves (Live)', duration: '6:18', mood: 'Standard' },
    { title: 'Original: City Lights', duration: '5:04', mood: 'Contemporary' },
  ]

  return (
    <section id="audio">
      <ScrollReveal>
        <p className="section-label">Audio Showcase</p>
        <h2 className="section-title">Hear the music</h2>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <motion.div className="audio-player glass-warm">
          <SoundWaves count={40} />
          <motion.div className="track-list">
            {tracks.map((track, i) => (
              <motion.button
                key={track.title}
                type="button"
                className={`track-item ${i === 0 ? 'track-item--active' : ''}`}
                data-cursor="hover"
                whileHover={{ x: 8 }}
              >
                <span className="track-play">▶</span>
                <motion.div>
                  <strong>{track.title}</strong>
                  <span>{track.mood} · {track.duration}</span>
                </motion.div>
                <motion.div
                  className="track-wave"
                  animate={{ scaleX: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                />
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <div className="instagram-embed">
          <h3>From the stage</h3>
          <blockquote
            className="instagram-media"
            data-instgrm-permalink={INSTAGRAM_POST_URL}
            data-instgrm-version="14"
            style={{
              background: '#FFF',
              border: 0,
              borderRadius: 3,
              margin: '1px',
              maxWidth: 540,
              minWidth: 326,
              padding: 0,
              width: 'calc(100% - 2px)',
            }}
          >
            <a href={INSTAGRAM_POST_URL} target="_blank" rel="noopener noreferrer">
              View this post on Instagram
            </a>
          </blockquote>
        </div>
      </ScrollReveal>

      <style>{`
        .glass-warm {
          background: rgba(26, 18, 8, 0.6);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 2rem;
          margin-bottom: 3rem;
        }
        .audio-player .sound-waves {
          margin-bottom: 1.5rem;
          justify-content: flex-start;
        }
        .track-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .track-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          width: 100%;
          padding: 1rem 1.25rem;
          border-radius: 8px;
          text-align: left;
          color: var(--text-primary);
          border: 1px solid transparent;
          transition: background 0.2s, border-color 0.2s;
        }
        .track-item:hover,
        .track-item--active {
          background: rgba(212,165,116,0.08);
          border-color: var(--border);
        }
        .track-play {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: var(--accent);
          color: #0a0806;
          font-size: 0.7rem;
        }
        .track-item strong {
          display: block;
          font-family: var(--font-serif);
          font-size: 1.1rem;
        }
        .track-item span {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .track-wave {
          margin-left: auto;
          width: 60px;
          height: 4px;
          background: linear-gradient(90deg, var(--accent), transparent);
          border-radius: 2px;
          transform-origin: left;
        }
        .instagram-embed h3 {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
          text-align: center;
        }
        .instagram-embed {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
      `}</style>
    </section>
  )
}
