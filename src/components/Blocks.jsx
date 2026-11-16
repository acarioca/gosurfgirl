// Small presentational building blocks shared across pages.

export function SectionHead({ eyebrow, title, children }) {
  return (
    <div className="stack">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {children}
    </div>
  )
}

export function PageHead({ eyebrow, title, lede }) {
  return (
    <section className="pagehead">
      <div className="in stack">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
      </div>
    </section>
  )
}

export function Steps({ items, style }) {
  return (
    <ol className="steps" style={style}>
      {items.map(([title, text], i) => (
        <li key={title}>
          <span className="num" aria-hidden="true">
            {i + 1}
          </span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  )
}

export function Topics({ items }) {
  return (
    <div className="topics">
      {items.map(([title, text]) => (
        <div className="topic" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  )
}

export function Offer({ where, title, href, cta, img, half, children }) {
  return (
    <article className={half ? 'offer half' : 'offer'}>
      {img && (
        <div className="card-img">
          <img src={img.src} alt={img.alt} style={img.style} />
        </div>
      )}
      <p className="where">{where}</p>
      <h3>{title}</h3>
      <p>{children}</p>
      <a className="more" href={href}>
        {cta}
      </a>
    </article>
  )
}

export function Cta({ children, style }) {
  return (
    <div className="cta" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, ...style }}>
      {children}
    </div>
  )
}

export function PhotoRow({ photos, cols = 'two', className = '', style }) {
  return (
    <div className={`photo-row ${cols} ${className}`.trim()} style={style}>
      {photos.map(([src, alt]) => (
        <div className="frame" key={src}>
          <img src={src} alt={alt} loading="lazy" />
        </div>
      ))}
    </div>
  )
}
