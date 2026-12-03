import { useEffect, useRef } from 'react'
import Icon from '@/components/icons/Icon'

/**
 * Accessible image lightbox built on the native <dialog> element.
 * `index` = currently opened image (or null), `onChange(index | null)`.
 */
export default function Lightbox({ images, index, onChange }) {
  const dialogRef = useRef(null)
  const isOpen = index !== null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onChange((index + 1) % images.length)
      if (e.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, index, images.length, onChange])

  const image = isOpen ? images[index] : null

  return (
    <dialog
      ref={dialogRef}
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/85"
    >
      {image && (
        <figure className="relative flex max-h-[90svh] max-w-[92vw] flex-col items-center">
          <img src={image.image} alt={image.alt ?? image.name} className="max-h-[85svh] w-auto rounded-[12px] object-contain" />
          <figcaption className="mt-3 font-heading text-16 font-semibold text-white">{image.name}</figcaption>
        </figure>
      )}
      <button type="button" onClick={() => onChange(null)} aria-label="Cerrar" className="fixed top-5 right-5 grid size-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30">
        <Icon name="Xmark" className="size-5" />
      </button>
      {images.length > 1 && (
        <>
          <button type="button" onClick={() => onChange((index - 1 + images.length) % images.length)} aria-label="Anterior" className="fixed top-1/2 left-5 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30">
            <Icon name="CaretDown" className="h-5 w-3 rotate-90" />
          </button>
          <button type="button" onClick={() => onChange((index + 1) % images.length)} aria-label="Siguiente" className="fixed top-1/2 right-5 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30">
            <Icon name="CaretDown" className="h-5 w-3 -rotate-90" />
          </button>
        </>
      )}
    </dialog>
  )
}
