import { useEffect, useRef } from 'react'

// Controla un <dialog> nativo: atrapa el foco, cierra con Escape y al tocar fuera.
export function useDialog(isOpen, onClose) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  return {
    ref,
    onClose,
    onClick: (event) => {
      if (event.target === event.currentTarget) onClose()
    },
  }
}
