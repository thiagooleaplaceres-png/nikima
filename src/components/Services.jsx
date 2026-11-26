import { Footprints, Hand, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'
import { CATEGORIES, SERVICES } from '../data/services.js'
import { SITE } from '../data/site.js'
import Dragon from './Dragon.jsx'
import ServiceCard from './ServiceCard.jsx'

const ICONS = { manos: Hand, pies: Footprints }
const INTRO = {
  manos: 'Elige la longitud de cada servicio para ver su precio.',
  pies: 'Precio único por servicio, sin elegir longitud.',
}

export default function Services() {
  const [active, setActive] = useState('manos')
  const tabs = useRef({})

  const onKeyDown = (event) => {
    const index = CATEGORIES.findIndex((c) => c.id === active)
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = CATEGORIES[(index + step + CATEGORIES.length) % CATEGORIES.length].id
    setActive(next)
    tabs.current[next].focus()
  }

  return (
    <section id="servicios" className="section services" aria-labelledby="services-title">
      <Dragon variant="services" />
      <div className="container">
        <h2 id="services-title" className="section__title">
          Servicios y precios
        </h2>

        <aside className="included" aria-label="Información importante sobre los servicios">
          <Sparkles size={28} aria-hidden="true" />
          <div>
            <p className="included__text">{SITE.includedNote}</p>
            <p className="included__scope">Se aplica por igual a manos y pies.</p>
          </div>
        </aside>

        <div className="tabs" role="tablist" aria-label="Categoría de servicios" onKeyDown={onKeyDown}>
          {CATEGORIES.map((category) => {
            const Icon = ICONS[category.id]
            const selected = active === category.id
            return (
              <button
                key={category.id}
                ref={(node) => (tabs.current[category.id] = node)}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={selected}
                aria-controls={`panel-${category.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(category.id)}
              >
                <Icon size={20} aria-hidden="true" />
                {category.label}
              </button>
            )
          })}
        </div>

        {CATEGORIES.map((category) => (
          <div
            key={category.id}
            role="tabpanel"
            id={`panel-${category.id}`}
            aria-labelledby={`tab-${category.id}`}
            hidden={active !== category.id}
          >
            <p className="services__intro">{INTRO[category.id]}</p>
            <ul className="services__grid">
              {SERVICES.filter((s) => s.category === category.id).map((service) => (
                <li key={service.id}>
                  <ServiceCard service={service} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
