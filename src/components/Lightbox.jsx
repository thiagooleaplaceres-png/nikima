import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useDialog } from '../hooks/useDialog.js'
import { asset } from '../utils/assets.js'

export default function Lightbox({ photos, index, onChange }) {
  const photo = index === null ? null : photos[index]
  const dialog = useDialog(Boolean(photo), () => onChange(null))
  const move = (step) => onChange((index + step + photos.length) % photos.length)

  return (
    <dialog
      {...dialog}
      className="lightbox"
      aria-label="Imagen ampliada"
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') move(1)
        if (event.key === 'ArrowLeft') move(-1)
      }}
    >
      {photo && (
        <figure>
          <button type="button" className="icon-button lightbox__close" onClick={() => onChange(null)} aria-label="Cerrar">
            <X size={24} aria-hidden="true" />
          </button>
          <img src={asset(photo.image)} alt={photo.alt} width={photo.width} height={photo.height} />
          <figcaption>
            <button type="button" className="icon-button" onClick={() => move(-1)} aria-label="Imagen anterior">
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
            <span aria-live="polite">
              <strong>{photo.title}</strong>
              <span>{photo.detail}</span>
            </span>
            <button type="button" className="icon-button" onClick={() => move(1)} aria-label="Imagen siguiente">
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          </figcaption>
        </figure>
      )}
    </dialog>
  )
}
