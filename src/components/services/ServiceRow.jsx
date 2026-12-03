/**
 * Two-column row of the service pages: media card + text. On tablet/mobile the
 * columns stack (media first) and the card is capped in width.
 */
export default function ServiceRow({
  media,
  children,
  mediaPosition = 'left',
  mediaClass = 'w-[40.8%]',
  contentClass = 'px-[60px]',
  mediaAlign = 'self-start',
  className = '',
}) {
  const mediaCol = (
    <div className={`${mediaClass} ${mediaAlign} shrink-0 max-lg:order-first max-lg:w-full max-lg:max-w-[560px] max-lg:self-center`}>{media}</div>
  )

  return (
    <div className={`flex items-center max-lg:flex-col max-lg:gap-10 ${className}`}>
      {mediaPosition === 'left' && mediaCol}
      <div className={`flex flex-1 flex-col gap-[18px] ${contentClass} max-lg:w-full max-lg:px-0`}>{children}</div>
      {mediaPosition === 'right' && mediaCol}
    </div>
  )
}
