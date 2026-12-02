import { useState } from 'react'
import { portfolio } from '../data/portfolio'
import { MenuIcon } from './Icon'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Selected work', href: '#work' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="header-inner page-shell">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label={`${portfolio.name} — home`}>
          <span className="wordmark-mark">{portfolio.initials}</span>
          <span className="wordmark-name">{portfolio.name}</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>

        <a className="header-contact" href={`mailto:${portfolio.email}`}>
          Let’s talk <span aria-hidden="true">↗</span>
        </a>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav page-shell" aria-label="Mobile navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}<span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
