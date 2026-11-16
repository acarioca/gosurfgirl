import { useEffect, useLayoutEffect, useState } from 'react'

// Every page, and every in-page anchor mapped to the page that holds it.
// A hash can name a page (#trips) or a section on one (#calendar → trips page, scrolled to it).
export const PAGES = ['home', 'about', 'coaching', 'trips', 'trip-maldives', 'online', 'shop', 'faq', 'contact']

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
  vouchers: 'shop',
}

function readHash() {
  let h = ''
  try {
    h = decodeURIComponent(window.location.hash.slice(1))
  } catch {
    /* malformed hash: fall back to home */
  }
  h = h || 'home'
  if (PAGES.includes(h)) return { page: h, anchor: null }
  if (ANCHORS[h]) return { page: ANCHORS[h], anchor: h }
  return { page: 'home', anchor: null }
}

export function useHashRoute() {
  const [route, setRoute] = useState(readHash)

  useEffect(() => {
    const onChange = () => setRoute(readHash())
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
