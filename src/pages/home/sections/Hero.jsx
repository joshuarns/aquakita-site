import ButtonLink from '@/components/ui/ButtonLink'
import IconDivider from '@/components/ui/IconDivider'
import WaveShape from '@/components/ui/WaveShape'
import YouTubeBackground from '@/components/ui/YouTubeBackground'
import { hero } from '@/data/home'
import heroPoster from '@/assets/images/hero/hero-bg.webp'

export default function Hero() {
  return (
    // Above the fold: animate on mount (no IntersectionObserver) so LCP is not delayed.
    <section
      aria-labelledby="hero-title"
      className="relative isolate -mb-[7%] animate-fade-in bg-cover bg-center px-0 pb-[10%]"
      style={{ backgroundImage: `url(${heroPoster})` }}
    >
      <YouTubeBackground videoId={hero.video.youtubeId} start={hero.video.start} end={hero.video.end} className="-z-20" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-accent opacity-[0.47]" />

      <div className="mx-auto flex min-h-[797px] max-w-[900px] items-end max-lg:min-h-[860px] max-md:min-h-[800px]">
        <div className="flex w-full flex-col items-center gap-5 px-10 pb-[60px] text-center max-lg:pb-[80px] max-md:px-[10px] max-md:pb-[120px]">
          <IconDivider icon="Award" />
          <p className="font-heading text-eyebrow font-extrabold text-white">{hero.eyebrow}</p>
          <h1
            id="hero-title"
            className="text-display font-extrabold text-white text-shadow-hero"
          >
            {hero.title}
          </h1>
          <p className="lead mx-[30px] mb-[30px] text-white max-lg:mx-0 max-md:mb-[10px]">
            {hero.description}
          </p>
          <div className="flex flex-wrap justify-center gap-5 max-md:w-full max-md:flex-col max-md:gap-[15px]">
            {hero.actions.map((action) => (
              <ButtonLink key={action.label} to={action.to} variant={action.variant} className="max-md:w-full">
                {action.label}
              </ButtonLink>
            ))}
          </div>
        </div>
      </div>

      <WaveShape position="bottom" height="h-[100px]" flip />
    </section>
  )
}
