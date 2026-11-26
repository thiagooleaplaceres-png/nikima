import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { GALLERY } from '../src/data/gallery.js'
import { SERVICES } from '../src/data/services.js'
import { SITE } from '../src/data/site.js'
import { cartReducer, getCount, getLines, getTotal, sanitizeCart } from '../src/utils/cart.js'
import { buildOrderMessage, whatsappLink } from '../src/utils/whatsapp.js'

// Lista de precios oficial. Si cambian los precios del negocio, actualízala aquí también.
const PRICE_LIST = {
  'manos-gel-sencillo': [2, 3, 4],
  'manos-rubber-base': [3, 4, 5],
  'manos-gel-construccion': [3, 4, 6],
  'manos-polygel': [3, 4, 6],
  'manos-softgel': [3, 4, 5],
  'manos-acrilico': [3, 4, 4],
  'pies-gel-sencillo': 2,
  'pies-rubber-base': 2,
  'pies-gel-construccion': 3,
  'pies-polygel': 3,
  'pies-softgel': 3,
  'pies-acrilico': 2,
}

const add = (items, serviceId, length, quantity) =>
  cartReducer(items, { type: 'add', serviceId, length, quantity })

test('los 12 servicios tienen exactamente los precios oficiales', () => {
  assert.equal(SERVICES.length, 12)
  for (const service of SERVICES) {
    const actual = service.prices
      ? [service.prices.cortas, service.prices.medianas, service.prices.largas]
      : service.price
    assert.deepEqual(actual, PRICE_LIST[service.id], service.id)
  }
})

test('el mensaje coincide con el formato pedido y suma $11', () => {
  let cart = add([], 'manos-gel-sencillo', 'medianas')
  cart = add(cart, 'manos-polygel', 'largas')
  cart = add(cart, 'pies-acrilico')
  assert.equal(
    buildOrderMessage(getLines(cart)),
    `Hola, NIKKIMA. Quisiera solicitar una cita.

Estos son los servicios que deseo:

1. Manos - Gel sencillo - Longitud mediana - $3
2. Manos - Polygel - Longitud larga - $6
3. Pies - Acrílico - $2

Total estimado: $11

Mi nombre es:
Fecha preferida:
Horario preferido:

Quedo pendiente de confirmación. ¡Gracias!`,
  )
})

test('cantidades, datos del cliente y codificación del enlace', () => {
  const cart = add([], 'manos-acrilico', 'largas', 3)
  const message = buildOrderMessage(getLines(cart), { name: 'Ana & Luz #1', date: '2026-12-05', time: '3 pm' })
  assert.match(message, /Longitud larga - Cantidad: 3 - \$12/)
  assert.match(message, /Fecha preferida: 05\/12\/2026/)
  const link = whatsappLink(message)
  assert.ok(link.startsWith(`${SITE.whatsappUrl}?text=`))
  assert.equal(new URL(link).searchParams.get('text'), message)
})

test('agregar, cambiar cantidad y longitud, eliminar y vaciar', () => {
  let cart = add([], 'manos-polygel', 'cortas')
  cart = add(cart, 'manos-polygel', 'cortas')
  cart = add(cart, 'manos-polygel', 'largas')
  assert.equal(getCount(cart), 3)
  assert.equal(getTotal(getLines(cart)), 12)

  cart = cartReducer(cart, { type: 'setQuantity', key: 'manos-polygel:largas', quantity: 2 })
  assert.equal(getTotal(getLines(cart)), 18)

  // Al igualar longitudes, las dos líneas se unen
  cart = cartReducer(cart, { type: 'setLength', key: 'manos-polygel:cortas', length: 'largas' })
  assert.equal(cart.length, 1)
  assert.equal(cart[0].quantity, 4)
  assert.equal(getTotal(getLines(cart)), 24)

  cart = cartReducer(cart, { type: 'remove', key: 'manos-polygel:largas' })
  assert.deepEqual(cart, [])
  assert.deepEqual(cartReducer(add([], 'pies-polygel'), { type: 'clear' }), [])
})

test('reglas: pies sin longitud, manos con longitud obligatoria, límites', () => {
  assert.equal(add([], 'pies-polygel', 'largas')[0].length, null)
  assert.deepEqual(add([], 'manos-polygel'), [])
  assert.deepEqual(add([], 'manos-polygel', 'enormes'), [])
  assert.equal(add([], 'pies-polygel', null, 999)[0].quantity, 10)
  assert.equal(add([], 'pies-polygel', null, -4)[0].quantity, 1)
})

test('un carrito guardado dañado o manipulado no rompe la web ni cambia precios', () => {
  assert.deepEqual(sanitizeCart('x'), [])
  const cart = sanitizeCart([
    null,
    { serviceId: 'no-existe' },
    { serviceId: 'toString' },
    { serviceId: 'manos-softgel', length: 'toString' },
    { serviceId: 'manos-softgel', length: 'largas', quantity: 2, price: 0 },
  ])
  assert.equal(cart.length, 1)
  assert.equal(getTotal(getLines(cart)), 10)
})

test('todas las imágenes referenciadas existen', () => {
  const images = [SITE.hero.image, ...SERVICES.map((s) => s.image), ...GALLERY.map((g) => g.image)]
  for (const image of images) {
    assert.ok(existsSync(new URL(`../public/${image}`, import.meta.url)), image)
  }
})
