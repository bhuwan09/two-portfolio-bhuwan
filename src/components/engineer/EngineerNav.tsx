import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#certifications', label: 'Education' },
  { href: '#contact', label: 'GitHub' },
]

export function EngineerNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      className={`engineer-nav ${scrolled ? 'engineer-nav--scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ delay: 2.2, duration: 0.6 }}
    >
      <a href="#" className="engineer-nav__logo" data-cursor="hover">
        <span className="bracket">{'<'}</span>
        dev<span className="accent">.</span>mode
        <span className="bracket">{' />'}</span>
      </a>
      <ul className="engineer-nav__links">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} data-cursor="hover">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <style>{`
        .engineer-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 8000;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem clamp(1.5rem, 5vw, 4rem);
          transition: background 0.4s, backdrop-filter 0.4s;
        }
        .engineer-nav--scrolled {
          background: var(--glass);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
        }
        .engineer-nav__logo {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.95rem;
          color: var(--text-primary);
        }
        .engineer-nav__logo .accent { color: var(--accent); }
        .engineer-nav__logo .bracket { color: var(--text-muted); }
        .engineer-nav__links {
          display: flex;
          gap: 2rem;
          list-style: none;
        }
        .engineer-nav__links a {
          font-size: 0.85rem;
          color: var(--text-muted);
          transition: color 0.2s;
        }
        .engineer-nav__links a:hover { color: var(--accent); }
        @media (max-width: 768px) {
          .engineer-nav__links { display: none; }
        }
      `}</style>
    </motion.nav>
  )
}
