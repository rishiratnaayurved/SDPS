import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { adminNavigation, adminPageConfig, demoActivities, overviewMetrics } from '../data/adminDashboardData'

function AdminPageHeading({ eyebrow = 'SDPS ADMIN', title, description, children }) {
  return (
    <div className="admin-page-heading">
      <div>
        <span className="admin-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </div>
  )
}

function OverviewPage() {
  return (
    <>
      <AdminPageHeading
        description="A high-level preview of school administration tools. All figures below are illustrative and are not school records."
        title="Dashboard overview"
      />
      <section aria-label="Illustrative dashboard metrics" className="admin-metric-grid">
        {overviewMetrics.map((metric) => (
          <article className="admin-metric-card" key={metric.label}>
            <span className="admin-metric-icon">{metric.icon}</span>
            <span className="admin-metric-label">{metric.label}</span>
            <strong>{metric.value}</strong>
            <small>{metric.change}</small>
          </article>
        ))}
      </section>

      <div className="admin-overview-grid">
        <section className="admin-panel admin-attendance-panel">
          <div className="admin-panel-heading">
            <div><h2>Attendance overview</h2><p>Illustrative DEMO visualization · no live attendance data</p></div>
            <span className="admin-demo-tag">DEMO</span>
          </div>
          <div aria-label="Illustrative weekly attendance chart, demo only" className="admin-chart">
            {[68, 84, 74, 91, 62, 79, 53].map((height, index) => (
              <div className="admin-chart-column" key={index}>
                <span className="admin-chart-bar" style={{ height: `${height}%` }} />
                <small>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}</small>
              </div>
            ))}
          </div>
        </section>
        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div><h2>Recent activity</h2><p>Example activity labels only</p></div>
            <span className="admin-demo-tag">DEMO</span>
          </div>
          <ul className="admin-activity-list">
            {demoActivities.map((activity) => <li key={activity}><span />{activity}</li>)}
          </ul>
        </section>
      </div>

      <section className="admin-panel admin-quick-actions">
        <div className="admin-panel-heading">
          <div><h2>Quick access</h2><p>Open a dashboard section preview</p></div>
        </div>
        <div className="admin-quick-grid">
          {adminNavigation.slice(1, 7).map((item) => (
            <Link key={item.path} to={item.path}>
              <span className="admin-nav-icon">{item.icon}</span>
              <strong>{item.label}</strong>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

function ManagementPage({ pageKey }) {
  const config = adminPageConfig[pageKey]
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All statuses')
  const rows = useMemo(() => (config.rows ?? []).filter((row) => {
    const matchesQuery = row.join(' ').toLowerCase().includes(query.toLowerCase())
    const matchesStatus = status === 'All statuses' || row.includes(status)
    return matchesQuery && matchesStatus
  }), [config.rows, query, status])
  const hasRows = Boolean(config.rows?.length)

  return (
    <>
      <AdminPageHeading description={config.description} title={config.title}>
        <span className="admin-pending-badge">AUTHENTICATION PENDING</span>
      </AdminPageHeading>
      <section className="admin-panel admin-management-panel">
        <div className="admin-panel-heading admin-list-heading">
          <div>
            <h2>{config.title} workspace</h2>
            <p>{hasRows ? 'Sample rows only — not real school records.' : 'No live records are connected.'}</p>
          </div>
          {hasRows && <span className="admin-demo-tag">DEMO DATA</span>}
        </div>
        <div className="admin-table-tools">
          <label className="admin-search">
            <span aria-hidden="true">⌕</span>
            <input
              aria-label={`Search ${config.title.toLowerCase()}`}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search demo records"
              type="search"
              value={query}
            />
          </label>
          <label className="admin-filter">
            <span>Status</span>
            <select aria-label="Filter by status" onChange={(event) => setStatus(event.target.value)} value={status}>
              {(config.filterOptions ?? ['All statuses']).map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
        </div>
        {hasRows && rows.length > 0 ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr>{config.columns.map((column) => <th key={column}>{column}</th>)}</tr></thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row[0]}>{row.map((cell, index) => <td key={`${row[0]}-${index}`}>{cell}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="admin-empty-state">
            <span className="admin-empty-icon" aria-hidden="true">—</span>
            <h3>{hasRows ? 'No matching demo records' : config.emptyTitle}</h3>
            <p>{hasRows ? 'Try another search or status filter.' : config.emptyDescription}</p>
          </div>
        )}
      </section>
    </>
  )
}

export function AdminDashboard({ pageKey }) {
  return pageKey ? <ManagementPage pageKey={pageKey} /> : <OverviewPage />
}
