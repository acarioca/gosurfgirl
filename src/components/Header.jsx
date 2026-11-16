import { useState } from 'react'
import Logo from './Logo.jsx'
import { nav, site } from '../data/site.js'

export default function Header({ page }) {
  const [open, setOpen] = useState(false)
  // The Maldives trip page lives under "Surf Trips" in the nav.
  const current = page.startsWith('trip-') ? 'trips' : page
  const close = () => setOpen(false)

  return (
    <header className={open ? 'top open' : 'top'}>
      <div className="in">
        <a className="brand" href="#home" aria-label="Go Surf Girl home" onClick={close}>
          <Logo />
          <span>
            <b>GO SURF GIRL</b>
          </span>
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((o) => !o)}
        >
          Menu
        </button>
        <nav className="nav" id="main-nav" aria-label="Main">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.href === `#${current}` ? 'page' : undefined}
              onClick={close}
            >
              {item.label}
            </a>
          ))}
          <a className="book" href="#contact" onClick={close}>
            Book Now
          </a>
          <a className="insta" href={site.instagram} target="_blank" rel="noopener" aria-label="Go Surf Girl on Instagram">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a className="insta" href={site.whatsapp} target="_blank" rel="noopener" aria-label="Message Go Surf Girl on WhatsApp">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" />
              <path d="M9.2 7.8c-.5 0-1 .6-1 1.4 0 2.9 3.6 6.6 6.6 6.6.8 0 1.4-.5 1.4-1v-1l-1.9-.9-.9.9c-1.2-.4-2.6-1.8-3-3l.9-.9-.9-1.9z" />
            </svg>
          </a>
        </nav>
      </div>
    </header>
  )
}
