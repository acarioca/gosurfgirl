import { site } from '../data/site.js'

export default function Footer() {
  return (
    <footer>
      <div className="in">
        <span>Go Surf Girl · Let the girl in you go surf</span>
        <span>
          {site.domain} · Instagram{' '}
          <a href={site.instagram} target="_blank" rel="noopener">
            {site.instagramHandle}
          </a>{' '}
          · {site.email}
        </span>
      </div>
    </footer>
  )
}
