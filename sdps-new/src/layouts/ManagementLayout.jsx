import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { Brand } from '../components/Brand'

const workspaceLinks = {
  Admin: [
    ['Overview', '/admin'], ['Inventory', '/admin/inventory'], ['Sales & billing', '/admin/sales'],
    ['Purchases', '/admin/purchases'], ['Suppliers', '/admin/suppliers'], ['Customers', '/admin/customers'],
    ['Staff', '/admin/staff'], ['Expenses', '/admin/expenses'], ['Reports', '/admin/reports'], ['Settings', '/admin/settings'],
  ],
  Pharmacist: [
    ['Prescriptions', '/pharmacist/prescriptions'],
    ['Dispensing review', '/pharmacist/dispensing'], ['Approval records', '/pharmacist/approvals'],
  ],
  Customer: [['Account', '/account'], ['Order history', '/account/orders']],
}

export function ManagementLayout({ audience, basePath }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const links = workspaceLinks[audience] ?? []
  const closeSidebar = () => setSidebarOpen(false)

  return (
    <div className="management-shell">
      {sidebarOpen && <button aria-label="Close workspace navigation" className="sidebar-backdrop" onClick={closeSidebar} type="button" />}
      <aside aria-label={`${audience} workspace`} className={`workspace-sidebar${sidebarOpen ? ' is-open' : ''}`}>
        <div className="sidebar-brand-row">
          <Brand compact onClick={closeSidebar} />
          <button aria-label="Close navigation" className="sidebar-close" onClick={closeSidebar} type="button">{'\u00D7'}</button>
        </div>
        <p className="sidebar-caption">{audience} workspace</p>
        <nav aria-label={`${audience} navigation`} className="workspace-nav">
          {links.map(([label, to]) => (
            <NavLink end={to === basePath} key={to} onClick={closeSidebar} to={to}>
              <span aria-hidden="true" className="nav-mark">{label.slice(0, 1)}</span>{label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom-note"><span className="status-dot" />Preview workspace</div>
      </aside>

      <div className="workspace-main">
        <header className="workspace-topbar">
          <button aria-expanded={sidebarOpen} aria-label="Open workspace navigation" className="sidebar-toggle" onClick={() => setSidebarOpen(true)} type="button"><span /><span /><span /></button>
          <span className="workspace-role">{audience} workspace</span>
          <NavLink className="workspace-home-link" to="/">Public website <span aria-hidden="true">{'\u2197'}</span></NavLink>
        </header>
        <main className="workspace-content">
          <div className="preview-banner" role="note">
            <span aria-hidden="true" className="preview-dot" />
            <strong>{'Preview \u2013 Authentication and Backend Integration Pending.'}</strong>
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
