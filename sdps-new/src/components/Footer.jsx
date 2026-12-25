import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand footer-brand" to="/">
            <img src="/assets/images/logo/sdps-logo.png" alt="SDPS logo" />
            <span><strong>SDPS</strong><small>Smart Digital Public School</small></span>
          </Link>
          <p>Modern Education • Smart Learning • Future Skills</p>
        </div>
        <div><h3>Explore</h3><Link to="/about">About Us</Link><Link to="/academics">Academics</Link><Link to="/all-classes">All Classes</Link><Link to="/admissions">Admissions</Link></div>
        <div><h3>Programs</h3><Link to="/smart-classrooms">Smart Classrooms</Link><Link to="/ai-education">AI Education</Link><Link to="/facilities">Facilities</Link><Link to="/scholarships">Scholarships</Link></div>
        <div><h3>Contact</h3><p>Thawe Road, Tirmuhani, Gopalganj, Bihar, India</p><a href="tel:+918434509267">8434509267</a><a href="mailto:sdpschool@gmail.com">sdpschool@gmail.com</a></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 SDPS – Smart Digital Public School</span><span>Privacy • Terms</span></div>
    </footer>
  )
}
