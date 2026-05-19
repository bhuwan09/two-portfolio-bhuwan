export function AmbientGrid({ variant }: { variant: 'engineer' | 'musician' }) {
  return (
    <div className={`ambient-grid ambient-grid--${variant}`} aria-hidden>
      <style>{`
        .ambient-grid {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }
        .ambient-grid--engineer {
          background-image:
            linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent);
        }
        .ambient-grid--musician {
          background: radial-gradient(ellipse at 30% 20%, rgba(212,165,116,0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 80%, rgba(139,69,19,0.06) 0%, transparent 50%);
        }
        .ambient-grid--engineer::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 0%, rgba(99,102,241,0.12), transparent 50%);
        }
      `}</style>
    </div>
  )
}
