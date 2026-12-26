import { useMemo, useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router-dom'
import {
  admissionClasses,
  admissionPages,
  documentLabels,
  statusLabels,
} from '../data/admissionDashboardData'

function AdmissionPageHeading({ title, description, children }) {
  return (
    <div className="admission-page-heading">
      <div>
        <span className="admission-eyebrow">SDPS ADMISSIONS PREVIEW</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </div>
  )
}

function Overview() {
  const { applicants } = useOutletContext()
  const enquiries = applicants.filter((applicant) => applicant.stage === 'Enquiry')
  const applications = applicants.filter((applicant) => applicant.stage === 'Application')
  const metrics = [
    { label: 'Total enquiries', value: enquiries.length, icon: 'EN' },
    { label: 'New applications', value: applications.length, icon: 'AP' },
    { label: 'Pending verification', value: applications.filter((applicant) => applicant.status === 'pending-verification').length, icon: 'DC' },
    { label: 'Approved applications', value: applications.filter((applicant) => applicant.status === 'approved-preview').length, icon: 'OK' },
    { label: 'Rejected applications', value: applications.filter((applicant) => applicant.status === 'rejected-preview').length, icon: 'RJ' },
  ]
  const statusCounts = [
    ['Pending verification', applications.filter((applicant) => applicant.status === 'pending-verification').length],
    ['Under review', applications.filter((applicant) => applicant.status === 'under-review').length],
    ['Approval preview · not official', applications.filter((applicant) => applicant.status === 'approved-preview').length],
    ['Rejection preview · not official', applications.filter((applicant) => applicant.status === 'rejected-preview').length],
  ]

  return (
    <>
      <AdmissionPageHeading
        description="A sample-only overview of the admissions workflow. Counts below describe synthetic records in this browser session."
        title="Admission dashboard"
      />
      <section aria-label="Illustrative admission totals" className="admission-metric-grid">
        {metrics.map((metric) => (
          <article className="admission-metric-card" key={metric.label}>
            <span className="admission-metric-icon">{metric.icon}</span>
            <span className="admission-metric-label">{metric.label}</span>
            <strong>{metric.value}</strong>
            <small>DEMO count · not school totals</small>
          </article>
        ))}
      </section>
      <div className="admission-overview-grid">
        <section className="admission-panel">
          <div className="admission-panel-heading">
            <div><h2>Recent enquiries</h2><p>Generic demo IDs only · no contact details</p></div>
            <span className="admission-demo-tag">DEMO</span>
          </div>
          <ApplicantTable applicants={enquiries.slice(0, 4)} compact />
          <Link className="admission-panel-link" to="/admission-dashboard/enquiries">View all enquiries <span aria-hidden="true">→</span></Link>
        </section>
        <section className="admission-panel">
          <div className="admission-panel-heading">
            <div><h2>Application status overview</h2><p>Preview states only · not official decisions</p></div>
            <span className="admission-demo-tag">DEMO</span>
          </div>
          <div className="admission-status-summary">
            {statusCounts.map(([label, count]) => (
              <div key={label}><span>{label}</span><strong>{count}</strong></div>
            ))}
          </div>
          <Link className="admission-panel-link" to="/admission-dashboard/status">Manage demo application status <span aria-hidden="true">→</span></Link>
        </section>
      </div>
      <section className="admission-panel admission-quick-panel">
        <div className="admission-panel-heading"><div><h2>Quick access</h2><p>Open an admissions workspace preview</p></div></div>
        <div className="admission-quick-grid">
          {[
            '/admission-dashboard/enquiries',
            '/admission-dashboard/applications',
            '/admission-dashboard/documents',
            '/admission-dashboard/status',
          ].map((path) => {
            const item = admissionPagesByPath(path)
            return <Link key={path} to={path}><span className="admission-nav-icon">{item.icon}</span><strong>{item.label}</strong><span aria-hidden="true">→</span></Link>
          })}
        </div>
      </section>
    </>
  )
}

function admissionPagesByPath(path) {
  return {
    '/admission-dashboard/enquiries': { label: 'New Enquiries', icon: 'EN' },
    '/admission-dashboard/applications': { label: 'Applications', icon: 'AP' },
    '/admission-dashboard/documents': { label: 'Document Verification', icon: 'DC' },
    '/admission-dashboard/status': { label: 'Application Status', icon: 'ST' },
  }[path]
}

function ApplicantTable({ applicants, compact = false }) {
  if (!applicants.length) return <EmptyState title="No DEMO records in this view" description="Change a filter or add a clearly labeled local demo enquiry to explore the interface." compact={compact} />

  return (
    <div className="admission-table-wrap">
      <table className="admission-table">
        <thead><tr><th>Applicant ID</th><th>Class</th><th>Status</th>{!compact && <th>Documents</th>}<th>Details</th></tr></thead>
        <tbody>
          {applicants.map((applicant) => (
            <tr key={applicant.id}>
              <td><strong>{applicant.id}</strong></td>
              <td>{applicant.className}</td>
              <td><span className="admission-table-status">{statusLabels[applicant.status]}</span></td>
              {!compact && <td>{documentLabels[applicant.documents]}</td>}
              <td><Link to={`/admission-dashboard/applicants/${applicant.id}`}>View details</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ApplicantListPage({ kind }) {
  const { applicants, addDemoEnquiry } = useOutletContext()
  const [query, setQuery] = useState('')
  const [classFilter, setClassFilter] = useState('All classes')
  const [statusFilter, setStatusFilter] = useState('All demo statuses')
  const [formOpen, setFormOpen] = useState(false)
  const page = admissionPages[kind]
  const source = applicants.filter((applicant) => applicant.stage === (kind === 'enquiries' ? 'Enquiry' : 'Application'))
  const filtered = useMemo(() => source.filter((applicant) => {
    const matchesText = applicant.id.toLowerCase().includes(query.toLowerCase()) ||
      applicant.className.toLowerCase().includes(query.toLowerCase())
    const matchesClass = classFilter === 'All classes' || applicant.className === classFilter
    const matchesStatus = statusFilter === 'All demo statuses' || statusLabels[applicant.status] === statusFilter
    return matchesText && matchesClass && matchesStatus
  }), [source, query, classFilter, statusFilter])

  function handleEnquirySubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    addDemoEnquiry(formData.get('className'), formData.get('note'))
    event.currentTarget.reset()
  }

  return (
    <>
      <AdmissionPageHeading title={page.title} description={page.description}>
        {kind === 'enquiries' && <button className="admission-secondary-button" onClick={() => setFormOpen(!formOpen)} type="button">{formOpen ? 'Close enquiry preview' : 'Open enquiry form preview'}</button>}
      </AdmissionPageHeading>
      {kind === 'enquiries' && formOpen && (
        <section className="admission-panel admission-form-panel">
          <div className="admission-panel-heading"><div><h2>Admission enquiry form preview</h2><p>Submitting adds a synthetic DEMO row in this page session only.</p></div><span className="admission-demo-tag">NO SCHOOL SUBMISSION</span></div>
          <form className="admission-form" onSubmit={handleEnquirySubmit}>
            <label className="admission-field"><span>Class of interest</span><select name="className" required>{admissionClasses.map((className) => <option key={className}>{className}</option>)}</select></label>
            <label className="admission-field admission-field-wide"><span>Optional demo note</span><textarea maxLength="160" name="note" placeholder="Do not enter real names or contact information" rows="3" /></label>
            <p className="admission-form-note">No parent/student name, phone, email, or document is collected. This does not submit an enquiry to SDPS.</p>
            <button className="admission-primary-button" type="submit">Add local DEMO enquiry</button>
          </form>
        </section>
      )}
      <section className="admission-panel admission-list-panel">
        <div className="admission-panel-heading">
          <div><h2>{kind === 'enquiries' ? 'Enquiry records' : 'Application records'}</h2><p>All rows are synthetic and marked DEMO.</p></div>
          <span className="admission-demo-tag">DEMO DATA</span>
        </div>
        <div className="admission-toolbar">
          <label className="admission-search"><span aria-hidden="true">⌕</span><input aria-label="Search applicants" onChange={(event) => setQuery(event.target.value)} placeholder="Search demo ID or class" type="search" value={query} /></label>
          <label className="admission-filter"><span>Class</span><select onChange={(event) => setClassFilter(event.target.value)} value={classFilter}><option>All classes</option>{admissionClasses.map((className) => <option key={className}>{className}</option>)}</select></label>
          <label className="admission-filter"><span>Status</span><select onChange={(event) => setStatusFilter(event.target.value)} value={statusFilter}>
            <option>All demo statuses</option>{Object.values(statusLabels).map((label) => <option key={label}>{label}</option>)}
          </select></label>
        </div>
        <ApplicantTable applicants={filtered} />
      </section>
    </>
  )
}

function ApplicantDetailsPage() {
  const { applicants, updateApplicant } = useOutletContext()
  const { applicantId } = useParams()
  const applicant = applicants.find((item) => item.id === applicantId)

  if (!applicant) {
    return <><AdmissionPageHeading title={admissionPages.details.title} description={admissionPages.details.description} /><section className="admission-panel"><EmptyState title="DEMO applicant not found" description="Choose an applicant from the enquiry or application list." /><Link className="admission-panel-link" to="/admission-dashboard/applications">Back to applications</Link></section></>
  }

  return (
    <>
      <AdmissionPageHeading title={admissionPages.details.title} description={admissionPages.details.description}>
        <span className="admission-demo-tag">DEMO RECORD</span>
      </AdmissionPageHeading>
      <section className="admission-panel admission-detail-panel">
        <div className="admission-panel-heading"><div><h2>{applicant.id}</h2><p>Synthetic applicant record · no personal details</p></div><span className="admission-table-status">{statusLabels[applicant.status]}</span></div>
        <div className="admission-detail-grid">
          <DetailItem label="Record type" value={`DEMO ${applicant.stage}`} />
          <DetailItem label="Class of interest" value={`DEMO • ${applicant.className}`} />
          <DetailItem label="Application status" value={statusLabels[applicant.status]} />
          <DetailItem label="Document status" value={documentLabels[applicant.documents]} />
        </div>
        <div className="admission-detail-note"><strong>Record note</strong><span>{applicant.note}</span></div>
        <div className="admission-detail-actions">
          <Link className="admission-secondary-button" to="/admission-dashboard/documents">Review document status</Link>
          {applicant.stage === 'Application' && <Link className="admission-secondary-button" to="/admission-dashboard/status">Update demo status</Link>}
        </div>
        <p className="admission-honesty-note">This view does not confirm admission, verify documents, or represent an official school record.</p>
      </section>
      <div className="admission-detail-demo-tools">
        <span>Temporary demo state: {statusLabels[applicant.status]}</span>
        <button className="admission-quiet-button" onClick={() => updateApplicant(applicant.id, { status: 'under-review' })} type="button">Reset to DEMO review state</button>
      </div>
    </>
  )
}

function DocumentVerificationPage() {
  const { applicants, updateApplicant } = useOutletContext()
  const [query, setQuery] = useState('')
  const applications = applicants.filter((applicant) => applicant.stage === 'Application')
  const filtered = applications.filter((applicant) => applicant.id.toLowerCase().includes(query.toLowerCase()))

  return (
    <>
      <AdmissionPageHeading title={admissionPages.documents.title} description={admissionPages.documents.description}>
        <span className="admission-pending-tag">NO DOCUMENTS CONNECTED</span>
      </AdmissionPageHeading>
      <section className="admission-panel admission-list-panel">
        <div className="admission-panel-heading"><div><h2>Document status preview</h2><p>Demo note only · no document upload, review, or verification occurs.</p></div><span className="admission-demo-tag">DEMO</span></div>
        <div className="admission-toolbar">
          <label className="admission-search"><span aria-hidden="true">⌕</span><input aria-label="Search applications for document preview" onChange={(event) => setQuery(event.target.value)} placeholder="Search DEMO application ID" type="search" value={query} /></label>
        </div>
        <div className="admission-table-wrap">
          <table className="admission-table"><thead><tr><th>DEMO application</th><th>Class</th><th>Attached document</th><th>Preview status</th><th>Action</th></tr></thead>
            <tbody>{filtered.map((applicant) => (
              <tr key={applicant.id}>
                <td>{applicant.id}</td><td>{applicant.className}</td><td>No file attached</td>
                <td>{documentLabels[applicant.documents]}</td>
                <td><button className="admission-inline-button" onClick={() => updateApplicant(applicant.id, { documents: applicant.documents === 'not-reviewed' ? 'preview-noted' : 'not-reviewed' })} type="button">{applicant.documents === 'not-reviewed' ? 'Add demo review note' : 'Reset demo note'}</button></td>
              </tr>
            ))}</tbody>
          </table>
          {filtered.length === 0 && <EmptyState title="No matching DEMO applications" description="Try another application ID search." compact />}
        </div>
        <p className="admission-honesty-note admission-panel-note">“Review note only” is not document verification. No document is provided or assessed.</p>
      </section>
    </>
  )
}

function ApplicationStatusPage() {
  const { applicants, updateApplicant } = useOutletContext()
  const applications = applicants.filter((applicant) => applicant.stage === 'Application')
  const choices = [
    ['pending-verification', statusLabels['pending-verification']],
    ['under-review', statusLabels['under-review']],
    ['approved-preview', statusLabels['approved-preview']],
    ['rejected-preview', statusLabels['rejected-preview']],
  ]

  return (
    <>
      <AdmissionPageHeading title={admissionPages.status.title} description={admissionPages.status.description}>
        <span className="admission-pending-tag">LOCAL DEMO STATE ONLY</span>
      </AdmissionPageHeading>
      <section className="admission-panel admission-list-panel">
        <div className="admission-panel-heading"><div><h2>Application status controls</h2><p>Changes are temporary in-browser previews, not school decisions.</p></div><span className="admission-demo-tag">DEMO</span></div>
        <div className="admission-status-list">
          {applications.map((applicant) => (
            <article className="admission-status-row" key={applicant.id}>
              <div><strong>{applicant.id}</strong><span>{applicant.className} · {statusLabels[applicant.status]}</span></div>
              <label className="admission-status-control"><span>Preview status</span><select aria-label={`Demo status for ${applicant.id}`} onChange={(event) => updateApplicant(applicant.id, { status: event.target.value })} value={applicant.status}>
                {choices.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select></label>
              <Link to={`/admission-dashboard/applicants/${applicant.id}`}>Details</Link>
            </article>
          ))}
        </div>
        <p className="admission-honesty-note admission-panel-note">Approval and rejection options are visibly marked as preview-only. They never confirm or reject a real admission.</p>
      </section>
    </>
  )
}

function DecisionListPage({ decision }) {
  const { applicants } = useOutletContext()
  const isApprovedPreview = decision === 'approved-preview'
  const matches = applicants.filter((applicant) => applicant.status === decision)
  const page = admissionPages[isApprovedPreview ? 'approved' : 'rejected']
  return (
    <>
      <AdmissionPageHeading title={page.title} description={page.description}>
        <span className="admission-pending-tag">PREVIEW ONLY</span>
      </AdmissionPageHeading>
      <section className="admission-panel admission-list-panel">
        <div className="admission-panel-heading"><div><h2>{isApprovedPreview ? 'Approval decision previews' : 'Rejection decision previews'}</h2><p>Not official decisions · no admissions confirmed</p></div><span className="admission-demo-tag">DEMO</span></div>
        {matches.length ? <ApplicantTable applicants={matches} /> : <EmptyState title={`No DEMO ${isApprovedPreview ? 'approval' : 'rejection'} previews`} description="Use Application Status to create a temporary decision preview. This will not affect a real applicant." />}
      </section>
    </>
  )
}

function ReportsPage() {
  const { applicants } = useOutletContext()
  const byClass = admissionClasses.map((className) => ({
    className,
    count: applicants.filter((applicant) => applicant.className === className).length,
  })).filter((item) => item.count > 0)
  return (
    <>
      <AdmissionPageHeading title={admissionPages.reports.title} description={admissionPages.reports.description} />
      <section className="admission-panel admission-list-panel">
        <div className="admission-panel-heading"><div><h2>Demo enquiry and application counts by class</h2><p>No personal data · counts are generated only from local synthetic records</p></div><span className="admission-demo-tag">DEMO REPORT</span></div>
        <div className="admission-table-wrap"><table className="admission-table"><thead><tr><th>Class</th><th>DEMO enquiry/application count</th><th>Data source</th></tr></thead><tbody>
          {byClass.map((item) => <tr key={item.className}><td>{item.className}</td><td>{item.count}</td><td>Browser-only demo state</td></tr>)}
        </tbody></table></div>
      </section>
    </>
  )
}

function SettingsPage() {
  return (
    <>
      <AdmissionPageHeading title={admissionPages.settings.title} description={admissionPages.settings.description} />
      <section className="admission-panel">
        <div className="admission-panel-heading"><div><h2>Configuration status</h2><p>Settings are shown as pending, not editable.</p></div><span className="admission-pending-tag">READ ONLY</span></div>
        <div className="admission-settings-list">
          <div><span>Authentication</span><strong>Pending</strong></div>
          <div><span>Admission backend</span><strong>Not connected</strong></div>
          <div><span>Document storage</span><strong>Not connected</strong></div>
          <div><span>Official status policy</span><strong>Requires school approval</strong></div>
        </div>
        <p className="admission-honesty-note">No configuration changes can be saved from this preview.</p>
      </section>
    </>
  )
}

function DetailItem({ label, value }) {
  return <div className="admission-detail-item"><span>{label}</span><strong>{value}</strong></div>
}

function EmptyState({ title, description, compact = false }) {
  return <div className={`admission-empty-state${compact ? ' is-compact' : ''}`}><span aria-hidden="true">—</span><h3>{title}</h3><p>{description}</p></div>
}

export function AdmissionWorkspace({ pageKey }) {
  if (!pageKey) return <Overview />
  if (pageKey === 'enquiries' || pageKey === 'applications') return <ApplicantListPage kind={pageKey} />
  if (pageKey === 'details') return <ApplicantDetailsPage />
  if (pageKey === 'documents') return <DocumentVerificationPage />
  if (pageKey === 'status') return <ApplicationStatusPage />
  if (pageKey === 'approved' || pageKey === 'rejected') return <DecisionListPage decision={pageKey === 'approved' ? 'approved-preview' : 'rejected-preview'} />
  if (pageKey === 'reports') return <ReportsPage />
  if (pageKey === 'settings') return <SettingsPage />
  return <EmptyState title="Admission page not found" description="Choose a page from the admissions navigation." />
}
