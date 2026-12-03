import ButtonLink from '@/components/ui/ButtonLink'
import WaveShape from '@/components/ui/WaveShape'
import { turnkey } from '@/data/home'
import background from '@/assets/images/backgrounds/turnkey-bg.webp'

export default function Turnkey() {
  return (
    <section
      aria-labelledby="turnkey-title"
      className="relative isolate bg-accent bg-cover bg-center px-[15px] pt-[95px] pb-[140px]"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-accent opacity-[0.51]" />
      <WaveShape position="top" height="h-[80px] max-md:h-[50px]" />

      <div className="container-boxed flex min-h-[437px] items-center">
        <div className="flex w-full flex-col items-center gap-5 px-10 text-center max-md:px-0 max-md:pb-[60px]">
          <h2 id="turnkey-title" className="title-section text-white text-shadow-hero">
            {turnkey.title}
          </h2>
          <p className="lead mb-[15px] text-white">{turnkey.description}</p>
          <ButtonLink to={turnkey.cta.to} variant="secondary" className="ml-[10px] max-md:mt-[15px] max-md:ml-0 max-md:w-full">
            {turnkey.cta.label}
          </ButtonLink>
        </div>
      </div>

      <WaveShape position="bottom" height="h-[70px] max-md:h-[50px]" />
    </section>
  )
}
