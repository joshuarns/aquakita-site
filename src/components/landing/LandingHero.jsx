import { useEffect, useState } from 'react'
import IconDivider from '@/components/ui/IconDivider'
import WaveShape from '@/components/ui/WaveShape'
import LandingButton from '@/components/landing/LandingButton'
import LandingForm from '@/components/landing/LandingForm'

/**
 * Landing hero: photo (or a 2-photo fade slideshow) with a blue overlay, logo + H1 +
 * lead + buttons on the left and the lead form on the right.
 *
 * - form.card:  form inside the blue rounded card (default) or straight on the photo
 * - align:      'center' (default) or 'start' for the left column
 */
export default function LandingHero({ id, images, logo, title, html, buttons = [], form = {}, align = 'center' }) {
  const start = align === 'start'
  const card = form.card !== false

  return (
    <section id={id} aria-labelledby="page-title" className="relative isolate overflow-hidden bg-accent px-4 max-md:px-[10px]">
      <Slideshow images={images} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-accent opacity-[0.47]" />

      <div className={`container-boxed flex items-center gap-[60px] max-lg:flex-col max-lg:gap-10 ${card ? 'min-h-[921px] py-[30px] max-lg:pt-10 max-lg:pb-[120px]' : 'min-h-[791px] pt-[100px] pb-[160px] max-lg:pt-16'}`}>
        <div className={`flex w-1/2 flex-col gap-5 max-lg:w-full ${start ? 'items-start text-left max-lg:items-center max-lg:text-center' : 'items-center text-center'}`}>
          {logo && (
            <img
              src={logo.src}
              alt="Aquakita"
              width={logo.width}
              height={logo.height}
              fetchPriority="high"
              className={`h-auto w-auto ${start ? 'max-h-[150px]' : 'max-h-[236px]'} max-md:max-h-[150px]`}
            />
          )}
          <h1 id="page-title" className="font-heading text-display font-extrabold text-white text-shadow-hero">
            {title}
          </h1>
          {html && (
            <div
              className="font-heading text-24 leading-[1.2] font-extrabold text-white max-md:text-16 [&_p]:m-0"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          )}
          {buttons.length > 0 && (
            <div className="flex flex-wrap justify-center gap-5 max-md:w-full max-md:flex-col max-md:gap-3">
              {buttons.map((button, i) => (
                <LandingButton key={button.label} {...button} variant={button.variant ?? (i > 0 ? 'secondary' : start ? 'primary' : 'accent')} />
              ))}
            </div>
          )}
        </div>

        <div className="w-1/2 max-lg:w-full max-lg:max-w-[640px]">
          <div className={card ? 'flex flex-col gap-4 rounded-[30px] bg-primary p-[30px] max-md:p-5' : 'flex flex-col gap-5'}>
            {card && <IconDivider icon="Explore" />}
            {form.title && <h2 className="text-center font-heading text-24 leading-[1.1] font-bold text-white">{form.title}</h2>}
            {form.html && (
              <div
                className="text-center font-heading text-24 leading-[1.6] font-bold text-white max-md:text-16 [&_p]:m-0"
                dangerouslySetInnerHTML={{ __html: form.html }}
              />
            )}
            <LandingForm form={form} />
          </div>
        </div>
      </div>

      <WaveShape position="bottom" height="h-[100px] max-md:h-[50px]" flip />
    </section>
  )
}

/** Background photo; with several photos, cross-fades every 5 s like Elementor's slideshow. */
function Slideshow({ images }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (images.length < 2) return
    const timer = setInterval(() => setActive((i) => (i + 1) % images.length), 5000)
    return () => clearInterval(timer)
  }, [images.length])

  return images.map((image, i) => (
    <img
      key={image.src}
      src={image.src}
      alt=""
      width={image.width}
      height={image.height}
      fetchPriority={i === 0 ? 'high' : 'auto'}
      loading={i === 0 ? 'eager' : 'lazy'}
      decoding="async"
      aria-hidden="true"
      className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-500 ${i === active ? 'opacity-100' : 'opacity-0'}`}
    />
  ))
}
