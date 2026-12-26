export function EmptyState({ icon = '○', title, description, action }) {
  return (
    <section className="empty-state card" aria-live="polite">
      <span aria-hidden="true" className="empty-icon">{icon}</span>
      <h2>{title}</h2>
      <p>{description}</p>
      {action}
    </section>
  )
}
