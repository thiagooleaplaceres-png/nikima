// Mensajes de WhatsApp. Edita aquí el texto que recibirá el negocio.
import { SITE } from '../data/site.js'
import { formatPrice, getTotal } from './cart.js'

export const whatsappLink = (message) => `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`

// "2026-12-05" (campo de fecha) pasa a "05/12/2026"
const formatDate = (iso) => (/^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso.split('-').reverse().join('/') : iso)

const field = (label, value) => (value?.trim() ? `${label} ${value.trim()}` : label)

const details = ({ name = '', date = '', time = '' } = {}) => [
  field('Mi nombre es:', name),
  field('Fecha preferida:', formatDate(date)),
  field('Horario preferido:', time),
]

const closing = 'Quedo pendiente de confirmación. ¡Gracias!'

export function buildOrderMessage(lines, customer) {
  const rows = lines.map((line, index) => {
    const parts = [line.categoryLabel, line.service.name]
    if (line.lengthInfo) parts.push(`Longitud ${line.lengthInfo.singular}`)
    if (line.quantity > 1) parts.push(`Cantidad: ${line.quantity}`)
    parts.push(formatPrice(line.subtotal))
    return `${index + 1}. ${parts.join(' - ')}`
  })

  return [
    `Hola, ${SITE.name}. Quisiera solicitar una cita.`,
    '',
    'Estos son los servicios que deseo:',
    '',
    ...rows,
    '',
    `Total estimado: ${formatPrice(getTotal(lines))}`,
    '',
    ...details(customer),
    '',
    closing,
  ].join('\n')
}

export const appointmentMessage = () =>
  [`Hola, ${SITE.name}. Quisiera solicitar una cita.`, '', ...details(), '', closing].join('\n')

export const contactMessage = () => `Hola, ${SITE.name}. Quisiera hacer una consulta.`
