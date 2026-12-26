import { PageHero } from '../components/PageHero'

export function LoginPage({ role, preview = false }) {
  return (
    <>
      <PageHero eyebrow="Secure School Portal" title={`${role} Login`} description={preview ? 'Parent Portal preview — secure authentication is not connected yet.' : `${role} authentication is not implemented in this frontend-only project.`} />
      <section className="section"><div className="container login-card">
        <h2>{role} login</h2>
        {preview && <p className="status-pill">Preview only — no login is active</p>}
        <form onSubmit={(event) => event.preventDefault()}>
          <label>Registered Mobile Number<input type="tel" placeholder="Enter mobile number" /></label>
          <label>Password<input type="password" placeholder="Enter password" /></label>
          <button className="btn btn-primary" type="submit">Continue</button>
        </form>
      </div></section>
    </>
  )
}
