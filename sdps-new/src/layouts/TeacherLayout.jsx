import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { teacherNavigation } from '../data/teacherDashboardData'
import './TeacherDashboard.css'

export function TeacherLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const location = useLocation()
  const currentPage = teacherNavigation.find((item) => item.path === location.pathname)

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
    document.title = 'Teacher Preview | SDPS'
    robotsMeta.content = 'noindex, nofollow'

    return () => {
      document.title = originalTitle
      if (createdMeta) robotsMeta.remove()
      else robotsMeta.content = originalRobots
    }
  }, [])

  return (
    <div className="teacher-shell">
      {sidebarOpen && (
        <button
          aria-label="Close teacher navigation"
          className="teacher-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside className={`teacher-sidebar${sidebarOpen ? ' is-open' : ''}`}>
        <Link className="teacher-brand" to="/teacher" onClick={() => setSidebarOpen(false)}>
          <span className="teacher-brand-mark">S</span>
          <span><strong>SDPS</strong><small>TEACHER PREVIEW</small></span>
        </Link>
        <div className="teacher-sidebar-label">TEACHER WORKSPACE</div>
        <nav aria-label="Teacher dashboard navigation" className="teacher-sidebar-nav">
          {teacherNavigation.map((item) => (
            <NavLink
              end={item.path === '/teacher'}
              key={item.path}
              onClick={() => setSidebarOpen(false)}
              to={item.path}
            >
              <span className="teacher-nav-icon" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="teacher-sidebar-bottom">
          <span className="teacher-status-dot" />
          <span>Authentication pending</span>
        </div>
      </aside>

      <div className="teacher-main">
        <header className="teacher-topbar">
          <button
            aria-expanded={sidebarOpen}
            aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="teacher-menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>
          <div className="teacher-breadcrumb">SDPS <span>/</span> {currentPage?.label ?? 'Overview'}</div>
          <div className="teacher-profile-menu">
            <button
              aria-expanded={profileOpen}
              aria-haspopup="true"
              className="teacher-profile-trigger"
              onClick={() => setProfileOpen(!profileOpen)}
              type="button"
            >
              <span className="teacher-avatar">DT</span>
              <span className="teacher-profile-label"><strong>Demo Teacher</strong><small>DEMO PROFILE</small></span>
              <span aria-hidden="true">⌄</span>
            </button>
            {profileOpen && (
              <div className="teacher-profile-popover">
                <strong>DEMO PROFILE</strong>
                <p>No real teacher account is connected.</p>
                <Link to="/teacher/profile" onClick={() => setProfileOpen(false)}>View profile preview</Link>
                <small>Authentication pending · No session</small>
              </div>
            )}
          </div>
        </header>
        <main className="teacher-content">
          <div className="teacher-preview-alert" role="note">
            <strong>DEMO ENVIRONMENT · AUTHENTICATION PENDING</strong>
            <span>Teacher pages are previews only. No live classes, student records, attendance, marks, or saved changes are available.</span>
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
