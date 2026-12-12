import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import Waves from './Waves.jsx'
import { features, nav, site } from '../data/site.js'

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" />
      <path d="M9.2 7.8c-.5 0-1 .6-1 1.4 0 2.9 3.6 6.6 6.6 6.6.8 0 1.4-.5 1.4-1v-1l-1.9-.9-.9.9c-1.2-.4-2.6-1.8-3-3l.9-.9-.9-1.9z" />
    </svg>
  )
}

export default function Header({ page }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  // The Maldives trip page lives under "Surf trips" in the nav; blog posts under "Online support" (where the blog is).
  const current = page.startsWith('trip-') ? 'trips' : page === 'post' ? 'online' : page
  const close = () => setOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // While the mobile menu is open: lock page scroll, close on Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const headerClass = ['site-header', scrolled && 'is-scrolled', open && 'menu-open'].filter(Boolean).join(' ')

  return (
    <>
      <header className={headerClass}>
        <div className="nav-shell">
          <a className="brand2" href="#home" aria-label="Go Surf Girl home" onClick={close}>
            <Logo />
            <span className="wordmark">GO SURF GIRL</span>
          </a>

          <nav className="nav-links" aria-label="Main">
            {nav.map((item) => (
              <a key={item.href} href={item.href} aria-current={item.href === `#${current}` ? 'page' : undefined}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="icon-link" href={site.instagram} target="_blank" rel="noopener" aria-label="Go Surf Girl on Instagram">
              <InstagramIcon />
            </a>
            {features.whatsapp && (
              <a className="icon-link" href={site.whatsapp} target="_blank" rel="noopener" aria-label="Message Go Surf Girl on WhatsApp">
                <WhatsAppIcon />
              </a>
            )}
            <a className="btn sun book-btn" href="#contact" onClick={close}>
              Book now
            </a>
            <button
              className="burger"
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={open ? 'menu-panel is-open' : 'menu-panel'} id="mobile-menu" inert={!open}>
        <nav aria-label="Mobile">
          <ol>
            {[...nav, { href: '#contact', label: 'Book now' }].map((item, i) => (
              <li key={item.href} style={{ '--i': i }}>
                <a href={item.href} onClick={close} aria-current={item.href === `#${current}` ? 'page' : undefined}>
                  <small>0{i + 1}</small>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="menu-foot">
          <p className="menu-hand">see you in the water</p>
          <div className="menu-social">
            <a className="icon-link" href={site.instagram} target="_blank" rel="noopener" aria-label="Go Surf Girl on Instagram">
              <InstagramIcon />
            </a>
            {features.whatsapp && (
              <a className="icon-link" href={site.whatsapp} target="_blank" rel="noopener" aria-label="Message Go Surf Girl on WhatsApp">
                <WhatsAppIcon />
              </a>
            )}
          </div>
        </div>
        <Waves className="menu-waves" colors={['var(--blue-light)', 'var(--blue)', 'var(--ocean)']} />
      </div>
    </>
  )
}
