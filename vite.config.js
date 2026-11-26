import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' hace que la web funcione en cualquier subruta de GitHub Pages
// (https://usuario.github.io/nombre-del-repositorio/) sin editar nada.
const siteUrl = process.env.SITE_URL?.replace(/\/$/, '')

// En el despliegue, GitHub Actions pasa SITE_URL para que la vista previa
// al compartir el enlace (WhatsApp, redes) tenga una imagen con URL completa.
const socialPreview = {
  name: 'social-preview',
  transformIndexHtml() {
    if (!siteUrl) return []
    return [
      { tag: 'meta', attrs: { property: 'og:url', content: `${siteUrl}/` }, injectTo: 'head' },
      { tag: 'meta', attrs: { property: 'og:image', content: `${siteUrl}/og.jpg` }, injectTo: 'head' },
    ]
  },
}

export default defineConfig({
  base: './',
  plugins: [react(), socialPreview],
})
