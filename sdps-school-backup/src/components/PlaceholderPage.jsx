import { Link } from 'react-router-dom'
import { PageHero } from './PageHero'

export function PlaceholderPage({ title, description, links = [] }) {
  return (
    <>
      <PageHero title={title} description={description} />
      <section className="section">
        <div className="container content-panel">
          <span className="status-pill">Website section preview</span>
          <h2>{title} at SDPS</h2>
          <p>This page is prepared for the complete SDPS React website. Content can be expanded after school-approved information is available.</p>
          {links.length > 0 && (
            <div className="action-row">
              {links.map((link) => <Link className="btn btn-primary" key={link.to} to={link.to}>{link.label}</Link>)}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
