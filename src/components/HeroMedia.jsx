import { useRef, useState } from 'react'
import { site } from '../data/site.js'

// Full-bleed hero background: a looping muted video when one is configured
// (and the visitor hasn't asked for reduced motion), otherwise the photo.
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function HeroMedia() {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(true)
  const useVideo = Boolean(site.heroVideo) && !prefersReducedMotion()

  function toggle() {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play()
    else v.pause()
    setPlaying(!v.paused)
  }

  return (
    <div className="hero-media" aria-hidden={!useVideo}>
      {useVideo ? (
        <>
          <video ref={videoRef} className="hero-media-el" src={site.heroVideo} poster={site.heroPoster} autoPlay muted loop playsInline preload="metadata" />
          <button className="hero-media-toggle" type="button" onClick={toggle} aria-label={playing ? 'Pause background video' : 'Play background video'}>
            {playing ? (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
            )}
          </button>
        </>
      ) : (
        <img className="hero-media-el kenburns" src={site.heroPoster} alt="" fetchPriority="high" />
      )}
      <div className="hero-media-shade" />
    </div>
  )
}
