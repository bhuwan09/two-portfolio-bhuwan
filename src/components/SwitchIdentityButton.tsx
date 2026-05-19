import { motion } from 'framer-motion'
import { usePersonality } from '../contexts/PersonalityContext'

export function SwitchIdentityButton() {
  const { personality, switchPersonality, returnToGateway } = usePersonality()
  const isEngineer = personality === 'engineer'

  return (
    <motion.div
      className="switch-identity"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.5, duration: 0.6 }}
    >
      <button
        type="button"
        className="switch-identity__btn"
        data-cursor="hover"
        onClick={switchPersonality}
        aria-label={`Switch to ${isEngineer ? 'musician' : 'engineer'} mode`}
      >
        <span className="switch-identity__icon">{isEngineer ? '🎸' : '💻'}</span>
        <span className="switch-identity__label">
          Switch to {isEngineer ? 'Musician' : 'Engineer'}
        </span>
      </button>
      <button
        type="button"
        className="switch-identity__home"
        data-cursor="hover"
        onClick={returnToGateway}
        aria-label="Return to gateway"
      >
        ⊕ Gateway
      </button>
      <style>{`
        .switch-identity {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          z-index: 9000;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.5rem;
        }
        .switch-identity__btn {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.85rem 1.5rem;
          border-radius: 999px;
          background: var(--glass);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border);
          color: var(--text-primary);
          font-size: 0.9rem;
          font-weight: 500;
          box-shadow: 0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05) inset;
          transition: transform 0.3s var(--ease-out-expo), box-shadow 0.3s;
        }
        .switch-identity__btn:hover {
          transform: scale(1.05);
          box-shadow: 0 12px 40px var(--accent-glow);
        }
        .switch-identity__icon {
          font-size: 1.25rem;
        }
        .switch-identity__home {
          font-size: 0.75rem;
          color: var(--text-muted);
          padding: 0.35rem 0.75rem;
          opacity: 0.7;
          transition: opacity 0.2s;
        }
        .switch-identity__home:hover {
          opacity: 1;
        }
        @media (max-width: 768px) {
          .switch-identity {
            bottom: 1rem;
            right: 1rem;
          }
          .switch-identity__label {
            display: none;
          }
          .switch-identity__btn {
            padding: 0.85rem 1rem;
          }
        }
      `}</style>
    </motion.div>
  )
}
