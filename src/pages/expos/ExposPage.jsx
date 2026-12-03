import Seo from '@/components/seo/Seo'
import ContactSection from '@/components/sections/ContactSection'
import ServiceCta from '@/components/services/ServiceCta'
import ServiceHero from '@/components/services/ServiceHero'
import Reveal from '@/components/ui/Reveal'
import { expos } from '@/data/expos'
import { SITE_URL } from '@/data/site'
import { breadcrumbSchema, organizationSchema } from '@/lib/structuredData'
import hero from '@/assets/images/expos/hero.webp'

const PATH = '/expos/'
// WordPress had the Catálogos title/description copied on this page; these describe Expos.
const TITLE = 'Expos y Ferias Internacionales - AQUAKITA'
const DESCRIPTION =
  'Conoce las ferias y expos internacionales donde participa Aquakita: IAAPA, WWA, DEAL, ACOLAP y más. Visítanos y descubre nuestras atracciones acuáticas.'

export default function ExposPage() {
  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        image="/og/expos.webp"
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
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: expos.length,
              itemListElement: expos.map((expo, i) => ({ '@type': 'ListItem', position: i + 1, name: `${expo.name} ${expo.date}` })),
            },
          },
          breadcrumbSchema([{ name: 'Expos', path: PATH }]),
          organizationSchema,
        ]}
      />

      <ServiceHero title="Aquakita en las principales ferias y expos del mundo" image={hero} />

      <section aria-label="Calendario de expos" className="mt-[130px] mb-10 px-[15px] max-md:mt-[90px]">
        <ul className="mx-auto grid max-w-[1100px] grid-cols-3 gap-x-5 gap-y-[60px] pt-[60px] max-lg:grid-cols-2 max-lg:gap-y-10 max-md:grid-cols-1 max-md:pt-0">
          {expos.map((expo) => (
            <Reveal key={expo.name} as="li">
              <article className="flex h-full flex-col items-center gap-4 border-3 border-[#f5f5f5] bg-white p-[5px] pb-6 text-center">
                <img src={expo.logo} alt={`Logotipo de ${expo.name}`} width="469" height="227" loading="lazy" decoding="async" className="w-full" />
                <h2 className="px-4 text-card font-bold text-black">
                  {expo.name} {expo.date}
                </h2>
                <p className="px-4 font-body text-16 leading-[1.6] text-[#656565]">{expo.venue}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </section>

      <ServiceCta
        title="Liderando innovación y experiencias en ferias y expos internacionales"
        description="Así vivimos la emoción Aquakita en cada evento"
      />
      <ContactSection />
    </>
  )
}
