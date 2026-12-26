export function PageIntro({ eyebrow, title, children, centered = false }) {
  return (
    <div className={`page-intro${centered ? ' is-centered' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  )
}
