import Logo from './Logo.jsx'
import { features, nav, site, vouchersHref } from '../data/site.js'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <svg className="footer-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40 C 240 80, 480 80, 720 40 S 1200 0, 1440 40 V80 H0 Z" />
      </svg>
      <div className="footer-body">
        <div className="in">
          <p className="footer-sign">
            Let the girl in you <span className="hand">go surf.</span>
          </p>
          <div className="footer-cols">
            <div>
              <h2>Explore</h2>
              <ul>
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Say hello</h2>
              <ul>
                <li>
                  <a href="#contact">Send an enquiry</a>
                </li>
                {features.whatsapp && (
                  <li>
                    <a href={site.whatsapp} target="_blank" rel="noopener">
                      WhatsApp
                    </a>
                  </li>
                )}
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              </ul>
            </div>
            <div>
              <h2>Follow</h2>
              <ul>
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener">
                    Instagram {site.instagramHandle}
                  </a>
                </li>
                <li>
                  <a href={vouchersHref}>Gift vouchers</a>
                </li>
              </ul>
            </div>
            <a className="btn sun" href="#contact">
              Book a session
            </a>
          </div>
          <div className="footer-base">
            <Logo />
            <span>
              © {YEAR} Go Surf Girl · {site.domain} · <a href="/privacy">Privacy policy</a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
