import { AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { PersonalityProvider, usePersonality } from './contexts/PersonalityContext'
import { CustomCursor } from './components/CustomCursor'
import { PersonalityGateway } from './components/gateway/PersonalityGateway'
import { WorldTransition } from './components/WorldTransition'
import { EngineerWorld } from './components/engineer/EngineerWorld'
import { MusicianWorld } from './components/musician/MusicianWorld'
import { SwitchIdentityButton } from './components/SwitchIdentityButton'

function AppContent() {
  const { personality, phase } = usePersonality()

  useEffect(() => {
    const url = new URL(window.location.href)
    if (personality) url.searchParams.set('mode', personality)
    else url.searchParams.delete('mode')
    url.hash = ''
    window.history.replaceState(null, '', url)
    window.scrollTo(0, 0)
    const body = document.body
    body.classList.remove('personality-gateway', 'personality-engineer', 'personality-musician')
    if (!personality) {
      body.classList.add('personality-gateway')
    } else {
      body.classList.add(`personality-${personality}`)
    }
  }, [personality])

  const showWorld = personality !== null && phase === 'active'
  const showGateway = personality === null || phase === 'entering'

  return (
    <>
      <CustomCursor personality={personality} />
      <WorldTransition />

      <AnimatePresence mode="wait">
        {showGateway && (
          <PersonalityGateway key="gateway" exiting={!!personality && phase === 'entering'} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {showWorld && personality === 'engineer' && (
          <EngineerWorld key="engineer" />
        )}
        {showWorld && personality === 'musician' && (
          <MusicianWorld key="musician" />
        )}
      </AnimatePresence>

      {personality && phase === 'active' && <SwitchIdentityButton />}
    </>
  )
}

export default function App() {
  return (
    <PersonalityProvider>
      <AppContent />
    </PersonalityProvider>
  )
}
