import { Link } from 'react-router-dom'
import { classGroups } from '../data/classData'
import { SectionHeading } from '../components/SectionHeading'

const whyPoints = [
  { number: '01', title: 'Clear academics', text: 'Age-appropriate learning from Nursery through Class 10.' },
  { number: '02', title: 'Digital learning', text: 'Responsible smart-board learning planned for Classes 6 to 10.' },
  { number: '03', title: 'Parent communication', text: 'Transparent school updates as secure parent systems develop.' },
  { number: '04', title: 'Future readiness', text: 'Responsible AI future skills for Classes 9 and 10 only.' },
]

const learningSteps = [
  { title: 'Understand', text: 'Begin with clear teacher explanation and concept examples.' },
  { title: 'Practise', text: 'Use reading, writing, problem solving and practical activities.' },
  { title: 'Review', text: 'Revise regularly and identify topics that need more support.' },
  { title: 'Improve', text: 'Build confidence through feedback and steady progress.' },
]

export function Home() {
  const allClasses = classGroups.flatMap((group) => group.classes)

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Modern Education • Smart Learning • Future Skills</span>
            <h1>Smart Digital <span>Public School</span></h1>
            <p className="hero-school-name">SDPS • Nursery to Class 10</p>
            <p>Quality education, responsible digital learning and transparent parent communication for every stage of school life.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/admissions">Apply for Admission</Link>
              <Link className="btn btn-secondary" to="/about">Discover SDPS</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="trust-strip" aria-label="School highlights">
        <div className="container trust-strip-grid">
          <article><strong>Nursery–10</strong><span>Complete School Journey</span></article>
          <article><strong>6–10</strong><span>Smart Learning Programme</span></article>
          <article><strong>9–10</strong><span>Responsible AI Education</span></article>
          <article><strong>Parents</strong><span>Transparent Communication</span></article>
        </div>
      </section>

      <section className="section about-section">
        <div className="container premium-grid">
          <div className="premium-media">
            <img src="/assets/images/logo/sdps-brand-banner.png" alt="Smart Digital Public School SDPS banner" />
            <div className="gold-badge"><strong>SDPS</strong><span>Learning with purpose</span></div>
          </div>
          <div className="premium-copy">
            <SectionHeading eyebrow="About SDPS" title="Strong academics with a future-ready outlook." description="Smart Digital Public School combines traditional classroom discipline with age-appropriate technology and transparent communication." />
            <div className="trust-points">
              <article><span>01</span><div><h3>Balanced learning</h3><p>Regular teaching and concept practice remain the priority.</p></div></article>
              <article><span>02</span><div><h3>Growing independence</h3><p>Students build confidence through guided activities and revision.</p></div></article>
              <article><span>03</span><div><h3>Responsible technology</h3><p>Digital learning is introduced thoughtfully and only for appropriate classes.</p></div></article>
            </div>
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container">
          <SectionHeading centered eyebrow="Why Choose SDPS" title="A focused environment for learning and growth" description="Academic clarity, responsible technology and parent-focused communication guide the SDPS approach." />
          <div className="why-grid">
            {whyPoints.map((item) => (
              <article key={item.number}><div className="why-icon">{item.number}</div><h3>{item.title}</h3><p>{item.text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section academic-section">
        <div className="container">
          <SectionHeading centered eyebrow="Nursery to Class 10" title="Explore every stage of learning" description="View individual class information and planned learning support." />
          <div className="home-class-grid">
            {allClasses.map((item) => (
              <Link key={item.slug} to={`/classes/${item.slug}`} className="class-card"><span>{item.slug.includes('nursery') || item.slug.includes('lkg') || item.slug.includes('ukg') ? 'Foundation' : 'Academic'}</span><strong>{item.name}</strong><small>Explore class →</small></Link>
            ))}
          </div>
          <div className="center-action"><Link className="btn btn-secondary" to="/all-classes">View All Classes</Link></div>
        </div>
      </section>

      <section className="section smart-section">
        <div className="container smart-grid">
          <div className="smart-copy">
            <span className="eyebrow light"><span className="gold-dot"></span>Smart Learning</span>
            <h2>Digital classrooms for Classes 6 to 10</h2>
            <p>The smart-learning programme supports subject-wise visual explanation while traditional notebook practice remains essential.</p>
            <ul className="premium-checks"><li>Age-appropriate digital learning</li><li>Visual subject explanations</li><li>Traditional practice and written work continue</li></ul>
            <Link className="btn btn-gold" to="/smart-classrooms">Explore Smart Classrooms</Link>
          </div>
          <div className="feature-number-grid">
            <article><strong>6–10</strong><span>Smart-learning stage</span></article>
            <article><strong>5</strong><span>Smart classrooms proposed</span></article>
            <article><strong>01</strong><span>Clear teaching priority</span></article>
            <article><strong>Book</strong><span>Notebook practice</span></article>
          </div>
        </div>
      </section>

      <section className="section ai-section">
        <div className="container ai-grid">
          <div><span className="eyebrow"><span className="gold-dot"></span>AI Future Skills</span><h2>Responsible AI education for Classes 9 and 10 only</h2><p>Planned as four Saturday sessions per month in a separate fifth period, with optional Sunday practice.</p></div>
          <div className="ai-topic-grid">{['AI fundamentals','AI tools','Prompt writing','Responsible use','Digital safety','Fact checking','Future careers','Practical projects'].map((topic) => <span key={topic}>{topic}</span>)}</div>
        </div>
      </section>

      <section className="section learning-section">
        <div className="container">
          <SectionHeading centered eyebrow="Learning Approach" title="Understand. Practise. Review. Improve." description="A simple, structured learning cycle helps students build steady confidence." />
          <div className="learning-grid">{learningSteps.map((step, index) => <article key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
        </div>
      </section>

      <section className="section scholarship-section">
        <div className="container scholarship-grid">
          <SectionHeading eyebrow="Scholarship" title="Recognising effort and achievement" description="The proposed SDPS Academic Excellence policy includes awards and eligibility rules subject to school approval." />
          <div className="award-grid">
            <article><strong>Rank 1</strong><p>Proposed 100% tuition fee scholarship, subject to published eligibility rules.</p></article>
            <article><strong>Rank 2</strong><p>Special award and certificate.</p></article>
            <article><strong>Rank 3</strong><p>Special award and certificate.</p></article>
          </div>
          <Link className="text-link" to="/scholarships">View Scholarship Details →</Link>
        </div>
      </section>

      <section className="section trust-section">
        <div className="container premium-grid reverse-premium">
          <div>
            <SectionHeading eyebrow="Student Safety and Parent Trust" title="Clear communication and responsible access" description="Future Parent Portal features will be restricted to verified parent and student relationships." />
            <div className="portal-status"><strong>Parent Portal: Under Development</strong><span>Secure login and live student information are not active yet.</span></div>
            <ul className="premium-checks dark"><li>Planned attendance transparency</li><li>Planned entry and exit updates</li><li>Planned homework and report access</li><li>Private student information remains protected</li></ul>
          </div>
          <div className="communication-panel">
            <h3>Communication areas under planning</h3>
            <article><span>IN</span><div><strong>Entry update</strong><p>Future notification after verified school entry.</p></div></article>
            <article><span>OUT</span><div><strong>Exit update</strong><p>Future notification after verified school exit.</p></div></article>
            <article><span>✓</span><div><strong>Academic updates</strong><p>Homework, reports and notices through secure access.</p></div></article>
          </div>
        </div>
      </section>

      <section className="admission-banner">
        <div className="container admission-banner-inner">
          <div><span className="eyebrow light">Admissions</span><h2>Begin your child’s SDPS journey</h2><p>Submit an enquiry for Nursery to Class 10. Admission confirmation requires school approval.</p></div>
          <Link className="btn btn-gold" to="/admissions">Start Admission Enquiry</Link>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-grid">
          <article><span>⌖</span><div><small>School Address</small><strong>Thawe Road, Tirmuhani, Gopalganj, Bihar, India</strong></div></article>
          <article><span>☎</span><div><small>Phone</small><a href="tel:+918434509267">8434509267</a></div></article>
          <article><span>✉</span><div><small>Email</small><a href="mailto:sdpschool@gmail.com">sdpschool@gmail.com</a></div></article>
        </div>
      </section>
    </>
  )
}
