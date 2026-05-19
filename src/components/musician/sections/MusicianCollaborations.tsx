import { collaborations } from '../../../data/musician'
import { ScrollReveal } from '../../shared/ScrollReveal'

export function MusicianCollaborations() {
  return (
    <section id="collaborations">
      <ScrollReveal>
        <p className="section-label">Together</p>
        <h2 className="section-title">Collaborations</h2>
      </ScrollReveal>
      <ul className="collab-list">
        {collaborations.map((c, i) => (
          <ScrollReveal key={c.artist} delay={i * 0.08}>
            <li className="collab-item">
              <div>
                <strong>{c.artist}</strong>
                <span>{c.role}</span>
              </div>
              <em>{c.project}</em>
            </li>
          </ScrollReveal>
        ))}
      </ul>
      <style>{`
        .collab-list {
          list-style: none;
        }
        .collab-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 0;
          border-bottom: 1px solid var(--border);
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .collab-item strong {
          font-family: var(--font-serif);
          font-size: 1.2rem;
          display: block;
        }
        .collab-item span {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .collab-item em {
          font-style: italic;
          color: var(--accent);
        }
      `}</style>
    </section>
  )
}
