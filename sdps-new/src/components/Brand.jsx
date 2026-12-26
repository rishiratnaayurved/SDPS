import { Link } from 'react-router-dom'
import { siteConfig } from '../config/site'

export function Brand({ compact = false, onClick }) {
  return (
    <Link aria-label={`${siteConfig.brandName} home`} className="brand" onClick={onClick} to="/">
      <img alt={`${siteConfig.brandName} logo`} className="brand-logo" src={siteConfig.logo} />
      <span className="brand-copy">
        <strong>{siteConfig.brandName}</strong>
        <small>{compact ? siteConfig.shortName : `${siteConfig.shortName} · ${siteConfig.tagline}`}</small>
      </span>
    </Link>
  )
}
