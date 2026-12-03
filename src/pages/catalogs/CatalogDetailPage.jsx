import Seo from '@/components/seo/Seo'
import ContactSection from '@/components/sections/ContactSection'
import ServiceHero from '@/components/services/ServiceHero'
import ButtonLink from '@/components/ui/ButtonLink'
import { SITE_URL } from '@/data/site'
import { breadcrumbSchema, organizationSchema } from '@/lib/structuredData'

/**
 * Page of one catalog (/catalogos/catalogo-<slug>/). WordPress showed a 3D flip-book here
 * (it no longer loaded); this version embeds the PDF with the browser's own viewer on
 * desktop and offers the download everywhere.
 */
export default function CatalogDetailPage({ catalog }) {
  const { path, heading, title, hero, cover, file, size, pages } = catalog
  const seoTitle = `Catálogo ${title} - Aquakita`
  const description = `Consulta y descarga el catálogo de ${title} de Aquakita: ${pages} páginas con modelos, medidas y proyectos realizados. PDF de ${size}.`
  const download = `Descargar PDF (${size})`

  return (
    <>
      <Seo
        title={seoTitle}
        description={description}
        path={path}
        image={cover}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${SITE_URL}${path}#webpage`,
            url: `${SITE_URL}${path}`,
            name: seoTitle,
            description,
            inLanguage: 'es',
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${SITE_URL}/#organization` },
            associatedMedia: { '@type': 'MediaObject', contentUrl: `${SITE_URL}${file}`, encodingFormat: 'application/pdf' },
          },
          breadcrumbSchema([
            { name: 'Catálogos', path: '/catalogos/' },
            { name: heading, path },
          ]),
          organizationSchema,
        ]}
      />

      <ServiceHero
        title={heading}
        image={hero}
        actions={[
          { label: 'VER CATÁLOGO', to: '#catalogo', variant: 'accent' },
          { label: 'DESCARGAR PDF', to: file, variant: 'secondary' },
        ]}
      />

      <section id="catalogo" aria-label={`Catálogo ${title}`} className="mt-[130px] mb-[110px] scroll-mt-10 px-[15px] max-md:mt-[90px] max-md:mb-16">
        <div className="container-boxed">
          {/* Desktop: the PDF itself, in the browser's viewer */}
          <object
            data={`${file}#view=FitH`}
            type="application/pdf"
            aria-label={`Catálogo ${title} en PDF`}
            className="block h-[85vh] max-h-[1000px] min-h-[600px] w-full rounded-[30px] bg-mist shadow-[0_10px_30px_rgb(0_0_0/0.12)] max-lg:hidden"
          >
            <CatalogCover cover={cover} title={title} file={file} />
          </object>

          {/* Tablet / mobile: embedded PDFs only show one page there, so link to the file instead */}
          <div className="hidden max-lg:block">
            <CatalogCover cover={cover} title={title} file={file} />
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-center max-md:flex-col">
            <p className="text-body text-ink">
              {pages} páginas · PDF · {size}
            </p>
            <ButtonLink to={file} variant="primary" target="_blank" rel="noopener" className="max-md:w-full">
              {download}
            </ButtonLink>
            <ButtonLink to="/catalogos/" variant="secondary" className="max-md:w-full">
              Ver todos los catálogos
            </ButtonLink>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}

function CatalogCover({ cover, title, file }) {
  return (
    <a href={file} target="_blank" rel="noopener" className="group mx-auto block max-w-[760px] overflow-hidden rounded-[30px]">
      <img
        src={cover}
        alt={`Portada del catálogo ${title} de Aquakita`}
        width="760"
        height="602"
        loading="lazy"
        decoding="async"
        className="w-full transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </a>
  )
}
