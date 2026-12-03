import Seo from '@/components/seo/Seo'
import ContactSection from '@/components/sections/ContactSection'
import Prose from '@/components/services/Prose'
import ServiceHero from '@/components/services/ServiceHero'
import { SITE_URL } from '@/data/site'
import { breadcrumbSchema, organizationSchema } from '@/lib/structuredData'
import hero from '@/assets/images/contact/hero-pp.webp'

const PATH = '/aviso-de-privacidad/'
// WordPress had the Catálogos title/description copied on this page; these describe the notice.
const TITLE = 'Aviso de Privacidad - AQUAKITA'
const DESCRIPTION =
  'Aviso de privacidad de Water Slides de México, S.A. de C.V. (Aquakita): datos personales que recabamos, finalidades, transferencias y cómo ejercer tus derechos ARCO.'

// Legal text copied verbatim from the original page (trusted, build-time content).
const NOTICE_HTML = "<p><b>Water Slides de México, S.A. de C.V. (en adelante «Aquakita»)</b>, con domicilio en Calle Camino a Las Pedreras KM 1, Nuevo León, México, es responsable del tratamiento de los datos personales que usted nos proporcione, los cuales serán protegidos conforme a lo dispuesto por la Ley Federal de Protección de Datos Personales en Posesión de los Particulares, su Reglamento y demás normatividad aplicable.</p><h3>1. Datos personales que recabamos</h3><p>Para las finalidades señaladas en el presente aviso de privacidad, podemos recabar sus datos personales de distintas formas: cuando usted nos los proporciona directamente a través de nuestro sitio web (formularios de contacto o cotización), por correo electrónico, telefónicamente o de forma presencial. Los datos que podemos recabar incluyen, de forma enunciativa más no limitativa:</p><ul><li>Nombre completo</li><li>Empresa u organización a la que representa</li><li>Puesto o cargo</li><li>Correo electrónico</li><li>Número telefónico</li><li>Domicilio o ubicación del proyecto</li><li>Información relacionada con el proyecto, producto o servicio de su interés</li></ul><p>No recabamos datos personales sensibles, financieros o patrimoniales a través de nuestro sitio web.</p><h3>2. Finalidades del tratamiento de sus datos personales</h3><p>Sus datos personales serán utilizados para las siguientes finalidades, las cuales son necesarias para la relación comercial con usted:</p><ul><li>Atender sus solicitudes de información, cotización o contacto</li><li>Elaborar propuestas, presupuestos y proyectos de diseño, construcción e instalación de parques y atracciones acuáticas</li><li>Dar seguimiento a los proyectos y servicios contratados</li><li>Enviar catálogos, documentación técnica y comunicaciones relacionadas con nuestros productos y servicios</li><li>Cumplir con las obligaciones derivadas de la relación comercial</li></ul><p>De manera adicional, utilizaremos su información personal para las siguientes finalidades secundarias, que no son necesarias para el servicio solicitado pero que nos permiten brindarle una mejor atención:</p><ul><li>Enviarle información sobre nuevos productos, servicios, promociones o eventos de Aquakita</li><li>Realizar encuestas de satisfacción</li></ul><p>En caso de que no desee que sus datos sean tratados para estas finalidades secundarias, puede solicitarlo en cualquier momento a través de los medios indicados en el apartado de derechos ARCO.</p><h3>3. Transferencia de datos personales</h3><p>Le informamos que sus datos personales podrán ser compartidos con terceros proveedores de servicios (por ejemplo, de mensajería, transporte o instalación) únicamente cuando sea necesario para la correcta ejecución del proyecto o servicio contratado, así como con autoridades competentes cuando exista un requerimiento legal. Fuera de estos supuestos, no transferimos sus datos personales a terceros sin su consentimiento.</p><h3>4. Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición)</h3><p>Usted tiene derecho a conocer qué datos personales tenemos de usted, para qué los utilizamos y las condiciones del uso que les damos (Acceso). Asimismo, es su derecho solicitar la corrección de su información personal en caso de que esté desactualizada, sea inexacta o incompleta (Rectificación); que la eliminemos de nuestros registros o bases de datos cuando considere que la misma no está siendo utilizada conforme a los principios, deberes y obligaciones previstas en la normativa (Cancelación); así como oponerse al uso de sus datos personales para fines específicos (Oposición).</p><p>Para ejercer cualquiera de los derechos ARCO, así como para revocar su consentimiento o limitar el uso o divulgación de su información, usted puede enviar su solicitud al correo electrónico <a href=\"mailto:aquakita@aquakita.mx\">aquakita@aquakita.mx</a>, indicando su nombre completo, el derecho que desea ejercer y datos de contacto para comunicarle la respuesta. Daremos respuesta a su solicitud en los plazos que marca la ley.</p><h3>5. Uso de cookies y tecnologías de rastreo</h3><p>Nuestro sitio web puede utilizar cookies y otras tecnologías similares para mejorar su experiencia de navegación y obtener información estadística de uso. Usted puede deshabilitar el uso de cookies desde la configuración de su navegador; sin embargo, esto podría afectar algunas funcionalidades del sitio.</p><h3>6. Cambios al aviso de privacidad</h3><p>Nos reservamos el derecho de efectuar modificaciones o actualizaciones al presente aviso de privacidad, derivado de nuevos requerimientos legales, de nuestras propias necesidades o prácticas de privacidad, o por otras causas. Dichas modificaciones estarán disponibles en esta misma página: aquakita.com/aviso-de-privacidad.</p><p><em><b>Última actualización: octubre de 2026.</b></em></p>"

export default function PrivacyPage() {
  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        image="/og/aviso-de-privacidad.webp"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${SITE_URL}${PATH}#webpage`,
            url: `${SITE_URL}${PATH}`,
            name: TITLE,
            description: DESCRIPTION,
            inLanguage: 'es',
            isPartOf: { '@id': `${SITE_URL}/#website` },
          },
          breadcrumbSchema([{ name: 'Aviso de Privacidad', path: PATH }]),
          organizationSchema,
        ]}
      />

      <ServiceHero title="Aviso de Privacidad" image={hero} />

      <section aria-label="Aviso de privacidad" className="mt-[130px] mb-[100px] px-[15px] max-md:mt-[90px] max-md:mb-[72px]">
        <Prose className="container-boxed text-ink [&_a]:font-bold [&_h3]:mt-10 [&_h3]:mb-4 [&_h3]:font-heading [&_h3]:text-subtitle [&_h3]:font-bold [&_h3]:text-primary [&_li]:mb-1">
          <div dangerouslySetInnerHTML={{ __html: NOTICE_HTML }} />
        </Prose>
      </section>

      <ContactSection />
    </>
  )
}
