import { SITE } from '../data/site.js'
import { SERVICES } from '../data/services.js'
import { formatPrice } from '../utils/cart.js'
import { asset } from '../utils/assets.js'
import BookButton from './BookButton.jsx'
import Dragon from './Dragon.jsx'

const lowestPrice = Math.min(...SERVICES.flatMap((s) => (s.prices ? Object.values(s.prices) : [s.price])))

export default function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__art">
          <Dragon variant="hero" />
          <img
            src={asset(SITE.hero.image)}
            alt={SITE.hero.imageAlt}
            width="1018"
            height="673"
            fetchPriority="high"
          />
        </div>
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__name">
            {SITE.name}
          </h1>
          <p className="hero__tagline">{SITE.hero.tagline}</p>
          <p className="hero__text">{SITE.hero.text}</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#servicios">
              Ver servicios
            </a>
            <BookButton />
          </div>
          <p className="hero__fact">
            Servicios desde {formatPrice(lowestPrice)}, con manicura rusa y diseño incluidos.
          </p>
        </div>
      </div>
    </section>
  )
}
