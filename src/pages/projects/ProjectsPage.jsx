import { Link } from 'react-router'
import Seo from '@/components/seo/Seo'
import ContactSection from '@/components/sections/ContactSection'
import ServiceCta from '@/components/services/ServiceCta'
import ServiceHero from '@/components/services/ServiceHero'
import Reveal from '@/components/ui/Reveal'
import Tabs from '@/components/ui/Tabs'
import { projectTabs } from '@/data/projectsPage'
import { SITE_URL } from '@/data/site'
import { breadcrumbSchema, organizationSchema } from '@/lib/structuredData'
import hero from '@/assets/images/backgrounds/footer-bg.jpg'

const PATH = '/proyectos/'
const TITLE = 'Proyectos de Parques Acuáticos y Toboganes | Aquakita'
const DESCRIPTION =
  'Conoce los últimos proyectos de Aquakita: parques acuáticos y toboganes en seco realizados con equipos de calidad. ¡Descubre nuestros casos de éxito!'

export default function ProjectsPage() {
  const allProjects = projectTabs.flatMap((tab) => tab.projects)

  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        image="/og/proyectos.webp"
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
              numberOfItems: allProjects.length,
              itemListElement: allProjects.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: p.name,
                url: `${SITE_URL}${p.to}`,
              })),
            },
          },
          breadcrumbSchema([{ name: 'Proyectos', path: PATH }]),
          organizationSchema,
        ]}
      />

      <ServiceHero title="Proyectos de Parques Acuáticos y Toboganes en Seco" image={hero} />

      <section aria-label="Proyectos" className="mt-[130px] mb-10 px-[15px] max-md:mt-[90px]">
        <Tabs
          label="Tipo de proyecto"
          className="container-boxed"
          tabs={projectTabs.map((tab) => ({
            id: tab.id,
            label: tab.label,
            content: (
              <ul className="mx-auto mt-[30px] grid max-w-[1100px] grid-cols-3 gap-x-5 gap-y-10 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-y-8">
                {tab.projects.map((project) => (
                  <Reveal key={project.slug} as="li">
                    <ProjectCard {...project} />
                  </Reveal>
                ))}
              </ul>
            ),
          }))}
        />
      </section>

      <ServiceCta
        title="Proyectos que Transforman tu Parque Acuático"
        description="En AQUAKITA diseñamos y construimos parques acuáticos y toboganes a la medida de cada cliente, en México y el mundo."
      />
      <ContactSection />
    </>
  )
}

function ProjectCard({ name, location, to, image }) {
  return (
    <article className="h-full">
      <Link to={to} className="group flex h-full flex-col overflow-hidden rounded-[30px] bg-mist text-ink">
        <div className="relative h-[250px] overflow-hidden">
          <img
            src={image.src}
            alt={`Proyecto ${name} de Aquakita`}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
          />
        </div>
        <div className="flex flex-1 flex-col items-center gap-2 px-[10px] py-4 text-center">
          <h2 className="text-card font-bold text-primary">{name}</h2>
          {location && <p className="font-heading text-16 font-semibold text-[#292929]">{location}</p>}
          <span className="mt-auto rounded-[30px] bg-primary px-5 py-[10px] font-heading text-16 leading-[1.2] font-semibold text-white transition-colors duration-300 group-hover:bg-secondary">
            Ver más
          </span>
        </div>
      </Link>
    </article>
  )
}
