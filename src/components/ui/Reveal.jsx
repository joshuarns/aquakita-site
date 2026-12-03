import useInView from '@/hooks/useInView'

const ANIMATIONS = {
  fadeIn: 'animate-fade-in',
  fadeInUp: 'animate-fade-in-up',
}

/**
 * Entrance animation wrapper (Elementor "Motion effects → Entrance animation").
 * The content stays invisible until it scrolls into view, then animates once.
 */
export default function Reveal({ as: Tag = 'div', animation = 'fadeInUp', className = '', children, ...props }) {
  const [ref, inView] = useInView()

  return (
    <Tag ref={ref} className={`${inView ? ANIMATIONS[animation] : 'opacity-0'} ${className}`} {...props}>
      {children}
    </Tag>
  )
}
