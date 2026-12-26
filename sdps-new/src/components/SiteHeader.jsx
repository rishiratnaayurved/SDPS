import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Brand } from './Brand'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/categories', label: 'Categories' },
  { to: '/store', label: 'Store information' },
  { to: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="site-header-inner container">
        <Brand onClick={closeMenu} />
        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span /><span /><span />
        </button>
        <nav aria-label="Main navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`} id="primary-navigation">
          {links.map((item) => <NavLink end={item.end} key={item.to} onClick={closeMenu} to={item.to}>{item.label}</NavLink>)}
          <Link className="button button-small" onClick={closeMenu} to="/search">Search medicines</Link>
        </nav>
      </div>
    </header>
  )
}
