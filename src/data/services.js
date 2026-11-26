// ÚNICA fuente de precios: las tarjetas, el carrito y el mensaje de WhatsApp leen de aquí.
// Si cambias un precio, actualiza también tests/cart.test.js.
// No cambies los "id" (se usan para guardar el carrito del cliente).

export const CATEGORIES = [
  { id: 'manos', label: 'Manos' },
  { id: 'pies', label: 'Pies' },
]

export const LENGTHS = [
  { id: 'cortas', label: 'Cortas', singular: 'corta' },
  { id: 'medianas', label: 'Medianas', singular: 'mediana' },
  { id: 'largas', label: 'Largas', singular: 'larga' },
]

// Manos: "prices" con un precio por longitud. Pies: "price" único.
export const SERVICES = [
  {
    id: 'manos-gel-sencillo',
    category: 'manos',
    name: 'Gel sencillo',
    prices: { cortas: 2, medianas: 3, largas: 4 },
    image: 'images/servicios/manos-gel-sencillo.webp',
    alt: 'Uñas squoval en gel color lavanda con una uña de acento violeta',
  },
  {
    id: 'manos-rubber-base',
    category: 'manos',
    name: 'Rubber Base',
    prices: { cortas: 3, medianas: 4, largas: 5 },
    image: 'images/servicios/manos-rubber-base.webp',
    alt: 'Uñas ovaladas en tono natural con degradado lechoso',
  },
  {
    id: 'manos-gel-construccion',
    category: 'manos',
    name: 'Gel de construcción',
    prices: { cortas: 3, medianas: 4, largas: 6 },
    image: 'images/servicios/manos-gel-construccion.webp',
    alt: 'Uñas coffin en ciruela y malva con detalle de lámina dorada',
  },
  {
    id: 'manos-polygel',
    category: 'manos',
    name: 'Polygel',
    prices: { cortas: 3, medianas: 4, largas: 6 },
    image: 'images/servicios/manos-polygel.webp',
    alt: 'Uñas almendradas con degradado lavanda y una uña con brillos',
  },
  {
    id: 'manos-softgel',
    category: 'manos',
    name: 'Softgel (Press On)',
    prices: { cortas: 3, medianas: 4, largas: 5 },
    image: 'images/servicios/manos-softgel.webp',
    alt: 'Uñas almendradas con manicura francesa blanca',
  },
  {
    id: 'manos-acrilico',
    category: 'manos',
    name: 'Acrílico',
    prices: { cortas: 3, medianas: 4, largas: 4 },
    image: 'images/servicios/manos-acrilico.webp',
    alt: 'Uñas stiletto con acabado cromado, brillos y efecto mármol',
  },
  {
    id: 'pies-gel-sencillo',
    category: 'pies',
    name: 'Gel sencillo',
    price: 2,
    image: 'images/servicios/pies-gel-sencillo.webp',
    alt: 'Muestra de pedicura en gel color violeta',
  },
  {
    id: 'pies-rubber-base',
    category: 'pies',
    name: 'Rubber Base',
    price: 2,
    image: 'images/servicios/pies-rubber-base.webp',
    alt: 'Muestra de pedicura en tono rosado natural',
  },
  {
    id: 'pies-gel-construccion',
    category: 'pies',
    name: 'Gel de construcción',
    price: 3,
    image: 'images/servicios/pies-gel-construccion.webp',
    alt: 'Muestra de pedicura francesa clásica',
  },
  {
    id: 'pies-polygel',
    category: 'pies',
    name: 'Polygel',
    price: 3,
    image: 'images/servicios/pies-polygel.webp',
    alt: 'Muestra de pedicura lila con líneas decorativas',
  },
  {
    id: 'pies-softgel',
    category: 'pies',
    name: 'Softgel (Press On)',
    price: 3,
    image: 'images/servicios/pies-softgel.webp',
    alt: 'Muestra de pedicura nude con flores lavanda',
  },
  {
    id: 'pies-acrilico',
    category: 'pies',
    name: 'Acrílico',
    price: 2,
    image: 'images/servicios/pies-acrilico.webp',
    alt: 'Muestra de pedicura blanca con una uña de brillos',
  },
]
