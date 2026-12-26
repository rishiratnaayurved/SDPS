import { Link, useParams } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { classGroups } from '../data/classData'

export function AllClasses() {
  const { slug } = useParams()
  if (slug) {
    const found = classGroups.flatMap((group) => group.classes).find((item) => item.slug === slug)
    return (
      <>
        <PageHero eyebrow="SDPS Academic Information" title={found?.name || 'Class'} description="This React class page is ready for subject, timetable and practice content integration." />
        <section className="section"><div className="container content-panel"><h2>Class Information</h2><p>Official timetables, teacher names and examination schedules should be displayed only after school approval.</p><Link className="btn btn-primary" to="/admissions">Admission Enquiry</Link></div></section>
      </>
    )
  }
  return (
    <>
      <PageHero title="All Classes" description="Explore the learning journey from Nursery to Class 10." />
      <section className="section"><div className="container">
        {classGroups.map((group) => (
          <div key={group.title} className="class-group">
            <h2>{group.title}</h2>
            <div className="home-class-grid">
              {group.classes.map((item) => <Link className="class-card" key={item.slug} to={`/classes/${item.slug}`}><span>SDPS</span><strong>{item.name}</strong><small>Explore class →</small></Link>)}
            </div>
          </div>
        ))}
      </div></section>
    </>
  )
}
