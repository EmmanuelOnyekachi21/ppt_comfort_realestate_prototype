import { useState } from 'react'
import { company } from '../data/business.js'
import { buildWhatsAppLink } from '../utils/whatsapp.js'

export default function Header({ page, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { key: 'home', label: 'Home' },
    { key: 'properties', label: 'Properties' },
    { key: 'contact', label: 'Contact' },
  ]

  function go(key) {
    onNavigate(key)
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button className="logo" onClick={() => go('home')} aria-label="Property Comfort home">
          <span className="logo-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path d="M12 2 1 11h3v10h6v-6h4v6h6V11h3z" fill="currentColor" />
            </svg>
          </span>
          <span className="logo-text">
            <strong>Property</strong> Comfort
          </span>
        </button>

        <nav className={`main-nav ${menuOpen ? 'open' : ''}`}>
          {links.map((l) => (
            <button
              key={l.key}
              className={`nav-link ${page === l.key ? 'active' : ''}`}
              onClick={() => go(l.key)}
            >
              {l.label}
            </button>
          ))}
          <a
            className="btn btn-whatsapp nav-whatsapp"
            href={buildWhatsAppLink("Hello Property Comfort, I'd like some information about your properties.")}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Us
          </a>
        </nav>

        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
