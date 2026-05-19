import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Personality, TransitionPhase } from '../types'

interface PersonalityContextValue {
  personality: Personality
  phase: TransitionPhase
  selectPersonality: (p: 'engineer' | 'musician') => void
  switchPersonality: () => void
  returnToGateway: () => void
}

const PersonalityContext = createContext<PersonalityContextValue | null>(null)

export function PersonalityProvider({ children }: { children: ReactNode }) {
  const [personality, setPersonality] = useState<Personality>(null)
  const [phase, setPhase] = useState<TransitionPhase>('idle')

  const selectPersonality = useCallback((p: 'engineer' | 'musician') => {
    setPhase('entering')
    setPersonality(p)
    window.setTimeout(() => setPhase('active'), 2200)
  }, [])

  const switchPersonality = useCallback(() => {
    setPhase('entering')
    setPersonality((prev) => (prev === 'engineer' ? 'musician' : 'engineer'))
    window.setTimeout(() => setPhase('active'), 2200)
  }, [])

  const returnToGateway = useCallback(() => {
    setPhase('entering')
    window.setTimeout(() => {
      setPersonality(null)
      setPhase('idle')
    }, 1200)
  }, [])

  const value = useMemo(
    () => ({
      personality,
      phase,
      selectPersonality,
      switchPersonality,
      returnToGateway,
    }),
    [personality, phase, selectPersonality, switchPersonality, returnToGateway],
  )

  return (
    <PersonalityContext.Provider value={value}>
      {children}
    </PersonalityContext.Provider>
  )
}

export function usePersonality() {
  const ctx = useContext(PersonalityContext)
  if (!ctx) throw new Error('usePersonality must be used within PersonalityProvider')
  return ctx
}
