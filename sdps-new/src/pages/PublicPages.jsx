import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'
import { PageIntro } from '../components/PageIntro'
import { siteConfig } from '../config/site'

const publicSection = 'page-section container'

const categories = [
  { icon: 'prescription', title: 'Prescription medicines' },
  { icon: 'wellness', title: 'Everyday wellness' },
  { icon: 'personalCare', title: 'Personal care' },
  { icon: 'healthcare', title: 'Healthcare essentials' },
]

const storePrinciples = [
  { icon: 'information', title: 'Clear information', description: 'Store details will be shown once confirmed by the business.' },
  { icon: 'safety', title: 'Safety-conscious design', description: 'Prescription workflows stay unavailable until secure review is in place.' },
  { icon: 'catalogue', title: 'Verified catalogue', description: 'No medicine listings or stock are shown until approved store data is connected.' },
]

function StoreIcon({ name, className = '' }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></>,
    prescription: <><path d="M8 3.5h8a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z" /><path d="M9 8h6M9 12h2m2 0h2M9 16h6" /></>,
    wellness: <><path d="M20.5 8.5c0 5-8.5 11-8.5 11s-8.5-6-8.5-11a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2Z" /><path d="M12 9v6m-3-3h6" /></>,
    personalCare: <><path d="M8 4h8l1 17H7L8 4Z" /><path d="M10 4V2h4v2m-4 5h4" /></>,
    healthcare: <><path d="M12 3v18M3 12h18" /><path d="M5.6 5.6 18.4 18.4m0-12.8L5.6 18.4" /></>,
    information: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-9h.01" /></>,
    safety: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    catalogue: <><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17Z" /><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20M8 6h8" /></>,
    upload: <><path d="M12 16V4m-5 5 5-5 5 5" /><path d="M4 16v4h16v-4" /></>,
    pharmacist: <><circle cx="12" cy="7" r="4" /><path d="M4 21v-2a8 8 0 0 1 16 0v2M12 13v5m-2.5-2.5h5" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    contact: <><path d="M4 5h16v14H4z" /><path d="m4 7 8 6 8-6" /></>,
  }

  return <svg aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24">{paths[name]}</svg>
}

function CategoryGrid() {
  return (
    <div className="category-grid">
      {categories.map((category) => (
        <article className="category-card card" key={category.title}>
          <span className="category-icon"><StoreIcon name={category.icon} /></span>
          <h3>{category.title}</h3>
          <span className="category-status">Category preview</span>
        </article>
      ))}
    </div>
  )
}

function MedicineSearch() {
  const [query, setQuery] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <form className="medicine-search card" onSubmit={handleSubmit}>
      <label htmlFor="medicine-search-input">Search medicines</label>
      <div className="search-control">
        <StoreIcon className="search-icon" name="search" />
        <input
          autoComplete="off"
          id="medicine-search-input"
          onChange={(event) => {
            setQuery(event.target.value)
            setSubmitted(false)
          }}
          placeholder="Enter a medicine name"
          type="search"
          value={query}
        />
        <button className="button" type="submit">Search</button>
      </div>
      <p>Preview only: the verified medicine catalogue is not connected. Searches are not sent or saved.</p>
      <p aria-live="polite" className="search-status">{submitted ? 'Search is coming soon while the store catalogue is being prepared.' : ''}</p>
    </form>
  )
}

export function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">{siteConfig.shortName} · {siteConfig.tagline}</span>
            <h1>Care begins with <em>trust.</em></h1>
            <p>{siteConfig.brandName} is preparing a helpful place to find store information and browse services. Medicine listings, orders, and payments are not available in this preview.</p>
            <div className="hero-actions">
              <a className="button button-light" href="#medicine-search">Search medicines <span aria-hidden="true">→</span></a>
              <Link className="button button-quiet" to="/categories">Browse categories</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-logo-frame">
              <img alt={`${siteConfig.brandName} official logo`} className="hero-logo" src={siteConfig.logo} />
            </div>
            <span className="hero-visual-note">Official SSMA identity</span>
          </div>
        </div>
      </section>

      <section className={`${publicSection} home-search-section`} id="medicine-search">
        <div className="home-section-heading">
          <div><span className="eyebrow">Medicine catalogue · Preview</span><h2>Find a medicine</h2></div>
          <p>Search will be available when the store's verified catalogue is connected.</p>
        </div>
        <MedicineSearch />
      </section>

      <section className="container intro-section" id="categories">
        <div className="home-section-heading">
          <div><span className="eyebrow">Browse · Preview</span><h2>Product categories</h2></div>
          <p>These category labels are a preview only. No products, stock, or prices are listed.</p>
        </div>
        <CategoryGrid />
      </section>

      <section className="about-band" id="about">
        <div className="container about-grid">
          <div>
            <span className="eyebrow eyebrow-light">About SSMA</span>
            <h2>Shree Shyam Medical Agency</h2>
            <p>{siteConfig.tagline}. This website is being prepared to share store-approved information and services when they are available.</p>
          </div>
          <div className="about-note">
            <StoreIcon name="information" />
            <p>Store history, address, catalogue, contact details, and credentials have not been provided. This preview makes no claims about stock, licensing, or staffing.</p>
          </div>
        </div>
      </section>

      <section className="container intro-section" id="why-ssma">
        <div className="home-section-heading">
          <div><span className="eyebrow">Why SSMA</span><h2>Built with clarity and care.</h2></div>
          <p>A straightforward preview designed around verified information and responsible next steps.</p>
        </div>
        <div className="value-grid">
          {storePrinciples.map((principle) => (
            <article className="value-card card" key={principle.title}>
              <span className="value-icon"><StoreIcon name={principle.icon} /></span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="enquiry-band" id="medicine-enquiry">
        <div className="container preview-grid">
          <div className="preview-copy">
            <span className="eyebrow eyebrow-light">Medicine enquiry · Preview</span>
            <h2>Ask about a medicine</h2>
            <p>Enquiry submission is not connected. This preview does not collect or send medicine or personal information.</p>
          </div>
          <form className="enquiry-preview card">
            <label htmlFor="enquiry-medicine">Medicine name</label>
            <input disabled id="enquiry-medicine" placeholder="Coming soon" />
            <label htmlFor="enquiry-message">Your question</label>
            <textarea disabled id="enquiry-message" placeholder="Enquiries are not available yet" rows="3" />
            <button className="button" disabled type="button">Coming soon</button>
          </form>
        </div>
      </section>

      <section className="container intro-section" id="prescription-upload">
        <div className="home-section-heading">
          <div><span className="eyebrow">Prescription upload · Preview</span><h2>Secure upload is not available yet.</h2></div>
          <p>Prescription-only medicines require valid prescription verification and pharmacist approval before any sale or dispensing.</p>
        </div>
        <div className="upload-preview card">
          <span className="upload-icon"><StoreIcon name="upload" /></span>
          <div><h3>Prescription upload preview</h3><p>Secure storage and pharmacist review are not connected. Please do not share prescription images here.</p></div>
          <button className="button button-outline" disabled type="button">Upload · Coming soon</button>
        </div>
      </section>

      <section className="pharmacist-band" id="pharmacist-assistance">
        <div className="container pharmacist-grid">
          <span className="pharmacist-icon"><StoreIcon name="pharmacist" /></span>
          <div>
            <span className="eyebrow">Pharmacist assistance</span>
            <h2>Guidance details are pending confirmation.</h2>
            <p>No pharmacist service, availability, or registration details have been provided. Any prescription review must be completed by an appropriately authorized pharmacist.</p>
          </div>
        </div>
      </section>

      <section className="container intro-section" id="store-information">
        <div className="home-section-heading">
          <div><span className="eyebrow">Store information</span><h2>Details, once confirmed.</h2></div>
          <p>We will only publish business information supplied and confirmed by the store.</p>
        </div>
        <div className="store-info-grid">
          <article className="info-card card"><span className="info-icon"><StoreIcon name="pin" /></span><div><h3>Address</h3><p>Not provided</p></div></article>
          <article className="info-card card"><span className="info-icon"><StoreIcon name="clock" /></span><div><h3>Store hours</h3><p>Not provided</p></div></article>
          <article className="info-card card"><span className="info-icon"><StoreIcon name="contact" /></span><div><h3>Contact</h3><p>Not provided</p></div></article>
        </div>
      </section>

      <section className="contact-band" id="contact">
        <div className="container contact-inner">
          <div><span className="eyebrow eyebrow-light">Contact SSMA</span><h2>Store contact details are coming soon.</h2><p>No address, phone number, or email has been provided.</p></div>
          <Link className="button button-light" to="/contact">Contact page <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  )
}

export function AboutPage() {
  return <section className={publicSection}><PageIntro eyebrow="About" title={`About ${siteConfig.brandName}`}>This website foundation is ready for store-approved information. No store history, services, or credentials have been supplied yet.</PageIntro><div className="content-grid"><article className="content-card card"><span className="eyebrow">Purpose</span><h2>A clear digital starting point</h2><p>The public site and management workspaces provide a structure for future store information and workflows.</p></article><article className="content-card card"><span className="eyebrow">Information status</span><h2>Awaiting owner-provided details</h2><p>Business identity, location, contact details, catalogue, and regulatory information remain unconfigured.</p></article></div></section>
}

export function CategoriesPage() {
  return <section className={publicSection}><PageIntro eyebrow="Browse · Preview" title="Product categories">Category labels are a preview. No products, stock, or prices are available until the store catalogue is verified and connected.</PageIntro><CategoryGrid /></section>
}

export function SearchPage() {
  return <section className={publicSection}><PageIntro eyebrow="Medicine catalogue · Preview" title="Search medicines">Search is not connected to a catalogue. No products, inventory, or prices are shown here.</PageIntro><MedicineSearch /></section>
}

export function ContactPage() {
  return <section className={publicSection}><PageIntro eyebrow="Get in touch" title={`Contact ${siteConfig.brandName}`}>Store contact details have not been provided yet.</PageIntro><EmptyState icon="\u2709" title="Contact information pending" description="No store address, telephone number, or email address has been supplied. These details will appear after confirmation by the owner." /></section>
}

export function StorePage() {
  return <section className={publicSection}><PageIntro eyebrow="Visit" title="Store information">Business and location information will be published here once confirmed by the store owner.</PageIntro><div className="store-info-grid"><article className="info-card card"><span className="info-icon"><StoreIcon name="pin" /></span><div><h2>Address</h2><p>Not provided</p></div></article><article className="info-card card"><span className="info-icon"><StoreIcon name="clock" /></span><div><h2>Store hours</h2><p>Not provided</p></div></article><article className="info-card card"><span className="info-icon"><StoreIcon name="contact" /></span><div><h2>Contact</h2><p>Not provided</p></div></article></div><p className="quiet-note">No location, contact number, opening hours, licence, or registration details are asserted.</p></section>
}

export function NotFoundPage() {
  return <section className={publicSection}><PageIntro eyebrow="Page not found" title="This page is not available">The address may have changed or the page may not exist.</PageIntro><Link className="button" to="/">Back to home</Link></section>
}
