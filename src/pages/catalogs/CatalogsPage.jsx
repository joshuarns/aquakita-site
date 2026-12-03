import { Link } from 'react-router'
import Seo from '@/components/seo/Seo'
import SlideIcon from '@/components/icons/SlideIcon'
import ContactSection from '@/components/sections/ContactSection'
import ServiceCta from '@/components/services/ServiceCta'
import ServiceHero from '@/components/services/ServiceHero'
import IconDivider from '@/components/ui/IconDivider'
import Reveal from '@/components/ui/Reveal'
import { catalogs } from '@/data/catalogs'
import { SITE_URL } from '@/data/site'
import { breadcrumbSchema, organizationSchema } from '@/lib/structuredData'
import hero from '@/assets/images/backgrounds/footer-bg.jpg'

const PATH = '/catalogos/'
const TITLE = 'CATÁLOGOS - AQUAKITA'
const DESCRIPTION =
  'Descubre en AQUAKITA nuestros catálogos de figuras temáticas y equipos hidráulicos de calidad para aventuras acuáticas únicas. ¡Sumérgete ahora!'

export default function CatalogsPage() {
  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        image="/og/accesorios.jpg"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': `${SITE_URL}${PATH}#webpage`,
            url: `${SITE_URL}${PATH}`,
            name: TITLE,
            description: DESCRIPTION,
            inLanguage: 'es',
            isPartOf: { '@id': `${SITE_URL}/#website` },
            hasPart: catalogs.map((c) => ({
              '@type': 'DigitalDocument',
              name: `Catálogo ${c.title}`,
              encodingFormat: 'application/pdf',
              url: `${SITE_URL}${c.file}`,
            })),
          },
          breadcrumbSchema([{ name: 'Catálogos', path: PATH }]),
          organizationSchema,
        ]}
      />

      <ServiceHero title="Catálogos" image={hero} />

      <section aria-label="Catálogos descargables" className="mt-[130px] mb-10 px-[15px] max-md:mt-[90px]">
        <ul className="container-boxed grid grid-cols-3 gap-y-10 pt-5 max-lg:grid-cols-2 max-md:grid-cols-1">
          {catalogs.map((catalog, i) => (
            <Reveal
              key={catalog.file}
              as="li"
              // The last catalog sits alone in the middle column, as on the original page.
              className={`flex flex-col gap-5 ${i === catalogs.length - 1 && catalogs.length % 3 === 1 ? 'lg:col-start-2' : ''} max-lg:px-[10px]`}
            >
              <IconDivider icon={<SlideIcon />} align="start" className="text-[#231f20]" />
              <h2 className="min-h-[56px] text-card font-bold text-primary max-md:min-h-0">{catalog.title}</h2>
              <Link to={catalog.path} className="group block overflow-hidden" tabIndex={-1} aria-hidden="true">
                <img
                  src={catalog.cover}
                  alt=""
                  width="760"
                  height="602"
                  loading="lazy"
                  decoding="async"
                  className="w-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="px-[10px] pt-[10px] text-center">
                <a
                  href={catalog.file}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Descargar catálogo ${catalog.title} (PDF, ${catalog.size})`}
                  className="inline-block rounded-[5px] bg-primary px-[30px] py-[15px] font-body text-16 leading-none text-white transition-colors duration-300 hover:bg-accent hover:text-white"
                >
                  DESCARGAR
                </a>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <ServiceCta
        title="Eleva la Experiencia de tu Parque con los Mejores Accesorios"
        description="En AQUAKITA, tenemos todo lo que necesitas para que tu parque acuático sea más atractivo, funcional y seguro."
      />
      <ContactSection />
    </>
  )
}
