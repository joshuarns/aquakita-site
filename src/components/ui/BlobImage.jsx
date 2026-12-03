import blob from '@/assets/images/masks/blob.svg'

/**
 * Photo clipped with the organic "blob" mask used across the attraction pages.
 * `mask` swaps in another shape (the landing pages use ElementsKit's shape-1 / shape-8).
 */
export default function BlobImage({ src, alt, width, height, className = '', priority = false, mask = blob }) {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={`block h-auto w-full object-cover ${className}`}
      style={{
        maskImage: `url("${mask}")`,
        WebkitMaskImage: `url("${mask}")`,
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }}
    />
  )
}
