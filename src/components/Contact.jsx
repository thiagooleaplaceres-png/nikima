import { MessageCircle } from 'lucide-react'
import { SITE } from '../data/site.js'
import { contactMessage, whatsappLink } from '../utils/whatsapp.js'
import BookButton from './BookButton.jsx'
import Dragon from './Dragon.jsx'

const STEPS = [
  { title: 'Elige tus servicios', text: 'Agrégalos al carrito y revisa el total estimado.' },
  { title: 'Envía tu pedido', text: 'Se abre WhatsApp con el mensaje ya escrito. Añade tu nombre, fecha y horario.' },
  { title: 'Espera la confirmación', text: 'Te respondemos para acordar la cita y, si hace falta, el precio del diseño.' },
]

export default function Contact() {
  return (
    <section id="contacto" className="section contact" aria-labelledby="contact-title">
      <Dragon variant="contact" />
      <div className="container contact__grid">
        <div>
          <h2 id="contact-title" className="section__title">
            Pide tu cita
          </h2>
          <ol className="steps">
            {STEPS.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="contact__card">
          <h3>Hablemos por WhatsApp</h3>
          <p>¿Tienes una duda o un diseño en mente? Escríbenos, aunque todavía no hayas elegido servicio.</p>
          <a className="contact__phone" href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">
            {SITE.phoneDisplay}
          </a>
          <a
            className="button button--primary"
            href={whatsappLink(contactMessage())}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={19} aria-hidden="true" />
            Escribir por WhatsApp
          </a>
          <BookButton />
          <p className="contact__note">{SITE.requestNote}</p>
        </div>
      </div>
    </section>
  )
}
