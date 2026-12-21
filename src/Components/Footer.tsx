import { navLinks, site } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <p className="footer__name">{site.name.toUpperCase()}</p>
      <p className="footer__tagline">Ghostwriter  {site.tagline}</p>
      <nav className="footer__links" aria-label="Footer">
        {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
      </nav>
      <address className="footer__contact">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}>{site.phone}</a>
      </address>
      <hr />
      <p className="footer__legal">
        © {year} {site.name} · <a href="/privacy">Privacy Policy</a> · <a href="/terms">Terms</a>
      </p>
    </footer>
  )
}
