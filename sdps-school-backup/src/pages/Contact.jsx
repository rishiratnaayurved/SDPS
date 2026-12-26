import { PageHero } from '../components/PageHero'

export function Contact() {
  return (
    <>
      <PageHero title="Contact SDPS" description="Get in touch with Smart Digital Public School." />
      <section className="section"><div className="container contact-grid">
        <article><h2>School Address</h2><p>Thawe Road, Tirmuhani, Gopalganj, Bihar, India</p></article>
        <article><h2>Phone</h2><a href="tel:+918434509267">8434509267</a></article>
        <article><h2>Email</h2><a href="mailto:sdpschool@gmail.com">sdpschool@gmail.com</a></article>
      </div></section>
    </>
  )
}
