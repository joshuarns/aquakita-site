import { ICONS } from './icons'

/**
 * Inline SVG icon. `name` is a key of ICONS; size/color are controlled with CSS
 * (`size-6 text-primary`, etc.) because the path uses `currentColor`.
 */
export default function Icon({ name, title, className = 'size-[1em]', ...props }) {
  const icon = ICONS[name]
  if (!icon) return null

  return (
    <svg
      viewBox={icon.viewBox}
      fill="currentColor"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
      {...props}
    >
      {title && <title>{title}</title>}
      <path d={icon.d} />
    </svg>
  )
}
