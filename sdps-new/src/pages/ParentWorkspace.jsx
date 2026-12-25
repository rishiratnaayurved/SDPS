import { useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import {
  demoChildSummaries,
  demoChildren,
  parentNavigation,
  parentPages,
} from '../data/parentDashboardData'

function ParentPageHeading({ title, description, children }) {
  return (
    <div className="parent-page-heading">
      <div>
        <span className="parent-eyebrow">SDPS PARENT PREVIEW</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </div>
  )
}

function CurrentChild() {
  const { selectedChild } = useOutletContext()
  return <span className="parent-current-child">Selected: <strong>{selectedChild.label}</strong> · {selectedChild.group}</span>
}

function Overview() {
  const { selectedChild } = useOutletContext()
  const summary = demoChildSummaries[selectedChild.id]
  const metrics = [
    { label: 'Linked children', value: '2', note: 'DEMO profiles only', icon: 'CH' },
    { label: 'Attendance summary', value: `${summary.present} / ${summary.present + summary.absent}`, note: 'DEMO only · not live', icon: 'AT' },
    { label: 'Pending homework', value: String(summary.pendingHomework), note: 'DEMO assignments', icon: 'HW' },
    { label: 'Fee status', value: 'Not connected', note: 'No balance data available', icon: 'FE' },
  ]

  return (
    <>
      <ParentPageHeading
        description="A family portal preview for linked-child navigation. All sample counts are illustrative, not school records."
        title="Parent dashboard"
      >
        <CurrentChild />
      </ParentPageHeading>
      <section aria-label="Illustrative parent dashboard summary" className="parent-metric-grid">
        {metrics.map((metric) => (
          <article className="parent-metric-card" key={metric.label}>
            <span className="parent-metric-icon">{metric.icon}</span>
            <span className="parent-metric-label">{metric.label}</span>
            <strong>{metric.value}</strong>
            <small>{metric.note}</small>
          </article>
        ))}
      </section>
      <div className="parent-overview-grid">
        <section className="parent-panel">
          <div className="parent-panel-heading">
            <div><h2>Latest examination results</h2><p>{selectedChild.label} · results are not connected</p></div>
            <span className="parent-demo-tag">NO LIVE RESULTS</span>
          </div>
          <EmptyState title="No examination results available" description="No marks or examination results are shown for this demo child." compact />
          <Link className="parent-panel-link" to="/parent/results">Go to examination results <span aria-hidden="true">→</span></Link>
        </section>
        <section className="parent-panel">
          <div className="parent-panel-heading">
            <div><h2>Recent school notices</h2><p>No notice feed or notifications connected</p></div>
          </div>
          <EmptyState title="No notices connected" description="School notices will appear here after an approved service is connected." compact />
          <Link className="parent-panel-link" to="/parent/notices">View school notices <span aria-hidden="true">→</span></Link>
        </section>
      </div>
      <section className="parent-panel parent-shortcuts">
        <div className="parent-panel-heading"><div><h2>Family access</h2><p>Open a section for the selected demo child</p></div></div>
        <div className="parent-quick-grid">
          {parentNavigation.slice(2, 8).map((item) => (
            <Link key={item.path} to={item.path}>
              <span className="parent-nav-icon">{item.icon}</span>
              <strong>{item.label}</strong>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

function ProfilePage() {
  return (
    <>
      <ParentPageHeading title={parentPages.profile.title} description={parentPages.profile.description} />
      <section className="parent-panel parent-profile-card">
        <span className="parent-profile-large-avatar">DP</span>
        <div>
          <span className="parent-demo-tag">DEMO PROFILE</span>
          <h2>Parent account preview</h2>
          <p>Parent name, phone number, email, and address are intentionally not provided.</p>
          <div className="parent-profile-meta"><span>Account status</span><strong>Authentication pending</strong></div>
          <div className="parent-profile-meta"><span>Linked children</span><strong>2 DEMO profiles</strong></div>
        </div>
      </section>
    </>
  )
}

function ChildrenPage() {
  const { selectedChild, setSelectedChildId } = useOutletContext()
  return (
    <>
      <ParentPageHeading title={parentPages.children.title} description={parentPages.children.description} />
      <div className="parent-child-grid">
        {demoChildren.map((child) => (
          <article className={`parent-panel parent-child-card${selectedChild.id === child.id ? ' is-selected' : ''}`} key={child.id}>
            <span className="parent-demo-tag">DEMO CHILD</span>
            <span className="parent-child-card-mark">CH</span>
            <h2>{child.label}</h2>
            <p>{child.group} · synthetic profile only</p>
            <button
              aria-pressed={selectedChild.id === child.id}
              className="parent-primary-button"
              onClick={() => setSelectedChildId(child.id)}
              type="button"
            >
              {selectedChild.id === child.id ? 'Currently selected' : 'Select demo child'}
            </button>
            <Link to="/parent/student-profile">Open student profile <span aria-hidden="true">→</span></Link>
          </article>
        ))}
      </div>
    </>
  )
}

function StudentProfilePage() {
  const { selectedChild } = useOutletContext()
  return (
    <>
      <ParentPageHeading title={parentPages.studentProfile.title} description={parentPages.studentProfile.description}>
        <CurrentChild />
      </ParentPageHeading>
      <section className="parent-panel parent-student-profile">
        <span className="parent-profile-large-avatar">DC</span>
        <div>
          <span className="parent-demo-tag">DEMO CHILD PROFILE</span>
          <h2>{selectedChild.label}</h2>
          <p>{selectedChild.group} · placeholder group only</p>
          <div className="parent-profile-meta"><span>Student information</span><strong>Not connected</strong></div>
          <div className="parent-profile-meta"><span>Parent-child authorization</span><strong>Authentication pending</strong></div>
          <p className="parent-privacy-note">Actual student profiles must only be available to an authenticated, authorized parent linked to that child.</p>
        </div>
      </section>
    </>
  )
}

function AttendancePage() {
  const { selectedChild } = useOutletContext()
  const [statusFilter, setStatusFilter] = useState('All demo statuses')
  const summary = demoChildSummaries[selectedChild.id]
  const demoRows = [
    { label: 'DEMO sample record 01', status: 'DEMO • Present' },
    { label: 'DEMO sample record 02', status: 'DEMO • Present' },
    { label: 'DEMO sample record 03', status: 'DEMO • Absent' },
  ]
  const rows = demoRows.filter((row) => statusFilter === 'All demo statuses' || row.status === statusFilter)

  return (
    <>
      <ParentPageHeading title={parentPages.attendance.title} description={parentPages.attendance.description}>
        <CurrentChild />
      </ParentPageHeading>
      <section className="parent-panel parent-list-panel">
        <div className="parent-panel-heading">
          <div><h2>{selectedChild.label} · Attendance preview</h2><p>Illustrative summary only · no actual attendance dates or entries</p></div>
          <span className="parent-demo-tag">DEMO DATA</span>
        </div>
        <div className="parent-attendance-summary">
          <div><strong>{summary.present}</strong><span>DEMO present count</span></div>
          <div><strong>{summary.absent}</strong><span>DEMO absent count</span></div>
          <div><strong>Not live</strong><span>School attendance connection</span></div>
        </div>
        <div className="parent-table-tools">
          <label className="parent-filter"><span>Filter status</span><select onChange={(event) => setStatusFilter(event.target.value)} value={statusFilter}>
            <option>All demo statuses</option><option>DEMO • Present</option><option>DEMO • Absent</option>
          </select></label>
        </div>
        <Table columns={['Sample record', 'Status']} rows={rows.map((row) => [row.label, row.status])} emptyTitle="No matching demo entries" emptyDescription="Choose another status filter to view the sample-only rows." />
      </section>
    </>
  )
}

function EntryExitPage() {
  const { selectedChild } = useOutletContext()
  return (
    <>
      <ParentPageHeading title={parentPages.entryExit.title} description={parentPages.entryExit.description}>
        <CurrentChild />
      </ParentPageHeading>
      <section className="parent-panel"><EmptyState title="Entry and exit records are not connected" description={`No entry/exit events or timestamps are available for ${selectedChild.label}. Notifications are not connected.`} /></section>
    </>
  )
}

function ActivityListPage({ kind }) {
  const { selectedChild } = useOutletContext()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All demo statuses')
  const rows = demoChildSummaries[selectedChild.id][kind]
  const filteredRows = useMemo(() => rows.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) &&
    (status === 'All demo statuses' || item.status === status)
  ), [rows, query, status])
  const isHomework = kind === 'homework'
  const page = isHomework ? parentPages.homework : parentPages.classwork

  return (
    <>
      <ParentPageHeading title={page.title} description={page.description}>
        <CurrentChild />
      </ParentPageHeading>
      <section className="parent-panel parent-list-panel">
        <div className="parent-panel-heading">
          <div><h2>{selectedChild.label} · {isHomework ? 'Homework' : 'Classwork'}</h2><p>Sample learning items only · no school assignment is represented</p></div>
          <span className="parent-demo-tag">DEMO RECORDS</span>
        </div>
        <div className="parent-table-tools">
          <label className="parent-search"><span aria-hidden="true">⌕</span><input aria-label={`Search ${page.title.toLowerCase()}`} onChange={(event) => setQuery(event.target.value)} placeholder="Search demo items" type="search" value={query} /></label>
          <label className="parent-filter"><span>Filter status</span><select onChange={(event) => setStatus(event.target.value)} value={status}>
            <option>All demo statuses</option>
            {[...new Set(rows.map((item) => item.status))].map((option) => <option key={option}>{option}</option>)}
          </select></label>
        </div>
        <Table columns={['Sample item', 'Status']} rows={filteredRows.map((item) => [item.title, item.status])} emptyTitle="No matching demo items" emptyDescription="Try a different search or status filter." />
      </section>
    </>
  )
}

function NoDataPage({ pageKey }) {
  const { selectedChild } = useOutletContext()
  const page = parentPages[pageKey]
  const emptyStates = {
    results: ['No examination results available', `No examination result or marks are connected for ${selectedChild.label}.`],
    progress: ['No progress reports connected', `No progress report is available for ${selectedChild.label}.`],
    remarks: ['No teacher remarks connected', 'No teacher identities or comments are displayed in this preview.'],
    fees: ['No fee details connected', 'No fee amounts, balances, or due dates are available.'],
    payments: ['No payment history connected', 'No transaction records are displayed and no payment can be made from this preview.'],
    receipts: ['No fee receipts available', 'No receipt has been created. This page does not generate or represent proof of payment.'],
    notices: ['No school notices connected', 'No school notice or notification feed is available in this preview.'],
  }
  const [title, description] = emptyStates[pageKey]

  return (
    <>
      <ParentPageHeading title={page.title} description={page.description}>
        <CurrentChild />
      </ParentPageHeading>
      <section className="parent-panel">
        <div className="parent-panel-heading"><div><h2>{page.title} · {selectedChild.label}</h2><p>Connected data required</p></div><span className="parent-pending-tag">NOT CONNECTED</span></div>
        <EmptyState title={title} description={description} />
        {pageKey === 'receipts' && <p className="parent-disabled-note">Receipt preview and download controls are unavailable until a verified payment system is connected.</p>}
      </section>
    </>
  )
}

function Table({ columns, rows, emptyTitle, emptyDescription }) {
  if (rows.length === 0) return <EmptyState title={emptyTitle} description={emptyDescription} />
  return (
    <div className="parent-table-wrap">
      <table className="parent-table">
        <thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr></thead>
        <tbody>{rows.map((row, rowIndex) => (
          <tr key={`${row[0]}-${rowIndex}`}>{row.map((cell, cellIndex) => <td key={`${cell}-${cellIndex}`}>{cell}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  )
}

function EmptyState({ title, description, compact = false }) {
  return (
    <div className={`parent-empty-state${compact ? ' is-compact' : ''}`}>
      <span aria-hidden="true">—</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

export function ParentWorkspace({ pageKey }) {
  if (!pageKey) return <Overview />
  if (pageKey === 'profile') return <ProfilePage />
  if (pageKey === 'children') return <ChildrenPage />
  if (pageKey === 'studentProfile') return <StudentProfilePage />
  if (pageKey === 'attendance') return <AttendancePage />
  if (pageKey === 'entryExit') return <EntryExitPage />
  if (pageKey === 'homework' || pageKey === 'classwork') return <ActivityListPage kind={pageKey} />
  return <NoDataPage pageKey={pageKey} />
}
