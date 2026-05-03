import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Logo from '../Logo/Logo'
import './Navbar.css'

const links = [
  { label: 'Por qué nosotros', href: '#why' },
  { label: 'Demos', href: '#work' },
  { label: 'Precios', href: '#pricing' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
    >
      <div className="navbar__inner">
        <a href="#" className="navbar__logo">
          <Logo size={34} />
          <span className="navbar__logo-text">konversa studio</span>
        </a>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setMenuOpen(false)} className="navbar__link">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://wa.me/50377416849?text=Hola%2C%20me%20interesa%20una%20landing%20page"
          className="navbar__cta"
          target="_blank"
          rel="noreferrer"
        >
          Empezar →
        </a>

        <button
          className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </motion.nav>
  )
}
