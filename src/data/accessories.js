import { galleryDimensions } from './accessoriesDimensions'

// Every image of /accesorios/ lives in src/assets/images/accessories/<group>/NN.webp.
const files = import.meta.glob('/src/assets/images/accessories/*/*.webp', { eager: true, import: 'default' })

/**
 * Returns the images of one gallery group as [{ src, width, height, alt }].
 * `alt` is "<label> – imagen N" so every photo has a descriptive, unique alt text.
 */
export function gallery(group, label) {
  return galleryDimensions[group].map(([width, height], i) => ({
    src: files[`/src/assets/images/accessories/${group}/${String(i + 1).padStart(2, '0')}.webp`],
    width,
    height,
    alt: `${label} – imagen ${i + 1}`,
  }))
}
