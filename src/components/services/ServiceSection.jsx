import WaveShape from '@/components/ui/WaveShape'
import leafLeft from '@/assets/images/backgrounds/attractions-left.png'
import leafRight from '@/assets/images/backgrounds/attractions-right.png'

/**
 * Wrapper for the alternating blocks of the service pages.
 * - tone="light": white background, 110px vertical margins.
 * - tone="dark":  brand blue, waves top/bottom and the decorative leaves.
 */
export default function ServiceSection({ tone = 'light', className = '', children, ...props }) {
  if (tone === 'dark') {
    return (
      <section className={`relative mt-[100px] bg-accent px-[15px] pt-[50px] pb-[120px] text-white max-md:pb-[90px] ${className}`} {...props}>
        <WaveShape position="top" height="h-[80px] max-md:h-[50px]" />
        <div className="container-boxed relative pt-20 max-md:pt-14">
          <Leaves />
          <div className="relative">{children}</div>
        </div>
        <WaveShape position="bottom" height="h-[80px] max-md:h-[50px]" />
      </section>
    )
  }

  return (
    <section className={`my-[110px] px-[15px] max-md:my-[70px] ${className}`} {...props}>
      <div className="container-boxed relative">{children}</div>
    </section>
  )
}

function Leaves() {
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 bg-no-repeat" style={{ backgroundImage: `url(${leafRight})`, backgroundPosition: 'top right' }} />
      <div aria-hidden="true" className="absolute inset-0 bg-no-repeat opacity-80" style={{ backgroundImage: `url(${leafLeft})`, backgroundPosition: 'top left' }} />
    </>
  )
}
