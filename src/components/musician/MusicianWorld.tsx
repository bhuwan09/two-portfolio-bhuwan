import { motion } from 'framer-motion'
import { AmbientGrid } from '../effects/AmbientGrid'
import { MusicianNav } from './MusicianNav'
import { MusicianHero } from './sections/MusicianHero'
import { MusicianJourney } from './sections/MusicianJourney'
import { MusicianPerformances } from './sections/MusicianPerformances'
import { MusicianAudio } from './sections/MusicianAudio'
import { MusicianGallery } from './sections/MusicianGallery'
import { MusicianInspirations } from './sections/MusicianInspirations'
import { MusicianCollaborations } from './sections/MusicianCollaborations'
import { MusicianContact } from './sections/MusicianContact'

export function MusicianWorld() {
  return (
    <motion.div
      className="world world--musician"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 1.8 }}
    >
      <AmbientGrid variant="musician" />
      <div className="musician-vignette" aria-hidden />
      <MusicianNav />
      <main>
        <MusicianHero />
        <MusicianJourney />
        <MusicianPerformances />
        <MusicianAudio />
        <MusicianGallery />
        <MusicianInspirations />
        <MusicianCollaborations />
        <MusicianContact />
      </main>
      <style>{`
        .world--musician {
          position: relative;
          min-height: 100vh;
          background: var(--bg-primary);
          color: var(--text-primary);
          font-family: var(--font-body);
          z-index: 100;
        }
        .world--musician main {
          position: relative;
          z-index: 1;
        }
        .world--musician section {
          padding: 6rem clamp(1.5rem, 5vw, 4rem);
          max-width: 1100px;
          margin: 0 auto;
        }
        .world--musician .section-label {
          font-family: var(--font-serif);
          font-size: 0.85rem;
          font-style: italic;
          color: var(--accent);
          letter-spacing: 0.12em;
          margin-bottom: 0.75rem;
        }
        .world--musician .section-title {
          font-family: var(--font-serif);
          font-size: clamp(2.25rem, 5vw, 3.5rem);
          font-weight: 500;
          letter-spacing: -0.02em;
          margin-bottom: 3rem;
          line-height: 1.15;
        }
        .musician-vignette {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background: radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%);
        }
      `}</style>
    </motion.div>
  )
}
