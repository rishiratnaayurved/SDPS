import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { adminNavigation } from '../data/adminDashboardData'
import './AdminDashboard.css'

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const currentPage = adminNavigation.find((item) => item.path === location.pathname)

  useEffect(() => {
    const originalTitle = document.title
    let robotsMeta = document.querySelector('meta[name="robots"]')
    const createdMeta = !robotsMeta
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta')
      robotsMeta.name = 'robots'
      document.head.appendChild(robotsMeta)
    }
    const originalRobots = robotsMeta.content
    document.title = 'Admin Preview | SDPS'
    robotsMeta.content = 'noindex, nofollow'

    return () => {
      document.title = originalTitle
      if (createdMeta) robotsMeta.remove()
      else robotsMeta.content = originalRobots
    }
  }, [])

  return (
    <div className="admin-shell">
      {sidebarOpen && (
        <button
          aria-label="Close admin navigation"
          className="admin-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside className={`admin-sidebar${sidebarOpen ? ' is-open' : ''}`}>
        <NavLink className="admin-brand" to="/admin" onClick={() => setSidebarOpen(false)}>
          <span className="admin-brand-mark">S</span>
          <span><strong>SDPS</strong><small>ADMIN PREVIEW</small></span>
        </NavLink>
        <div className="admin-sidebar-label">WORKSPACE</div>
        <nav aria-label="Admin dashboard navigation" className="admin-sidebar-nav">
          {adminNavigation.map((item) => (
            <NavLink
              end={item.path === '/admin'}
              key={item.path}
              onClick={() => setSidebarOpen(false)}
              to={item.path}
            >
              <span className="admin-nav-icon" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="admin-sidebar-bottom">
          <span className="admin-status-dot" />
          <span>Authentication pending</span>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            aria-expanded={sidebarOpen}
            aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="admin-menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>
          <div className="admin-breadcrumb">SDPS <span>/</span> {currentPage?.label ?? 'Overview'}</div>
          <NavLink className="admin-exit-link" to="/">Public website <span aria-hidden="true">↗</span></NavLink>
        </header>
        <main className="admin-content">
          <div className="admin-preview-alert" role="note">
            <strong>DEMO ENVIRONMENT</strong>
            <span>Authentication is not connected. Do not use for real school records or production administration.</span>
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
