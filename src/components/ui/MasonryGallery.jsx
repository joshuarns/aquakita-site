import { useMemo, useState } from 'react'
import Lightbox from '@/components/ui/Lightbox'
import useBreakpointValue from '@/hooks/useBreakpointValue'

/**
 * Masonry photo gallery (Elementor "gallery" widget, masonry layout): each photo is
 * placed in the currently shortest column, keeping its real aspect ratio. Clicking a
 * photo opens it in the lightbox.
 *
 * images: [{ src, width, height, alt }]
 */
export default function MasonryGallery({ images, columns = { base: 2, md: 3, lg: 4 }, className = '' }) {
  const count = useBreakpointValue(columns)
  const [open, setOpen] = useState(null)

  const cols = useMemo(() => {
    const result = Array.from({ length: count }, () => ({ height: 0, items: [] }))
    images.forEach((image, index) => {
      const shortest = result.reduce((min, col) => (col.height < min.height ? col : min), result[0])
      shortest.items.push({ ...image, index })
      shortest.height += image.height / image.width
    })
    return result
  }, [images, count])

  return (
    <>
      <div className={`flex gap-[30px] max-md:gap-4 ${className}`}>
        {cols.map((col, c) => (
          <ul key={c} className="flex min-w-0 flex-1 flex-col gap-[30px] max-md:gap-4">
            {col.items.map((image) => (
              <li key={image.src}>
                <GalleryButton image={image} onOpen={() => setOpen(image.index)} />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <Lightbox images={images.map(toLightbox)} index={open} onChange={setOpen} />
    </>
  )
}

/** Two square thumbnails side by side (product galleries of /accesorios/). */
export function PairGallery({ images, className = '' }) {
  const [open, setOpen] = useState(null)

  return (
    <>
      <ul className={`grid grid-cols-2 gap-[30px] max-md:gap-4 ${className}`}>
        {images.map((image, index) => (
          <li key={image.src}>
            <GalleryButton image={image} square onOpen={() => setOpen(index)} />
          </li>
        ))}
      </ul>
      <Lightbox images={images.map(toLightbox)} index={open} onChange={setOpen} />
    </>
  )
}

const toLightbox = (image) => ({ image: image.src, name: image.alt, alt: image.alt })

function GalleryButton({ image, square = false, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Ampliar: ${image.alt}`}
      className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-[30px] bg-mist ${square ? 'aspect-square' : ''}`}
    >
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        className={`block w-full transition-transform duration-[800ms] group-hover:scale-105 ${square ? 'h-full object-cover' : 'h-auto'}`}
      />
      <span aria-hidden="true" className="absolute inset-0 bg-black/0 transition-colors duration-[800ms] group-hover:bg-black/30" />
    </button>
  )
}
