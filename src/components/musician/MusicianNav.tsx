import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#journey', label: 'Journey' },
  { href: '#performances', label: 'Performances' },
  { href: '#audio', label: 'Audio' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#inspirations', label: 'Inspirations' },
  { href: '#contact', label: 'Contact' },
]

export function MusicianNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      className={`musician-nav ${scrolled ? 'musician-nav--scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ delay: 2.2, duration: 0.6 }}
    >
      <a href="#" className="musician-nav__logo" data-cursor="hover">
        Jazz<span className="dot">·</span>Guitar
      </a>
      <ul className="musician-nav__links">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} data-cursor="hover">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <style>{`
        .musician-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 8000;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem clamp(1.5rem, 5vw, 4rem);
          transition: background 0.4s;
        }
        .musician-nav--scrolled {
          background: var(--glass);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
        }
        .musician-nav__logo {
          font-family: var(--font-serif);
          font-size: 1.25rem;
          font-style: italic;
          color: var(--text-primary);
        }
        .musician-nav__logo .dot { color: var(--accent); }
        .musician-nav__links {
          display: flex;
          gap: 2rem;
          list-style: none;
        }
        .musician-nav__links a {
          font-family: var(--font-display);
          font-size: 0.9rem;
          color: var(--text-muted);
          transition: color 0.2s;
        }
        .musician-nav__links a:hover { color: var(--accent); }
        @media (max-width: 768px) {
          .musician-nav__links { display: none; }
        }
      `}</style>
    </motion.nav>
  )
}
