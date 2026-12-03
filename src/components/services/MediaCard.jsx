import { useEffect, useState } from 'react'
import Icon from '@/components/icons/Icon'

/**
 * Rounded photo (or cross-fading slideshow) with an optional blue label that
 * overlaps its bottom edge — the "card" of each service block.
 *
 * - images: [{ src, alt, width, height }] — more than one = slideshow (5s, fade)
 * - label:  { title, icon } (rendered as the section heading)
 * - frame:  'natural' (image ratio) | 'square' | 'fill' (stretch to the row) | a Tailwind class
 */
export default function MediaCard({ images, label, headingId, frame = 'natural', headingLevel: Heading = 'h2', className = '' }) {
  const [active, setActive] = useState(0)
  const isSlideshow = images.length > 1

  useEffect(() => {
    if (!isSlideshow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setActive((i) => (i + 1) % images.length), 5000)
    return () => clearInterval(timer)
  }, [isSlideshow, images.length])

  const frameClass =
    frame === 'square' ? 'aspect-square' : frame === 'fill' ? 'h-full min-h-[395px]' : frame === 'natural' ? '' : frame

  return (
    <div className={`relative ${frame === 'fill' ? 'h-full' : ''} ${className}`}>
      <div className={`relative overflow-hidden rounded-[30px] ${frameClass}`}>
        {images.map((img, i) => (
          <img
            key={img.src}
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            loading="lazy"
            decoding="async"
            className={
              isSlideshow || frame !== 'natural'
                ? `absolute inset-0 size-full object-cover transition-opacity duration-500 ${i === active ? 'opacity-100' : 'opacity-0'}`
                : 'block w-full'
            }
            aria-hidden={isSlideshow && i !== active ? true : undefined}
          />
        ))}
      </div>

      {label && (
        <div className="absolute bottom-0 left-0 flex w-[calc(99.69%-25px)] items-center justify-between rounded-[0_30px_0_30px] bg-primary p-[30px] max-md:w-[calc(100%-25px)] max-md:p-5">
          <Heading id={headingId} className="text-card font-bold text-white">
            {label.title}
          </Heading>
          {label.icon && <Icon name={label.icon} className="size-10 shrink-0 text-white/64 max-md:size-8" />}
        </div>
      )}
    </div>
  )
}
