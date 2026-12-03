import Icon from '@/components/icons/Icon'

/**
 * Dotted 150px divider with a centred 30px icon (Elementor "divider" widget).
 * `icon` is a key of the icon registry or a ready-made element (e.g. <SlideIcon />).
 */
export default function IconDivider({ icon, align = 'center', className = 'text-white' }) {
  return (
    <div className={`${align === 'center' ? 'mx-auto' : ''} flex w-[150px] items-center ${className}`} aria-hidden="true">
      <span className="flex-1 border-t-2 border-dotted border-current" />
      {typeof icon === 'string' ? (
        <Icon name={icon} className="mx-[10px] size-[30px] shrink-0" />
      ) : (
        <span className="mx-[10px] size-[30px] shrink-0 [&>svg]:size-full">{icon}</span>
      )}
      <span className="flex-1 border-t-2 border-dotted border-current" />
    </div>
  )
}
