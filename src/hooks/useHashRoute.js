import { useEffect, useLayoutEffect, useState } from 'react'
import { features } from '../data/site.js'
import { posts } from '../data/posts.jsx'

// Pages are reached by hash (#trips). A hash can also name a section on a page
// (#calendar → trips page, scrolled to it), carry options (#contact?interest=…),
// or open a blog post (#blog/<slug>). The privacy policy has a real path: /privacy.
export const PAGES = ['home', 'about', 'coaching', 'trips', 'trip-maldives', 'online', 'faq', 'contact']
if (features.shop) PAGES.push('shop')

const ANCHORS = {
  welcome: 'home',
  offers: 'home',
  reviews: 'home',
  instagram: 'home',
  team: 'about',
  how: 'coaching',
  calendar: 'trips',
  travel: 'trips',
  maldives: 'trip-maldives',
  mindset: 'online',
  blog: 'online',
}
if (features.shop) ANCHORS.vouchers = 'shop'

// Old links to the hidden Shop go to the enquiry form instead.
const REDIRECTS = features.shop ? {} : { shop: 'contact', vouchers: 'contact' }

const PATH_PAGES = { '/privacy': 'privacy' }

function readRoute() {
  const raw = window.location.hash.slice(1)
  const [rawName, rawQuery = ''] = raw.split('?')
  const params = new URLSearchParams(rawQuery)
  let h = ''
  try {
    h = decodeURIComponent(rawName)
  } catch {
    /* malformed hash: fall back to home */
  }

  const path = window.location.pathname.replace(/\/+$/, '')
  if (!h && PATH_PAGES[path]) return { page: PATH_PAGES[path], anchor: null, params }

  h = REDIRECTS[h] || h || 'home'
  if (h.startsWith('blog/')) {
    const slug = h.slice(5)
    if (posts.some((p) => p.slug === slug)) return { page: 'post', slug, anchor: null, params }
    return { page: 'online', anchor: 'blog', params }
  }
  if (PAGES.includes(h)) return { page: h, anchor: null, params }
  if (ANCHORS[h]) return { page: ANCHORS[h], anchor: h, params }
  return { page: 'home', anchor: null, params }
}

// On a path page (/privacy), a #link to another page should drop the path: /privacy#faq → /#faq.
function normalisePath() {
  if (window.location.hash && window.location.pathname !== '/') {
    window.history.replaceState(null, '', '/' + window.location.hash)
  }
}

export function useHashRoute() {
  const [route, setRoute] = useState(() => {
    normalisePath()
    return readRoute()
  })

  useEffect(() => {
    const onChange = () => {
      normalisePath()
      setRoute(readRoute())
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  // After the page renders, jump to the anchor or back to the top.
  useLayoutEffect(() => {
    const el = route.anchor && document.getElementById(route.anchor)
    if (el) el.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [route])

  return route
}
