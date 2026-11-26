import { Check, Plus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { LENGTHS } from '../data/services.js'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice, hasLengths } from '../utils/cart.js'
import { asset } from '../utils/assets.js'

export default function ServiceCard({ service }) {
  const { addItem } = useCart()
  const [length, setLength] = useState(null)
  const [missing, setMissing] = useState(false)
  const [added, setAdded] = useState(false)
  const firstOption = useRef(null)
  const withLengths = hasLengths(service)
  const categoryText = service.category === 'manos' ? 'manos' : 'pies'

  useEffect(() => {
    if (!added) return undefined
    const timer = setTimeout(() => setAdded(false), 1600)
    return () => clearTimeout(timer)
  }, [added])

  const handleAdd = () => {
    if (withLengths && !length) {
      setMissing(true)
      firstOption.current.focus()
      return
    }
    const size = LENGTHS.find((l) => l.id === length)
    const description = size ? `${categoryText}, ${size.label.toLowerCase()}` : categoryText
    if (addItem(service.id, length, `Agregado: ${service.name} (${description})`)) setAdded(true)
  }

  return (
    <article className="card">
      <div className="card__media">
        <img src={asset(service.image)} alt={service.alt} width="720" height="540" loading="lazy" />
      </div>
      <div className="card__body">
        <h3 className="card__title">{service.name}</h3>

        {withLengths ? (
          <fieldset
            className={`lengths${missing ? ' lengths--missing' : ''}`}
            aria-describedby={missing ? `${service.id}-error` : undefined}
          >
            <legend className="sr-only">Longitud para {service.name}</legend>
            {LENGTHS.map((option, index) => (
              <label key={option.id} className="lengths__option">
                <input
                  ref={index === 0 ? firstOption : undefined}
                  type="radio"
                  name={`longitud-${service.id}`}
                  value={option.id}
                  checked={length === option.id}
                  onChange={() => {
                    setLength(option.id)
                    setMissing(false)
                  }}
                />
                <span>
                  <span className="lengths__label">{option.label}</span>
                  <span className="lengths__price">{formatPrice(service.prices[option.id])}</span>
                </span>
              </label>
            ))}
          </fieldset>
        ) : (
          <p className="card__price">
            <span>Precio</span>
            <strong>{formatPrice(service.price)}</strong>
          </p>
        )}

        {missing && (
          <p id={`${service.id}-error`} className="card__error" role="alert">
            Elige una longitud para agregar este servicio.
          </p>
        )}

        <button
          type="button"
          className={`button button--primary card__add${added ? ' card__add--done' : ''}`}
          onClick={handleAdd}
          aria-label={`Agregar al carrito: ${service.name}, ${categoryText}`}
        >
          {added ? <Check size={19} aria-hidden="true" /> : <Plus size={19} aria-hidden="true" />}
          {added ? 'Agregado' : 'Agregar al carrito'}
        </button>
      </div>
    </article>
  )
}
