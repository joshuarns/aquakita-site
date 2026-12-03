import ButtonLink from '@/components/ui/ButtonLink'
import IconDivider from '@/components/ui/IconDivider'
import WaveShape from '@/components/ui/WaveShape'
import YouTubeBackground from '@/components/ui/YouTubeBackground'
import defaultBackground from '@/assets/images/backgrounds/cta-toboganes.jpg'

const DEFAULT_TITLE =
  'Somos una Compañia Reconocida Internacionalmente por el Diseño, Planeación y Construcción de Parques Acuáticos de Clase Mundial'
const DEFAULT_DESCRIPTION = 'Nuestro equipo de expertos en diseño y construcción de parques acuáticos está listo para asesorarte'

/** Closing call-to-action of the inner pages ("Solicita Una Cotización"). */
export default function ServiceCta({ title = DEFAULT_TITLE, description = DEFAULT_DESCRIPTION, image = defaultBackground, video }) {
  return (
    <section
      aria-labelledby="service-cta-title"
      className="relative isolate bg-accent bg-cover bg-center px-[15px] pt-[95px] pb-[140px] max-md:pb-[60px]"
      style={{ backgroundImage: `url(${image})` }}
    >
      {video && <YouTubeBackground videoId={video.id} start={video.start} end={video.end} className="-z-20" />}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-accent opacity-[0.51]" />
      <WaveShape position="top" height="h-[80px] max-md:h-[50px]" />

      <div className="container-boxed flex min-h-[437px] items-center max-md:min-h-[360px]">
        <div className="flex w-full flex-col items-center gap-5 px-10 text-center max-md:px-0">
          <h2 id="service-cta-title" className="title-section text-white text-shadow-hero">
            {title}
          </h2>
          <p className="mb-[15px] font-heading text-subtitle font-bold text-white lg:leading-[1.2]">
            {description}
          </p>
          <IconDivider icon="Explore" />
          <ButtonLink to="#contacto">Solicita Una Cotización</ButtonLink>
        </div>
      </div>

      <WaveShape position="bottom" height="h-[70px] max-md:h-[50px]" />
    </section>
  )
}
