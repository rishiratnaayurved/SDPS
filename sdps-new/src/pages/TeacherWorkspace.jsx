import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  demoLearners,
  teacherClasses,
  teacherDemoActivities,
  teacherNavigation,
  teacherPages,
} from '../data/teacherDashboardData'

function TeacherPageHeading({ title, description, children }) {
  return (
    <div className="teacher-page-heading">
      <div>
        <span className="teacher-eyebrow">SDPS TEACHER PREVIEW</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </div>
  )
}

function ClassSelector({ value, onChange, id = 'teacher-class' }) {
  return (
    <label className="teacher-field">
      <span>Assigned class <em>DEMO</em></span>
      <select id={id} onChange={(event) => onChange(event.target.value)} value={value}>
        {teacherClasses.map((classItem) => (
          <option key={classItem.id} value={classItem.id}>{classItem.label}</option>
        ))}
      </select>
    </label>
  )
}

function Overview() {
  const metrics = [
    { label: 'Assigned classes', value: '2', note: 'DEMO figure', icon: 'CL' },
    { label: 'Students in assigned classes', value: '6', note: 'DEMO figure', icon: 'ST' },
    { label: "Today's attendance", value: 'DEMO', note: 'Illustrative only · not live', icon: 'AT' },
    { label: 'Pending homework', value: '3', note: 'DEMO figure', icon: 'HW' },
  ]

  return (
    <>
      <TeacherPageHeading
        description="A preview of teacher tools. Every figure and activity shown here is illustrative, not a real school record."
        title="Teacher dashboard"
      />
      <section aria-label="Illustrative teacher dashboard metrics" className="teacher-metric-grid">
        {metrics.map((metric) => (
          <article className="teacher-metric-card" key={metric.label}>
            <span className="teacher-metric-icon">{metric.icon}</span>
            <span className="teacher-metric-label">{metric.label}</span>
            <strong>{metric.value}</strong>
            <small>{metric.note}</small>
          </article>
        ))}
      </section>
      <div className="teacher-overview-grid">
        <section className="teacher-panel">
          <div className="teacher-panel-heading">
            <div><h2>Recent activities</h2><p>DEMO examples only</p></div>
            <span className="teacher-demo-tag">DEMO</span>
          </div>
          <ul className="teacher-activity-list">
            {teacherDemoActivities.map((activity) => <li key={activity}><span />{activity}</li>)}
          </ul>
        </section>
        <section className="teacher-panel">
          <div className="teacher-panel-heading">
            <div><h2>Quick actions</h2><p>Open a teacher workspace preview</p></div>
          </div>
          <div className="teacher-quick-actions">
            {teacherNavigation.slice(2, 8).map((item) => (
              <Link key={item.path} to={item.path}>
                <span className="teacher-nav-icon">{item.icon}</span>
                <strong>{item.label}</strong>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <div className="teacher-scope-note">
        <strong>Class-limited preview</strong>
        <span>Sample student IDs appear only within the selected demo group. No Admin Dashboard links are provided in this Teacher workspace.</span>
      </div>
    </>
  )
}

function ProfilePage() {
  return (
    <>
      <TeacherPageHeading title={teacherPages.profile.title} description={teacherPages.profile.description} />
      <section className="teacher-panel teacher-profile-card">
        <span className="teacher-profile-large-avatar">DT</span>
        <div>
          <span className="teacher-demo-tag">DEMO PROFILE</span>
          <h2>Teacher profile preview</h2>
          <p>Personal details, contact information, and employment information are intentionally not provided.</p>
          <div className="teacher-profile-meta"><span>Account status</span><strong>Authentication pending</strong></div>
          <div className="teacher-profile-meta"><span>Class assignments</span><strong>DEMO groups only</strong></div>
        </div>
      </section>
    </>
  )
}

function ClassesPage() {
  return (
    <>
      <TeacherPageHeading title={teacherPages.classes.title} description={teacherPages.classes.description} />
      <div className="teacher-class-grid">
        {teacherClasses.map((classItem, index) => (
          <article className="teacher-panel teacher-class-card" key={classItem.id}>
            <span className="teacher-demo-tag">DEMO ASSIGNMENT</span>
            <span className="teacher-class-index">0{index + 1}</span>
            <h2>{classItem.label}</h2>
            <p>Sample group · learner records are synthetic IDs only.</p>
            <Link to={`/teacher/students?class=${classItem.id}`}>View sample student list <span aria-hidden="true">→</span></Link>
          </article>
        ))}
      </div>
    </>
  )
}

function StudentListPage() {
  const params = new URLSearchParams(window.location.search)
  const [classId, setClassId] = useState(teacherClasses.some((item) => item.id === params.get('class')) ? params.get('class') : teacherClasses[0].id)
  const [query, setQuery] = useState('')
  const learners = useMemo(() => demoLearners.filter((learner) =>
    learner.classId === classId && learner.id.toLowerCase().includes(query.toLowerCase())
  ), [classId, query])

  return (
    <>
      <TeacherPageHeading title={teacherPages.students.title} description={teacherPages.students.description} />
      <section className="teacher-panel teacher-list-panel">
        <div className="teacher-panel-heading">
          <div><h2>Sample learner IDs</h2><p>DEMO DATA ONLY · No names or personal information</p></div>
          <span className="teacher-demo-tag">DEMO</span>
        </div>
        <div className="teacher-toolbar">
          <ClassSelector value={classId} onChange={setClassId} />
          <label className="teacher-search"><span aria-hidden="true">⌕</span><input aria-label="Search sample students" onChange={(event) => setQuery(event.target.value)} placeholder="Search demo IDs" type="search" value={query} /></label>
        </div>
        <div className="teacher-table-wrap">
          <table className="teacher-table">
            <thead><tr><th>Sample learner ID</th><th>Assigned group</th><th>Record status</th></tr></thead>
            <tbody>
              {learners.map((learner) => (
                <tr key={learner.id}><td>{learner.id}</td><td>{teacherClasses.find((item) => item.id === learner.classId).label}</td><td><span className="teacher-table-demo">DEMO ONLY</span></td></tr>
              ))}
            </tbody>
          </table>
          {learners.length === 0 && <EmptyState title="No matching demo learners" description="Try another search or choose a different demo class." />}
        </div>
      </section>
    </>
  )
}

function AttendancePage() {
  const [classId, setClassId] = useState(teacherClasses[0].id)
  const learners = demoLearners.filter((learner) => learner.classId === classId)

  return (
    <>
      <TeacherPageHeading title={teacherPages.attendance.title} description={teacherPages.attendance.description}>
        <span className="teacher-pending-badge">NOT SAVED · DEMO</span>
      </TeacherPageHeading>
      <section className="teacher-panel teacher-list-panel">
        <div className="teacher-panel-heading">
          <div><h2>Attendance status preview</h2><p>Statuses are local UI selections only; no attendance is recorded.</p></div>
          <span className="teacher-demo-tag">DEMO</span>
        </div>
        <div className="teacher-toolbar"><ClassSelector value={classId} onChange={setClassId} /></div>
        <div className="teacher-table-wrap">
          <table className="teacher-table">
            <thead><tr><th>Sample learner ID</th><th>Attendance status selection</th></tr></thead>
            <tbody>{learners.map((learner) => (
              <tr key={learner.id}>
                <td>{learner.id}</td>
                <td><select aria-label={`Attendance status for ${learner.id}`} defaultValue="" className="teacher-status-select">
                  <option value="" disabled>Select status</option>
                  <option>Present (DEMO)</option><option>Absent (DEMO)</option><option>Late (DEMO)</option>
                </select></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>
    </>
  )
}

function DraftFormPage({ mode }) {
  const [classId, setClassId] = useState(teacherClasses[0].id)
  const [preview, setPreview] = useState(null)
  const isMarks = mode === 'marks'
  const isHomework = mode === 'homework'
  const page = isMarks
    ? teacherPages.marks
    : isHomework
      ? teacherPages.homework
      : teacherPages.classwork
  const sampleLearners = demoLearners.filter((learner) => learner.classId === classId)

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    setPreview({
      className: teacherClasses.find((item) => item.id === classId).label,
      learnerId: formData.get('learnerId'),
      title: formData.get('title'),
      dueDate: formData.get('dueDate'),
      score: formData.get('score'),
      maxScore: formData.get('maxScore'),
    })
  }

  return (
    <>
      <TeacherPageHeading title={page.title} description={page.description}>
        <span className="teacher-pending-badge">PREVIEW ONLY · NOT SAVED</span>
      </TeacherPageHeading>
      <section className="teacher-panel teacher-form-panel">
        <div className="teacher-panel-heading">
          <div><h2>{isMarks ? 'Marks entry preview' : `${page.title} draft`}</h2><p>Form data remains in this page session only.</p></div>
          <span className="teacher-demo-tag">DEMO FORM</span>
        </div>
        <form className="teacher-form" onSubmit={handleSubmit}>
          <ClassSelector value={classId} onChange={setClassId} />
          {isMarks && (
            <label className="teacher-field">
              <span>Sample learner ID</span>
              <select name="learnerId" required>
                {sampleLearners.map((learner) => <option key={learner.id}>{learner.id}</option>)}
              </select>
            </label>
          )}
          <label className="teacher-field teacher-field-wide">
            <span>{isMarks ? 'Assessment label' : isHomework ? 'Homework title' : 'Classwork title'}</span>
            <input maxLength="90" name="title" placeholder="Enter a sample title" required />
          </label>
          {isMarks ? (
            <>
              <label className="teacher-field"><span>Score</span><input max="100" min="0" name="score" placeholder="0–100" required type="number" /></label>
              <label className="teacher-field"><span>Maximum score</span><input max="100" min="1" name="maxScore" placeholder="For example, 20" required type="number" /></label>
            </>
          ) : isHomework ? (
            <label className="teacher-field"><span>Due date (optional)</span><input name="dueDate" type="date" /></label>
          ) : null}
          <label className="teacher-field teacher-field-wide">
            <span>{isMarks ? 'Teacher note (optional)' : 'Instructions (optional)'}</span>
            <textarea maxLength="400" name="instructions" placeholder="Add preview text only" rows="4" />
          </label>
          <div className="teacher-form-footnote">Submitting creates only an unsaved preview on this screen. It does not publish, save, or update school records.</div>
          <button className="teacher-primary-button" type="submit">{isMarks ? 'Preview marks entry' : 'Preview draft'}</button>
        </form>
        {preview && (
          <div className="teacher-draft-preview" role="status">
            <strong>UNSAVED DEMO PREVIEW</strong>
            <span>{preview.title} · {preview.className}</span>
            {preview.learnerId && <span>{preview.learnerId} · {preview.score} / {preview.maxScore} (sample input)</span>}
            {preview.dueDate && <span>Entered due date: {preview.dueDate}</span>}
            <small>This preview exists only in the current page session. No records were saved or changed.</small>
          </div>
        )}
      </section>
    </>
  )
}

function ProgressPage() {
  return (
    <>
      <TeacherPageHeading title={teacherPages.progress.title} description={teacherPages.progress.description} />
      <section className="teacher-panel"><EmptyState title="No progress reports available" description="Reports are disabled until authenticated, approved student information is connected. No student marks or progress are shown." /></section>
    </>
  )
}

function NoticesPage() {
  return (
    <>
      <TeacherPageHeading title={teacherPages.notices.title} description={teacherPages.notices.description} />
      <section className="teacher-panel"><EmptyState title="No teacher notices connected" description="Official notices will appear here after the school connects an approved notice service." /></section>
    </>
  )
}

function EmptyState({ title, description }) {
  return <div className="teacher-empty-state"><span aria-hidden="true">—</span><h3>{title}</h3><p>{description}</p></div>
}

export function TeacherWorkspace({ pageKey }) {
  if (!pageKey) return <Overview />
  if (pageKey === 'profile') return <ProfilePage />
  if (pageKey === 'classes') return <ClassesPage />
  if (pageKey === 'students') return <StudentListPage />
  if (pageKey === 'attendance') return <AttendancePage />
  if (pageKey === 'homework' || pageKey === 'classwork' || pageKey === 'marks') return <DraftFormPage mode={pageKey} />
  if (pageKey === 'progress') return <ProgressPage />
  if (pageKey === 'notices') return <NoticesPage />
  return <EmptyState title="Teacher page not found" description="Choose a page from the Teacher navigation." />
}
