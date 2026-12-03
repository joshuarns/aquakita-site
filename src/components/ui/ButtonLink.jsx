import { Link } from 'react-router'

const VARIANTS = {
  accent: 'btn-accent',
  primary: 'btn-primary',
  secondary: 'btn-secondary',
}

/**
 * Pill call-to-action. Internal routes render a router <Link>; absolute URLs, `tel:`
 * and `mailto:` render a plain anchor.
 */
export default function ButtonLink({ to, variant = 'accent', size = 'lg', className = '', children, ...props }) {
  const classes = `btn ${size === 'lg' ? 'btn-lg' : ''} ${VARIANTS[variant]} ${className}`
  // Absolute URLs, tel:/mailto: and in-page anchors (#contacto) are plain links.
  // Static files (e.g. the catalog PDFs) also skip the router.
  const isExternal = /^(https?:|tel:|mailto:|#)/.test(to) || /\.\w{2,4}$/.test(to)

  return isExternal ? (
    <a href={to} className={classes} {...props}>
      {children}
    </a>
  ) : (
    <Link to={to} className={classes} {...props}>
      {children}
    </Link>
  )
}
