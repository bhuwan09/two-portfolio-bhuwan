import { motion } from 'framer-motion'
import { gallery } from '../../../data/musician'
import { ScrollReveal } from '../../shared/ScrollReveal'

export function MusicianGallery() {
  return (
    <section id="gallery">
      <ScrollReveal>
        <p className="section-label">Visual Stories</p>
        <h2 className="section-title">Gallery</h2>
      </ScrollReveal>
      <div className="gallery-masonry">
        {gallery.map((item, i) => (
          <ScrollReveal key={item.id} delay={i * 0.06}>
            <motion.figure
              className={`gallery-item ${i % 3 === 0 ? 'gallery-item--tall' : ''}`}
              data-cursor="hover"
              whileHover={{ scale: 1.03 }}
              style={{ background: item.gradient }}
            >
              <figcaption>{item.caption}</figcaption>
              <div className="gallery-vinyl-overlay" />
            </motion.figure>
          </ScrollReveal>
        ))}
      </div>
      <style>{`
        .gallery-masonry {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          grid-auto-rows: 200px;
        }
        .gallery-item {
          position: relative;
          border-radius: 8px;
          overflow: hidden;
          display: flex;
          align-items: flex-end;
          padding: 1.25rem;
          border: 1px solid var(--border);
        }
        .gallery-item--tall {
          grid-row: span 2;
        }
        .gallery-item figcaption {
          position: relative;
          z-index: 2;
          font-family: var(--font-serif);
          font-style: italic;
          font-size: 1rem;
          color: #f5ebe0;
        }
        .gallery-vinyl-overlay {
          position: absolute;
          inset: 0;
          background: repeating-radial-gradient(
            circle at center,
            transparent 0px,
            transparent 3px,
            rgba(0,0,0,0.03) 3px,
            rgba(0,0,0,0.03) 6px
          );
          opacity: 0.5;
        }
        @media (max-width: 768px) {
          .gallery-masonry {
            grid-template-columns: 1fr 1fr;
            grid-auto-rows: 160px;
          }
          .gallery-item--tall { grid-row: span 1; }
        }
      `}</style>
    </section>
  )
}
