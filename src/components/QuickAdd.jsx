import { useState } from 'react'
import { CATEGORIES, LENGTHS, SERVICES } from '../data/services.js'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice, getService, getUnitPrice, hasLengths } from '../utils/cart.js'

// Permite elegir categoría, servicio y longitud sin salir del carrito.
export default function QuickAdd() {
  const { addItem } = useCart()
  const [category, setCategory] = useState('manos')
  const [serviceId, setServiceId] = useState('')
  const [length, setLength] = useState('')
  const service = getService(serviceId)
  const needsLength = hasLengths(service)
  const price = service ? getUnitPrice(serviceId, length) : null

  const submit = (event) => {
    event.preventDefault()
    if (price === null) return
    addItem(serviceId, length || null)
    setServiceId('')
    setLength('')
  }

  return (
    <details className="quick-add">
      <summary>Agregar otro servicio desde aquí</summary>
      <form onSubmit={submit}>
        <label>
          Categoría
          <select
            value={category}
            onChange={(event) => {
              setCategory(event.target.value)
              setServiceId('')
              setLength('')
            }}
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Tipo de servicio
          <select value={serviceId} onChange={(event) => setServiceId(event.target.value)}>
            <option value="">Elige un servicio</option>
            {SERVICES.filter((s) => s.category === category).map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        {category === 'manos' && (
          <label>
            Longitud
            <select value={length} onChange={(event) => setLength(event.target.value)} disabled={!needsLength}>
              <option value="">Elige una longitud</option>
              {needsLength &&
                LENGTHS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label} ({formatPrice(service.prices[l.id])})
                  </option>
                ))}
            </select>
          </label>
        )}
        <p className="quick-add__price" aria-live="polite">
          {price === null ? 'Completa la selección para ver el precio.' : `Precio: ${formatPrice(price)}`}
        </p>
        <button type="submit" className="button button--secondary" disabled={price === null}>
          Agregar al carrito
        </button>
      </form>
    </details>
  )
}
