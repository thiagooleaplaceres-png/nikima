// Galería. Para usar fotos propias: copia la foto en public/images/galeria/
// y cambia "image", "title", "detail" y "alt". Puedes añadir o quitar elementos.
export const FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'acrilico', label: 'Acrílico' },
  { id: 'rubber', label: 'Rubber Base' },
  { id: 'polygel', label: 'Polygel' },
  { id: 'softgel', label: 'Softgel' },
  { id: 'minimalista', label: 'Minimalistas' },
  { id: 'elaborado', label: 'Elaborados' },
  { id: 'francesa', label: 'Francesa' },
]

// width y height son las medidas de la imagen (evitan saltos al cargar).
const item = (file, title, detail, tags, alt, tall = false) => ({
  image: `images/galeria/${file}.webp`,
  title,
  detail,
  tags,
  alt,
  width: 720,
  height: tall ? 900 : 720,
})

export const GALLERY = [
  item('dragon-tribal', 'Dragón tribal', 'Acrílico, coffin larga', ['acrilico', 'elaborado'],
    'Uñas coffin en ciruela y lila con un dragón tribal y líneas plateadas', true),
  item('francesa-clasica', 'Francesa clásica', 'Cuadradas medianas', ['francesa'],
    'Uñas cuadradas con francesa blanca sobre base nude'),
  item('rubber-base-natural', 'Natural y brillante', 'Rubber Base, redondas cortas', ['rubber', 'minimalista'],
    'Uñas cortas redondas en tono natural'),
  item('polygel-aura', 'Efecto aura', 'Polygel, almendra larga', ['polygel'],
    'Uñas almendradas rosadas con un halo violeta en el centro', true),
  item('minimal-lineas', 'Líneas finas', 'Squoval, diseño minimalista', ['minimalista'],
    'Uñas nude con líneas finas, un punto y francesa dorada'),
  item('elaborado-flores', 'Flores y perlas', 'Almendra larga, diseño elaborado', ['elaborado'],
    'Uñas lila y ciruela con flores y perlas aplicadas', true),
  item('softgel-perla', 'Acabado perla', 'Softgel, ovaladas', ['softgel', 'minimalista'],
    'Uñas ovaladas con acabado perlado lila'),
  item('acrilico-cristales', 'Cristales y ojo de gato', 'Acrílico, coffin larga', ['acrilico', 'elaborado'],
    'Uñas coffin violeta con efecto ojo de gato y cristales', true),
  item('francesa-lavanda', 'Francesa lavanda', 'Softgel, almendra', ['francesa', 'softgel'],
    'Uñas almendradas con puntas lavanda y línea blanca'),
  item('stiletto-oro', 'Mármol y oro', 'Polygel, stiletto extra larga', ['polygel', 'elaborado'],
    'Uñas stiletto oscuras con lámina dorada y mármol', true),
  item('cortas-pastel', 'Pasteles', 'Rubber Base, redondas cortas', ['rubber', 'minimalista'],
    'Uñas cortas en distintos tonos pastel'),
  item('pedicura-francesa', 'Pedicura francesa', 'Pies, puntas lavanda', ['francesa'],
    'Muestra de pedicura con puntas lavanda'),
]
