import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { classGroups } from '../data/classData'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [classesOpen, setClassesOpen] = useState(false)
  const closeMenu = () => { setMenuOpen(false); setClassesOpen(false) }

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="SDPS homepage">
          <img src="/assets/images/logo/sdps-logo.png" alt="SDPS logo" />
          <span><strong>SDPS</strong><small>Smart Digital Public School</small></span>
        </Link>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span></span><span></span><span></span></button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Primary navigation">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <div className={classesOpen ? 'nav-dropdown open' : 'nav-dropdown'}>
            <button type="button" aria-expanded={classesOpen} onClick={() => setClassesOpen((open) => !open)}>Academics <span aria-hidden="true">⌄</span></button>
            <div className="dropdown-menu">
              <Link to="/all-classes" onClick={closeMenu}><strong>All Classes</strong><small>Nursery to Class 10</small></Link>
              {classGroups.flatMap((group) => group.classes).map((item) => <Link key={item.slug} to={`/classes/${item.slug}`} onClick={closeMenu}>{item.name}</Link>)}
            </div>
          </div>
          <NavLink to="/smart-classrooms" onClick={closeMenu}>Smart Learning</NavLink>
          <NavLink to="/ai-education" onClick={closeMenu}>AI Education</NavLink>
          <NavLink to="/facilities" onClick={closeMenu}>Facilities</NavLink>
          <NavLink to="/scholarships" onClick={closeMenu}>Scholarships</NavLink>
          <NavLink to="/admissions" onClick={closeMenu}>Admissions</NavLink>
          <NavLink to="/parent-login" onClick={closeMenu}>Parent Portal</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        </nav>
        <Link className="btn nav-cta" to="/admissions" onClick={closeMenu}>Admission Enquiry</Link>
      </div>
    </header>
  )
}
