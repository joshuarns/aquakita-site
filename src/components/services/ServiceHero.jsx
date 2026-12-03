import ButtonLink from '@/components/ui/ButtonLink'
import WaveShape from '@/components/ui/WaveShape'

const DEFAULT_ACTIONS = [{ label: 'CONTÁCTANOS', to: '#contacto', variant: 'accent' }]

/**
 * Full-bleed hero of the inner pages: photo + dark overlay + H1, an optional lead
 * paragraph and one or more CTA buttons.
 */
export default function ServiceHero({ title, text, image, actions = DEFAULT_ACTIONS }) {
  return (
    <section
      aria-labelledby="page-title"
      className="relative isolate -mb-[4%] animate-fade-in bg-cover bg-center max-md:pt-[29%]"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink opacity-[0.47]" />

      <div className="mx-auto flex min-h-[797px] max-w-[1150px] items-center max-lg:min-h-[700px] max-md:min-h-[460px]">
        <div className="flex w-full flex-col items-center gap-5 px-10 pt-[200px] pb-[30px] text-center max-lg:pt-[180px] max-md:px-5 max-md:pt-10">
          <h1 id="page-title" className="text-hero-xl font-extrabold text-white text-shadow-hero">
            {title}
          </h1>
          {text && <p className="lead text-white">{text}</p>}
          <div className="flex flex-wrap justify-center gap-5 max-md:w-full max-md:flex-col max-md:gap-4">
            {actions.map((action) => (
              <ButtonLink key={action.label} to={action.to} variant={action.variant ?? 'accent'} className="max-md:w-full">
                {action.label}
              </ButtonLink>
            ))}
          </div>
        </div>
      </div>

      <WaveShape position="bottom" height="h-[100px] max-md:h-[50px]" flip />
    </section>
  )
}
