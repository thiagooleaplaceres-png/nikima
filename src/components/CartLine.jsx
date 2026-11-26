import { Minus, Plus, Trash2 } from 'lucide-react'
import { LENGTHS } from '../data/services.js'
import { useCart } from '../context/CartContext.jsx'
import { MAX_QUANTITY, formatPrice } from '../utils/cart.js'
import { asset } from '../utils/assets.js'

export default function CartLine({ line }) {
  const { dispatch } = useCart()
  const { key, service, quantity } = line
  const label = [service.name, line.categoryLabel.toLowerCase(), line.lengthInfo?.label.toLowerCase()]
    .filter(Boolean)
    .join(', ')
  const setQuantity = (value) => dispatch({ type: 'setQuantity', key, quantity: value })

  return (
    <li className="line">
      <img src={asset(service.image)} alt="" width="72" height="72" />
      <div className="line__info">
        <h3>{service.name}</h3>
        <p>
          {line.categoryLabel}, {formatPrice(line.unitPrice)} c/u
        </p>
        {line.lengthInfo && (
          <select
            aria-label={`Longitud de ${label}`}
            value={line.length}
            onChange={(event) => dispatch({ type: 'setLength', key, length: event.target.value })}
          >
            {LENGTHS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label} ({formatPrice(service.prices[option.id])})
              </option>
            ))}
          </select>
        )}
      </div>
      <button
        type="button"
        className="icon-button line__remove"
        onClick={() => dispatch({ type: 'remove', key })}
        aria-label={`Eliminar ${label}`}
      >
        <Trash2 size={19} aria-hidden="true" />
      </button>
      <div className="line__bottom">
        <div className="stepper" role="group" aria-label={`Cantidad de ${label}`}>
          <button type="button" onClick={() => setQuantity(quantity - 1)} disabled={quantity <= 1} aria-label="Quitar uno">
            <Minus size={16} aria-hidden="true" />
          </button>
          <output>{quantity}</output>
          <button
            type="button"
            onClick={() => setQuantity(quantity + 1)}
            disabled={quantity >= MAX_QUANTITY}
            aria-label="Añadir uno"
          >
            <Plus size={16} aria-hidden="true" />
          </button>
        </div>
        <strong className="line__subtotal">{formatPrice(line.subtotal)}</strong>
      </div>
    </li>
  )
}
