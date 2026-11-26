import { CalendarHeart } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { appointmentMessage, whatsappLink } from '../utils/whatsapp.js'

// "Agendar cita": con servicios en el carrito abre el resumen; sin ellos, va directo a WhatsApp.
export default function BookButton({ className = 'button button--secondary', onClick }) {
  const { count, openCart } = useCart()
  const content = (
    <>
      <CalendarHeart size={19} aria-hidden="true" />
      Agendar cita
    </>
  )

  if (count > 0) {
    return (
      <button
        type="button"
        className={className}
        onClick={() => {
          onClick?.()
          openCart()
        }}
      >
        {content}
      </button>
    )
  }

  return (
    <a
      className={className}
      href={whatsappLink(appointmentMessage())}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
    >
      {content}
    </a>
  )
}
