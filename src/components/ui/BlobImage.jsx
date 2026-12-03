import blob from '@/assets/images/masks/blob.svg'

/** Photo clipped with the organic "blob" mask used across the attraction pages. */
export default function BlobImage({ src, alt, width, height, className = '', priority = false }) {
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
        maskImage: `url("${blob}")`,
        WebkitMaskImage: `url("${blob}")`,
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
