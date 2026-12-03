import ButtonLink from '@/components/ui/ButtonLink'
import WaveShape from '@/components/ui/WaveShape'
import heroBg from '@/assets/images/hero/hero-bg.webp'

/**
 * Shown for any route that is not migrated yet (or does not exist). Keeps the site
 * chrome so the navigation keeps working while the rest of the pages are built.
 */
export default function NotFoundPage() {
  return (
    <>
      <title>Página en construcción | Aquakita</title>
      <meta name="robots" content="noindex" />

      <section className="relative isolate flex min-h-[720px] items-center justify-center bg-cover bg-center px-[15px] pt-[200px] pb-[160px] text-center" style={{ backgroundImage: `url(${heroBg})` }}>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-accent/70" />
        <div className="max-w-[760px]">
          <h1 className="mb-5 text-display font-extrabold text-white text-shadow-hero">
            Estamos preparando esta sección
          </h1>
          <p className="lead mb-10 text-white">Muy pronto podrás consultar aquí toda la información. Mientras tanto, contáctanos y con gusto te asesoramos.</p>
          <div className="flex flex-wrap justify-center gap-5">
            <ButtonLink to="/">VOLVER AL INICIO</ButtonLink>
            <ButtonLink to="/#contacto" variant="secondary">
              CONTÁCTANOS
            </ButtonLink>
          </div>
        </div>
        <WaveShape position="bottom" height="h-[100px]" flip />
      </section>
    </>
  )
}
