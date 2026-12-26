import { Link } from 'react-router-dom'
import { Brand } from './Brand'
import { siteConfig } from '../config/site'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-intro">
          <Brand />
          <p>{siteConfig.tagline}. Store details and catalogue information will be published when confirmed.</p>
        </div>
        <div className="footer-links">
          <h2>Explore</h2>
          <Link to="/categories">Categories</Link>
          <Link to="/search">Medicine search</Link>
          <Link to="/store">Store information</Link>
        </div>
        <div className="footer-links">
          <h2>Account</h2>
          <Link to="/account">Customer portal</Link>
          <Link to="/account/orders">Order history</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-note">
          <span className="eyebrow">Store details</span>
          <p>Contact and location information will be added when supplied by the store owner.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {siteConfig.brandName}</span>
        <span>Preview only · catalogue, orders, and payments are not connected.</span>
      </div>
    </footer>
  )
}
