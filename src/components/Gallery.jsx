import { useState } from 'react'
import { FILTERS, GALLERY } from '../data/gallery.js'
import { SITE } from '../data/site.js'
import { asset } from '../utils/assets.js'
import Dragon from './Dragon.jsx'
import Lightbox from './Lightbox.jsx'

export default function Gallery() {
  const [filter, setFilter] = useState('todos')
  const [openIndex, setOpenIndex] = useState(null)
  const visible = filter === 'todos' ? GALLERY : GALLERY.filter((g) => g.tags.includes(filter))

  return (
    <section id="galeria" className="section gallery" aria-labelledby="gallery-title">
      <Dragon variant="gallery" />
      <div className="container">
        <h2 id="gallery-title" className="section__title">
          Galería {SITE.name}
        </h2>
        <p className="section__lead">
          Formas, longitudes y acabados para inspirar tu próxima cita.
          {SITE.illustrativeImages && ' Las imágenes son ilustrativas.'}
        </p>

        <div className="filters" role="group" aria-label="Filtrar galería">
          {FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} imágenes
        </p>
        <ul className={`gallery__grid${visible.length < 4 ? ' gallery__grid--few' : ''}`}>
          {visible.map((photo, index) => (
            <li key={photo.image}>
              <button type="button" className="photo" onClick={() => setOpenIndex(index)}>
                <img
                  src={asset(photo.image)}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                />
                <span className="photo__caption">
                  <strong>{photo.title}</strong>
                  <span>{photo.detail}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox photos={visible} index={openIndex} onChange={setOpenIndex} />
    </section>
  )
}
