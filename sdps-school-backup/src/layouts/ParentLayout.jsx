import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { demoChildren, parentNavigation } from '../data/parentDashboardData'
import './ParentDashboard.css'

export function ParentLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [selectedChildId, setSelectedChildId] = useState(demoChildren[0].id)
  const location = useLocation()
  const currentPage = parentNavigation.find((item) => item.path === location.pathname)
  const selectedChild = demoChildren.find((child) => child.id === selectedChildId) ?? demoChildren[0]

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
    document.title = 'Parent Preview | SDPS'
    robotsMeta.content = 'noindex, nofollow'

    return () => {
      document.title = originalTitle
      if (createdMeta) robotsMeta.remove()
      else robotsMeta.content = originalRobots
    }
  }, [])

  return (
    <div className="parent-shell">
      {sidebarOpen && (
        <button
          aria-label="Close parent navigation"
          className="parent-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside className={`parent-sidebar${sidebarOpen ? ' is-open' : ''}`}>
        <Link className="parent-brand" to="/parent" onClick={() => setSidebarOpen(false)}>
          <span className="parent-brand-mark">S</span>
          <span><strong>SDPS</strong><small>PARENT PREVIEW</small></span>
        </Link>
        <div className="parent-sidebar-label">PARENT WORKSPACE</div>
        <nav aria-label="Parent dashboard navigation" className="parent-sidebar-nav">
          {parentNavigation.map((item) => (
            <NavLink
              end={item.path === '/parent'}
              key={item.path}
              onClick={() => setSidebarOpen(false)}
              to={item.path}
            >
              <span className="parent-nav-icon" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="parent-sidebar-bottom">
          <span className="parent-status-dot" />
          <span>Authentication pending</span>
        </div>
      </aside>

      <div className="parent-main">
        <header className="parent-topbar">
          <button
            aria-expanded={sidebarOpen}
            aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="parent-menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>
          <div className="parent-breadcrumb">SDPS <span>/</span> {currentPage?.label ?? 'Overview'}</div>
          <label className="parent-child-switcher">
            <span>Linked child</span>
            <select
              aria-label="Select linked demo child"
              onChange={(event) => setSelectedChildId(event.target.value)}
              value={selectedChildId}
            >
              {demoChildren.map((child) => <option key={child.id} value={child.id}>{child.label}</option>)}
            </select>
          </label>
          <div className="parent-profile-menu">
            <button
              aria-expanded={profileOpen}
              aria-haspopup="true"
              className="parent-profile-trigger"
              onClick={() => setProfileOpen(!profileOpen)}
              type="button"
            >
              <span className="parent-avatar">DP</span>
              <span className="parent-profile-label"><strong>Demo Parent</strong><small>DEMO PROFILE</small></span>
              <span aria-hidden="true">⌄</span>
            </button>
            {profileOpen && (
              <div className="parent-profile-popover">
                <strong>DEMO PARENT PROFILE</strong>
                <p>No real parent account or personal details are connected.</p>
                <Link to="/parent/profile" onClick={() => setProfileOpen(false)}>View profile preview</Link>
                <small>Authentication pending · No session</small>
              </div>
            )}
          </div>
        </header>
        <main className="parent-content">
          <div className="parent-preview-alert" role="note">
            <strong>DEMO ENVIRONMENT · AUTHENTICATION PENDING</strong>
            <span>No live parent-child links, attendance, notices, results, fees, payments, or notifications are connected.</span>
          </div>
          <Outlet context={{ selectedChild, setSelectedChildId }} />
        </main>
      </div>
    </div>
  )
}
