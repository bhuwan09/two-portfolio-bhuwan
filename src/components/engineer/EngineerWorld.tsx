import { motion } from 'framer-motion'
import { AmbientGrid } from '../effects/AmbientGrid'
import { EngineerNav } from './EngineerNav'
import { EngineerHero } from './sections/EngineerHero'
import { EngineerAbout } from './sections/EngineerAbout'
import { EngineerProjects } from './sections/EngineerProjects'
import { EngineerSkills } from './sections/EngineerSkills'
import { EngineerExperience } from './sections/EngineerExperience'
import { EngineerCertifications } from './sections/EngineerCertifications'
import { EngineerContact } from './sections/EngineerContact'

export function EngineerWorld() {
  return (
    <motion.div
      className="world world--engineer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 1.8 }}
    >
      <AmbientGrid variant="engineer" />
      <EngineerNav />
      <main>
        <EngineerHero />
        <EngineerAbout />
        <EngineerProjects />
        <EngineerSkills />
        <EngineerExperience />
        <EngineerCertifications />
        <EngineerContact />
      </main>
      <style>{`
        .world--engineer {
          position: relative;
          min-height: 100vh;
          background: var(--bg-primary);
          color: var(--text-primary);
          font-family: var(--font-sans);
          z-index: 100;
        }
        .world--engineer main {
          position: relative;
          z-index: 1;
        }
        .world--engineer section {
          padding: 6rem clamp(1.5rem, 5vw, 4rem);
          max-width: 1200px;
          margin: 0 auto;
        }
        .world--engineer .section-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.75rem;
          color: var(--accent);
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-bottom: 0.75rem;
        }
        .world--engineer .section-title {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 600;
          letter-spacing: -0.03em;
          margin-bottom: 3rem;
        }
      `}</style>
    </motion.div>
  )
}
