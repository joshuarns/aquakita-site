import Seo from '@/components/seo/Seo'
import Prose from '@/components/services/Prose'
import ServiceHero from '@/components/services/ServiceHero'
import MasonryGallery from '@/components/ui/MasonryGallery'
import { SITE_URL } from '@/data/site'
import { breadcrumbSchema, organizationSchema } from '@/lib/structuredData'

// These pages have no contact form of their own, so the CTA goes to /contacto/.
const HERO_ACTIONS = [{ label: 'CONTÁCTANOS', to: '/contacto/', variant: 'accent' }]
const GALLERY_COLUMNS = { base: 2, md: 2, lg: 3 }

/**
 * One template for every project detail page (/proyectos/<slug>/): hero photo with the
 * project name, the park logo + a short description, and a masonry photo gallery.
 * The route loads the page data from src/data/project-details/<slug>.js.
 */
export default function ProjectDetailPage({ path, page }) {
  const { name, seo, hero, intro, gallery } = page

  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        path={path}
        image={seo.image}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${SITE_URL}${path}#webpage`,
            url: `${SITE_URL}${path}`,
            name: seo.title,
            description: seo.description,
            inLanguage: 'es',
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${SITE_URL}/#organization` },
            primaryImageOfPage: `${SITE_URL}${seo.image}`,
          },
          breadcrumbSchema([
            { name: 'Proyectos', path: '/proyectos/' },
            { name, path },
          ]),
          organizationSchema,
        ]}
      />

      <ServiceHero title={name} image={hero.src} actions={HERO_ACTIONS} />

      {/* Logo + description */}
      <section aria-label={`Sobre el proyecto ${name}`} className="mt-[130px] mb-[50px] px-[15px] max-md:mt-[90px]">
        <div className="container-boxed flex flex-col items-center gap-5 p-[15px] text-center max-md:px-0">
          {intro.map((item, i) =>
            item.type === 'text' ? (
              <Prose key={i} className="text-ink">
                <div dangerouslySetInnerHTML={{ __html: item.html }} />
              </Prose>
            ) : (
              <img
                key={i}
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading={item.logo ? 'eager' : 'lazy'}
                decoding="async"
                className="h-auto max-h-[150px] w-auto max-w-full max-md:hidden"
              />
            ),
          )}
        </div>
      </section>

      {/* Photo gallery */}
      <section aria-label={`Galería de ${name}`} className="mb-[110px] px-[15px] pt-[42px] max-lg:pt-8 max-md:mb-10">
        <MasonryGallery images={gallery} columns={GALLERY_COLUMNS} className="container-boxed lg:px-[10px]" />
      </section>
    </>
  )
}
