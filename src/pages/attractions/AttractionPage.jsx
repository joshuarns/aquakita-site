import Seo from '@/components/seo/Seo'
import AttractionIntro from '@/components/attractions/AttractionIntro'
import Benefits from '@/components/attractions/Benefits'
import Features from '@/components/attractions/Features'
import TypeCards from '@/components/attractions/TypeCards'
import CategoryGallery from '@/components/sections/CategoryGallery'
import ContactSection from '@/components/sections/ContactSection'
import ServiceCta from '@/components/services/ServiceCta'
import ServiceHero from '@/components/services/ServiceHero'
import { SITE_URL } from '@/data/site'
import { breadcrumbSchema, organizationSchema } from '@/lib/structuredData'

const CATALOG_ACTIONS = [
  { label: 'CONTÁCTANOS', to: '#contacto', variant: 'accent' },
  { label: '¿TIENES ALGUNA DUDA?', to: '#contacto', variant: 'secondary' },
]

/**
 * One template for every attraction page and sub-page (/toboganes/, /toboganes/lancha/ …).
 * The route loads the page data (src/data/attractionPages.js or src/data/attraction-subpages/)
 * and passes it in, so each page only downloads its own content.
 */
export default function AttractionPage({ path, page }) {
  const { seo, hero, intro, blocks, cta, name, parent } = page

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
            '@type': 'CollectionPage',
            '@id': `${SITE_URL}${path}#webpage`,
            url: `${SITE_URL}${path}`,
            name: seo.title,
            description: seo.description,
            inLanguage: 'es',
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${SITE_URL}/#organization` },
          },
          breadcrumbSchema([...(parent ? [parent] : []), { name, path }]),
          organizationSchema,
        ]}
      />

      <ServiceHero
        title={hero.title}
        text={hero.text}
        image={hero.image.src}
        actions={hero.text ? CATALOG_ACTIONS : undefined}
      />

      <AttractionIntro icon={intro.icon} html={intro.html} image={intro.image} video={intro.video} imageAlt={`${name} fabricados por Aquakita`} videoTitle={name} />

      {blocks.map((block, i) => {
        const id = `${block.type}-${i + 1}`
        switch (block.type) {
          case 'types':
            return <TypeCards key={id} id={id} title={block.title} cards={block.cards} />
          case 'benefits':
            return <Benefits key={id} id={id} title={block.title} image={block.image} imageAlt={`${name} de Aquakita en un parque acuático`} items={block.items} />
          case 'gallery':
            return <CategoryGallery key={id} id={id} title={block.title} html={block.html} images={block.images} />
          case 'features':
            return <Features key={id} id={id} kicker={block.kicker} title={block.title} items={block.items} />
          default:
            return null
        }
      })}

      <ServiceCta title={cta.title} description={cta.description} image={cta.image?.src} video={cta.video} />
      <ContactSection />
    </>
  )
}
