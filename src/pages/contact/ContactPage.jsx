import Seo from '@/components/seo/Seo'
import SlideIcon from '@/components/icons/SlideIcon'
import ContactForm from '@/components/forms/ContactForm'
import Prose from '@/components/services/Prose'
import ServiceHero from '@/components/services/ServiceHero'
import IconDivider from '@/components/ui/IconDivider'
import { SITE_URL } from '@/data/site'
import { breadcrumbSchema, organizationSchema } from '@/lib/structuredData'
import hero from '@/assets/images/contact/olas.webp'
import logo from '@/assets/images/brand/logo-header.png'

const PATH = '/contacto/'
const TITLE = 'Contacto | Diseño de Toboganes y Parques Acuáticos - Aquakita'
const DESCRIPTION =
  'Contácta con AQUAKITA, los expertos para diseñar y construir tu parque acuático de ensueño. Experiencias acuáticas inolvidables aseguradas 🌊'

/** Offices as listed on the original contact page (they differ slightly from the footer). */
const offices = [
  { country: 'México', address: ['Camino a Pedreras, San Martin Km 1 S/N Escobedo, N.L. México, C.P. 66050'], phone: 'Tel: +52 (81)1492-4400' },
  { country: 'USA', address: ['14429 Wabasso Lp', 'Orlando FL', '34787'], phone: 'Tel: (407) 505-9228' },
  { country: 'España', address: ['Avda. Fuentemar, No. 16. Edificio FUENTEMAR Of. 9-ACP. 28820 Coslada-Madrid.'], phone: 'Tel: (0034) 629 44 26 85' },
  { country: 'Brasil', address: ['Rua Holanda 1531', 'Boa Vista Curitiba. PR', '8540-040'], phone: '+55 21 972 799228' },
  { country: 'Korea', address: ['Yongin-si, Gihueng-goo, Bojungo-ro, 114 Bungil, 34-7. Post-code 16900'], phone: 'Tel: +55 18 99650-9882' },
]

const telHref = (label) => `tel:${label.replace(/^Tel:\s*/, '').replace(/[^\d+]/g, '')}`

export default function ContactPage() {
  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        image="/og/contacto.webp"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            '@id': `${SITE_URL}${PATH}#webpage`,
            url: `${SITE_URL}${PATH}`,
            name: TITLE,
            description: DESCRIPTION,
            inLanguage: 'es',
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${SITE_URL}/#organization` },
          },
          breadcrumbSchema([{ name: 'Contacto', path: PATH }]),
          organizationSchema,
        ]}
      />

      <ServiceHero title="Contacto" image={hero} actions={[]} />

      <section aria-labelledby="contact-intro" className="mt-[130px] mb-[100px] px-[15px] max-md:mt-[90px] max-md:mb-[72px]">
        <div className="container-boxed flex items-start max-lg:flex-col max-lg:gap-12">
          <div className="flex w-[55.4%] flex-col gap-5 px-[30px] pb-10 max-lg:w-full max-md:px-0">
            <img src={logo} alt="Aquakita" width="300" height="236" loading="lazy" className="w-[300px] max-md:w-[200px]" />
            <IconDivider icon={<SlideIcon />} align="start" className="text-primary" />
            <h2 id="contact-intro" className="text-subtitle font-bold text-primary">
              ¿Estás Listo Para Invertir En Esta Excelente Oportunidad de Negocio?
            </h2>
            <Prose className="text-ink">
              <p>
                En <b>Aquakita </b>estamos comprometidos en brindarte la mejor atención y un servicio al cliente de clase mundial.
              </p>
              <p>
                Contamos con oficinas internacionales estratégicamente ubicadas para ofrecerte un soporte cercano, sin importar en qué parte del
                mundo te encuentres.
              </p>
              <p>
                Nuestro equipo está conformado por representantes bilingües, altamente capacitados y con amplia experiencia, listos para asesorarte y
                apoyarte en todo momento.
              </p>
              <p>Siempre trabajamos con enfoque en el beneficio de nuestros clientes, ofreciéndote soluciones personalizadas y efectivas.</p>
              <p>
                Puedes comunicarte con nosotros durante tus horarios hábiles, y con gusto uno de nuestros expertos te atenderá de forma rápida y
                profesional.
              </p>
              <p>¡En Aquakita , tu satisfacción es nuestra prioridad!</p>
            </Prose>
          </div>

          <div id="contacto" className="w-[44.3%] scroll-mt-10 rounded-[30px] bg-white p-6 shadow-panel max-lg:w-full">
            <h2 className="mb-5 text-subtitle font-bold text-primary">¡Envíanos tu mensaje ahora y comencemos a trabajar juntos!</h2>
            <Prose className="mb-8 text-ink">
              <p>
                Estamos aquí para ayudarte. Completa el siguiente formulario y uno de nuestros representantes expertos de Aquakita se pondrá en
                contacto contigo lo antes posible.
              </p>
            </Prose>
            <ContactForm />
          </div>
        </div>

        <div className="container-boxed mt-10">
          <h2 className="sr-only">Nuestras oficinas</h2>
          <ul className="mx-auto grid max-w-[1080px] grid-cols-3 gap-y-10 py-10 max-lg:grid-cols-2 max-md:grid-cols-1">
            {offices.map((office) => (
              <li key={office.country} className="px-[14px]">
                <h3 className="mb-5 border-b border-gray-ui pb-2 font-heading text-24 leading-[1.25] font-bold text-ink">{office.country}</h3>
                <address className="font-heading text-16 leading-[1.7] text-ink not-italic">
                  {office.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <a href={telHref(office.phone)} className="mt-4 block font-bold text-ink hover:text-primary">
                    {office.phone}
                  </a>
                </address>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
