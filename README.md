# NIKKIMA

Web de manicura y pedicura con catálogo de precios, galería, carrito y pedido de cita por WhatsApp.
Hecha con React, Vite, JavaScript y CSS. No necesita servidor ni base de datos.

## Ejecutar en tu computadora

Necesitas [Node.js](https://nodejs.org) 22 (o 20.19 en adelante).

```bash
cd nikkima          # carpeta del proyecto
npm install         # solo la primera vez
npm run dev         # abre la dirección que aparece (normalmente http://localhost:5173)
```

| Comando           | Para qué sirve                                         |
| ----------------- | ------------------------------------------------------ |
| `npm run dev`     | Trabajar en la web y ver los cambios al momento        |
| `npm test`        | Comprobar precios, carrito, mensaje y que existan las imágenes |
| `npm run build`   | Generar la versión final en `dist/`                    |
| `npm run preview` | Revisar localmente esa versión final                   |

No abras `index.html` con doble clic: usa `npm run dev` o `npm run preview`.

## Publicar gratis en GitHub Pages

Con una cuenta gratuita de GitHub, el repositorio debe ser **público**.

### Opción A: con GitHub Desktop (recomendada, sin comandos)

1. Crea tu cuenta en <https://github.com>.
2. Descomprime `nikkima.zip`.
3. Instala [GitHub Desktop](https://desktop.github.com) e inicia sesión.
4. Menú **File → Add local repository…**, pulsa **Choose…** y selecciona la carpeta `nikkima`
   (la que contiene `package.json`).
5. Aparecerá un aviso de que no es un repositorio. Pulsa el enlace **create a repository**.
   Nombre: `nikkima`. Deja sin marcar «Initialize this repository with a README» y pulsa
   **Create repository**.
6. Pulsa **Publish repository**, **desmarca** «Keep this code private» y confirma con
   **Publish repository**.
7. En github.com abre tu repositorio y entra en **Settings → Pages**. En **Build and deployment**,
   en **Source**, elige **GitHub Actions**.
8. Entra en la pestaña **Actions**, elige **Publicar en GitHub Pages** (columna izquierda), pulsa
   **Run workflow** y de nuevo el botón verde **Run workflow**.
   (La primera ejecución automática puede salir en rojo porque Pages aún no estaba activado: es normal.)
9. Espera a que aparezca la marca verde. Tu enlace está en **Settings → Pages** y tiene esta forma:

   `https://TU-USUARIO.github.io/nikkima/`

### Opción B: con la terminal

Crea en GitHub un repositorio **público y vacío** llamado `nikkima` (botón **New**, sin README) y,
dentro de la carpeta del proyecto:

```bash
git init -b main
git add .
git commit -m "Web de NIKKIMA"
git remote add origin https://github.com/TU-USUARIO/nikkima.git
git push -u origin main
```

Después sigue los pasos 7 a 9 de la opción A.

### Notas sobre la publicación

- Cada cambio que subas a la rama `main` se publica solo.
- Sube la carpeta oculta `.github`: sin ella no hay publicación automática. Si subes archivos desde el
  navegador y no se ve, créala con **Add file → Create new file**, escribe como nombre
  `.github/workflows/deploy.yml` y pega el contenido del archivo.
- No subas `node_modules` ni `dist`.
- La web funciona con cualquier nombre de repositorio y también con dominio propio, sin cambiar
  `vite.config.js` (usa rutas relativas).

## Cambiar precios, imágenes y textos

Puedes editar desde github.com: abre el archivo, pulsa el lápiz (**Edit this file**), cambia y pulsa
**Commit changes**. En uno o varios minutos la web se actualiza.

| Qué quieres cambiar                              | Archivo                    |
| ------------------------------------------------ | -------------------------- |
| Precios y nombres de servicios                   | `src/data/services.js`     |
| Frase principal, aviso de manicura rusa, teléfono | `src/data/site.js`         |
| Fotos y textos de la galería                     | `src/data/gallery.js`      |
| Mensaje que llega por WhatsApp                   | `src/utils/whatsapp.js`    |
| Pasos de «Pide tu cita»                          | `src/components/Contact.jsx` |
| Colores y tipografías                            | `src/styles/base.css`      |
| Posición y transparencia del dragón              | `src/styles/layout.css`    |

### Precios

Cambia el número en `src/data/services.js` **y el mismo número en `tests/cart.test.js`**
(lista `PRICE_LIST`). Esa comprobación evita publicar un precio equivocado por accidente:
si no coinciden, la publicación se detiene y la web anterior sigue en línea.
El test del mensaje de ejemplo ($11) también usa precios de manos y pies; si cambias esos, actualízalo.

### Fotos

La forma más fácil es **sustituir un archivo por otro con el mismo nombre**:

| Imagen             | Carpeta                    | Medida recomendada            |
| ------------------ | -------------------------- | ----------------------------- |
| Tarjetas           | `public/images/servicios/` | 720 × 540 px (horizontal 4:3) |
| Galería            | `public/images/galeria/`   | 720 × 720 o 720 × 900 px      |
| Portada            | `public/images/portada.webp` | PNG/WebP sin fondo          |
| Vista al compartir | `public/og.jpg`            | 1200 × 630 px                 |

- Usa formato `.webp` (por ejemplo, con <https://squoosh.app>). Si usas `.jpg`, cambia también la ruta
  en el archivo de datos.
- Actualiza el texto `alt` (describe la foto para quien no puede verla).
- En la galería, si la proporción cambia, ajusta `true` (foto vertical) al final de cada elemento.
- La portada tiene sus medidas en `src/components/Hero.jsx` (`width` y `height`).
- Cuando todas las imágenes sean fotos reales, pon `illustrativeImages: false` en `src/data/site.js`.

Las imágenes incluidas son **renders 3D ilustrativos** creados para este proyecto; no son trabajos reales
del negocio. El dragón tribal (`src/assets/dragon.svg`) también es un dibujo original del proyecto.

### Teléfono de WhatsApp

Cambia `phoneDisplay` y `whatsappUrl` en `src/data/site.js` y el enlace de respaldo en `index.html`.

## Cómo funciona el pedido

- El carrito se guarda en el navegador del cliente (`localStorage`). Los precios no se guardan:
  siempre se calculan con el catálogo actual.
- Máximo 10 unidades por servicio y longitud.
- **Enviar pedido por WhatsApp** abre el chat con el mensaje escrito; el cliente debe pulsar enviar.
- Es una solicitud de cita: se confirma conversando por WhatsApp.
- El costo adicional de diseños elaborados no se suma al total.
