import { MessageCircle, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { SITE } from '../data/site.js'
import { useCart } from '../context/CartContext.jsx'
import { useDialog } from '../hooks/useDialog.js'
import { formatPrice } from '../utils/cart.js'
import { buildOrderMessage, contactMessage, whatsappLink } from '../utils/whatsapp.js'
import CartLine from './CartLine.jsx'
import QuickAdd from './QuickAdd.jsx'

// Fecha de hoy en la zona horaria del cliente, para no permitir fechas pasadas.
const today = () => {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export default function CartDrawer() {
  const { lines, total, count, dispatch, isOpen, closeCart } = useCart()
  const [customer, setCustomer] = useState({ name: '', date: '', time: '' })
  const dialog = useDialog(isOpen, closeCart)
  const empty = lines.length === 0

  const update = (key) => (event) => setCustomer((c) => ({ ...c, [key]: event.target.value }))

  const goToServices = () => {
    closeCart()
    // Espera a que el diálogo se cierre para poder desplazar la página
    setTimeout(() => document.getElementById('servicios').scrollIntoView(), 50)
  }

  return (
    <dialog {...dialog} className="drawer" aria-labelledby="cart-title">
      <div className="drawer__panel">
        <header className="drawer__header">
          <h2 id="cart-title">Tu carrito</h2>
          <button type="button" className="icon-button" onClick={closeCart} aria-label="Cerrar carrito">
            <X size={24} aria-hidden="true" />
          </button>
        </header>

        <div className="drawer__body">
          {empty ? (
            <div className="drawer__empty">
              <ShoppingBag size={40} aria-hidden="true" />
              <p>Todavía no has agregado servicios.</p>
              <button type="button" className="button button--primary" onClick={goToServices}>
                Ver servicios
              </button>
              <a
                className="button button--secondary"
                href={whatsappLink(contactMessage())}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Escribir por WhatsApp
              </a>
            </div>
          ) : (
            <ul className="lines" aria-label="Servicios seleccionados">
              {lines.map((line) => (
                <CartLine key={line.key} line={line} />
              ))}
            </ul>
          )}

          <QuickAdd />

          {!empty && (
            <fieldset className="customer">
              <legend>Datos para tu cita (opcional)</legend>
              <label>
                Mi nombre es
                <input type="text" autoComplete="name" maxLength="60" value={customer.name} onChange={update('name')} />
              </label>
              <label>
                Fecha preferida
                <input type="date" min={today()} value={customer.date} onChange={update('date')} />
              </label>
              <label>
                Horario preferido
                <input
                  type="text"
                  maxLength="40"
                  placeholder="Ej.: por la tarde"
                  value={customer.time}
                  onChange={update('time')}
                />
              </label>
            </fieldset>
          )}

          {!empty && (
            <button type="button" className="link-button" onClick={() => dispatch({ type: 'clear' })}>
              Vaciar carrito
            </button>
          )}
        </div>

        {!empty && (
          <footer className="drawer__footer">
            <p className="drawer__total" aria-live="polite">
              <span>
                Total estimado
                <small>
                  {count} {count === 1 ? 'servicio' : 'servicios'}
                </small>
              </span>
              <strong>{formatPrice(total)}</strong>
            </p>
            <p className="drawer__note">
              Un diseño muy elaborado tiene un costo adicional, no incluido en este total, que se acuerda por
              WhatsApp.
            </p>
            <a
              className="button button--primary drawer__send"
              href={whatsappLink(buildOrderMessage(lines, customer))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={20} aria-hidden="true" />
              Enviar pedido por WhatsApp
            </a>
            <p className="drawer__note">{SITE.requestNote}</p>
          </footer>
        )}
      </div>
    </dialog>
  )
}
