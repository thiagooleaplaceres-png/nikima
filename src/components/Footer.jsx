import { SITE } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a className="wordmark" href="#inicio">
          {SITE.name}
        </a>
        <p>Manicura y pedicura con diseño.</p>
        <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">
          WhatsApp {SITE.phoneDisplay}
        </a>
        <p className="footer__legal">
          © {new Date().getFullYear()} {SITE.name}
        </p>
      </div>
    </footer>
  )
}
