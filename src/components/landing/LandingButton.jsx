import { FORM_ANCHOR, useLanding } from '@/components/landing/LandingContext'

const VARIANTS = {
  accent: 'bg-accent text-white hover:bg-secondary hover:text-accent',
  primary: 'bg-primary text-white hover:bg-accent',
  secondary: 'bg-secondary text-accent hover:bg-accent hover:text-white',
}

/**
 * Pill button of the landing pages (Montserrat 16/600, uppercase as on the original).
 * Every button scrolls to the page's lead form unless it has its own `href`;
 * with `product`, it also pre-fills the form ("Cotizar este tobogán").
 */
export default function LandingButton({ label, href, product, variant = 'accent', className = '' }) {
  const { quote } = useLanding()
  const target = href && href !== '#' ? href : `#${FORM_ANCHOR}`

  return (
    <a
      href={target}
      onClick={product ? () => quote(product) : undefined}
      className={`inline-flex items-center justify-center rounded-[30px] px-6 py-[15px] font-heading text-16 leading-[1.2] font-semibold transition-colors duration-300 ${VARIANTS[variant]} ${className}`}
    >
      {label}
    </a>
  )
}
