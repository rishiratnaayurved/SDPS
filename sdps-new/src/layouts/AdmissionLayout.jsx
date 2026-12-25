import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { admissionNavigation, initialDemoApplicants } from '../data/admissionDashboardData'
import './AdmissionDashboard.css'

export function AdmissionLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [applicants, setApplicants] = useState(initialDemoApplicants)
  const location = useLocation()
  const currentPage = admissionNavigation.find((item) => item.path === location.pathname) ??
    (location.pathname.startsWith('/admission-dashboard/applicants/')
      ? admissionNavigation.find((item) => item.label === 'Applicant Details')
      : undefined)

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
    document.title = 'Admissions Preview | SDPS'
    robotsMeta.content = 'noindex, nofollow'

    return () => {
      document.title = originalTitle
      if (createdMeta) robotsMeta.remove()
      else robotsMeta.content = originalRobots
    }
  }, [])

  function updateApplicant(applicantId, changes) {
    setApplicants((current) => current.map((applicant) =>
      applicant.id === applicantId ? { ...applicant, ...changes } : applicant
    ))
  }

  function addDemoEnquiry(className, note) {
    setApplicants((current) => {
      const nextId = current
        .filter((applicant) => applicant.id.startsWith('DEMO-ENQ-'))
        .length + 1
      return [
        ...current,
        {
          id: `DEMO-ENQ-${String(nextId).padStart(3, '0')}`,
          className,
          stage: 'Enquiry',
          status: 'new-enquiry',
          documents: 'not-reviewed',
          note: note.trim() ? `DEMO preview note: ${note.trim()}` : 'DEMO enquiry record only',
        },
      ]
    })
  }

  return (
    <div className="admission-shell">
      {sidebarOpen && (
        <button
          aria-label="Close admission navigation"
          className="admission-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside className={`admission-sidebar${sidebarOpen ? ' is-open' : ''}`}>
        <Link className="admission-brand" to="/admission-dashboard" onClick={() => setSidebarOpen(false)}>
          <span className="admission-brand-mark">S</span>
          <span><strong>SDPS</strong><small>ADMISSIONS PREVIEW</small></span>
        </Link>
        <div className="admission-sidebar-label">ADMISSIONS WORKSPACE</div>
        <nav aria-label="Admission dashboard navigation" className="admission-sidebar-nav">
          {admissionNavigation.map((item) => (
            <NavLink
              end={item.path === '/admission-dashboard'}
              key={item.path}
              onClick={() => setSidebarOpen(false)}
              to={item.path}
            >
              <span className="admission-nav-icon" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="admission-sidebar-bottom">
          <span className="admission-status-dot" />
          <span>Backend integration pending</span>
        </div>
      </aside>

      <div className="admission-main">
        <header className="admission-topbar">
          <button
            aria-expanded={sidebarOpen}
            aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="admission-menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>
          <div className="admission-breadcrumb">SDPS <span>/</span> {currentPage?.label ?? 'Overview'}</div>
          <div className="admission-profile-menu">
            <button
              aria-expanded={profileOpen}
              aria-haspopup="true"
              className="admission-profile-trigger"
              onClick={() => setProfileOpen(!profileOpen)}
              type="button"
            >
              <span className="admission-avatar">DA</span>
              <span className="admission-profile-label"><strong>Demo Admission Staff</strong><small>DEMO PROFILE</small></span>
              <span aria-hidden="true">⌄</span>
            </button>
            {profileOpen && (
              <div className="admission-profile-popover">
                <strong>DEMO STAFF PROFILE</strong>
                <p>No staff identity or authenticated account is connected.</p>
                <Link to="/admission-dashboard/settings" onClick={() => setProfileOpen(false)}>View settings preview</Link>
                <small>Authentication pending · No session</small>
              </div>
            )}
          </div>
        </header>
        <main className="admission-content">
          <div className="admission-preview-alert" role="note">
            <strong>DEMO ENVIRONMENT · BACKEND PENDING</strong>
            <span>All applicant records are synthetic. Status and document controls change local demo state only—no official decision or verification is made.</span>
          </div>
          <Outlet context={{ applicants, updateApplicant, addDemoEnquiry }} />
        </main>
      </div>
    </div>
  )
}
