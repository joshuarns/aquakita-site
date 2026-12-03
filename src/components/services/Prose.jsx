/**
 * Long-form text of the service pages (paragraphs, bold, lists). Sizes follow the
 * original: Montserrat 19/400 (`size="lg"`) or 18/500 (`size="md"`), line-height 1.7.
 */
export default function Prose({ size = 'lg', className = '', children }) {
  const sizeClass = size === 'lg' ? 'text-body font-normal' : 'text-body font-medium'
  return (
    <div
      className={`font-heading ${sizeClass} [&_b]:font-bold [&_li]:mb-0 [&_p]:mb-[15px] [&_strong]:font-bold [&_ul]:mb-[15px] [&_ul]:list-disc [&_ul]:pl-[50px] max-md:[&_ul]:pl-6 ${className}`}
    >
      {children}
    </div>
  )
}
