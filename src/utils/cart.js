// Lógica del carrito (sin React, para poder probarla de forma aislada).
// Solo se guarda { serviceId, length, quantity }: el precio SIEMPRE sale del catálogo.
import { CATEGORIES, LENGTHS, SERVICES } from '../data/services.js'

export const MAX_QUANTITY = 10

export const getService = (id) => SERVICES.find((service) => service.id === id)
export const hasLengths = (service) => Boolean(service?.prices)
export const formatPrice = (value) => `$${value}`

export function getUnitPrice(serviceId, length) {
  const service = getService(serviceId)
  if (!service) return null
  if (!hasLengths(service)) return service.price
  return Object.hasOwn(service.prices, length) ? service.prices[length] : null
}

export const lineKey = (serviceId, length) => (length ? `${serviceId}:${length}` : serviceId)

const clamp = (n) => Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(n) || 1))

// Normaliza una línea; devuelve null si el servicio o la longitud no son válidos.
function toItem({ serviceId, length, quantity = 1 }) {
  const service = getService(serviceId)
  if (!service) return null
  const size = hasLengths(service) ? length : null
  if (getUnitPrice(serviceId, size) === null) return null
  return { serviceId, length: size, quantity: clamp(quantity) }
}

// Une líneas repetidas (mismo servicio y longitud).
function merge(items) {
  const byKey = new Map()
  for (const item of items) {
    const key = lineKey(item.serviceId, item.length)
    const found = byKey.get(key)
    byKey.set(key, found ? { ...found, quantity: clamp(found.quantity + item.quantity) } : item)
  }
  return [...byKey.values()]
}

export function sanitizeCart(raw) {
  if (!Array.isArray(raw)) return []
  return merge(raw.map((entry) => (entry ? toItem(entry) : null)).filter(Boolean))
}

export function cartReducer(items, action) {
  const matches = (item) => lineKey(item.serviceId, item.length) === action.key
  switch (action.type) {
    case 'add': {
      const item = toItem(action)
      return item ? merge([...items, item]) : items
    }
    case 'setQuantity':
      return items.map((item) => (matches(item) ? { ...item, quantity: clamp(action.quantity) } : item))
    case 'setLength':
      return merge(
        items.map((item) =>
          matches(item) ? (toItem({ ...item, length: action.length }) ?? item) : item,
        ),
      )
    case 'remove':
      return items.filter((item) => !matches(item))
    case 'clear':
      return []
    default:
      return items
  }
}

// Convierte el carrito en líneas listas para mostrar.
export function getLines(items) {
  return items.map((item) => {
    const service = getService(item.serviceId)
    const unitPrice = getUnitPrice(item.serviceId, item.length)
    return {
      ...item,
      key: lineKey(item.serviceId, item.length),
      service,
      categoryLabel: CATEGORIES.find((c) => c.id === service.category).label,
      lengthInfo: LENGTHS.find((l) => l.id === item.length) ?? null,
      unitPrice,
      subtotal: unitPrice * item.quantity,
    }
  })
}

export const getTotal = (lines) => lines.reduce((sum, line) => sum + line.subtotal, 0)
export const getCount = (items) => items.reduce((sum, item) => sum + item.quantity, 0)
