import Seo from '@/components/seo/Seo'
import SlideIcon from '@/components/icons/SlideIcon'
import ContactSection from '@/components/sections/ContactSection'
import MediaCard from '@/components/services/MediaCard'
import Prose from '@/components/services/Prose'
import ServiceCta from '@/components/services/ServiceCta'
import ServiceHero from '@/components/services/ServiceHero'
import ServiceRow from '@/components/services/ServiceRow'
import ServiceSection from '@/components/services/ServiceSection'
import IconDivider from '@/components/ui/IconDivider'
import { breadcrumbSchema, organizationSchema, serviceSchema } from '@/lib/structuredData'

import inspeccion from '@/assets/images/services/maintenance/inspeccion.jpg'
import mantenimiento from '@/assets/images/services/maintenance/mantenimiento.jpg'
import renovacion from '@/assets/images/services/maintenance/renovacion.jpg'

const PATH = '/mantenimiento-parques-acuaticos/'
const TITLE = 'Mantenimiento de Parques Acuáticos ⚙️ AQUAKITA 🌊'
const DESCRIPTION =
  'Inspección y mantenimiento de parques acuáticos, servicios de gran calidad que te ofrece AQUAKITA. La seguridad y diversión van de la mano ✅'

/** Block title (H2, Montserrat 22/700). */
const BlockTitle = ({ id, children, tone = 'light' }) => (
  <h2 id={id} className={`mb-[7px] text-card font-bold max-lg:text-center ${tone === 'dark' ? 'text-white' : 'text-primary'}`}>
    {children}
  </h2>
)

export default function MaintenancePage() {
  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        image="/og/mantenimiento.jpg"
        jsonLd={[
          serviceSchema({ name: 'Mantenimiento de Parques Acuáticos', description: DESCRIPTION, path: PATH }),
          breadcrumbSchema([{ name: 'Mantenimiento de Parques Acuáticos', path: PATH }]),
          organizationSchema,
        ]}
      />

      <ServiceHero title="Mantenimiento para Parques Acuáticos: Seguridad y Larga Vida para tus Atracciones" image={inspeccion} />

      {/* Intro */}
      <section aria-labelledby="intro-title" className="mt-[130px] mb-[50px] px-[15px] max-md:mt-[90px]">
        <div className="container-boxed flex flex-col items-center gap-5 pt-[15px] pr-[15px] pb-[15px] pl-[35px] text-center max-md:px-0">
          <IconDivider icon={<SlideIcon />} className="text-[#231f20]" />
          <h2 id="intro-title" className="title-section mb-[3px] text-primary lg:mb-[23px]">
            Protege tu Inversión y Garantiza la Diversión sin Riesgos
          </h2>
          <Prose size="md" className="text-ink">
            <p>
              Invertir en un parque acuático es una gran decisión, pero su{' '}
              <strong>éxito y rentabilidad a largo plazo dependen de un mantenimiento adecuado</strong>. En <strong>AQUAKITA</strong>, ofrecemos un
              servicio completo de <strong>inspección, mantenimiento y renovación de atracciones acuáticas</strong>, asegurando que tus
              instalaciones <strong>se mantengan en perfectas condiciones, sean seguras y atractivas para los visitantes</strong>.
            </p>
            <p>
              El uso constante, el contacto con el agua clorada, las cremas solares, la exposición al sol y la humedad pueden deteriorar las
              instalaciones con el tiempo.{' '}
              <strong>Evita accidentes y reparaciones costosas con un mantenimiento preventivo y correctivo adecuado.</strong>
            </p>
          </Prose>
        </div>
      </section>

      {/* Inspección */}
      <ServiceSection aria-labelledby="inspeccion">
        <ServiceRow
          media={
            <MediaCard
              images={[{ src: inspeccion, alt: 'Técnico de Aquakita inspeccionando un tobogán acuático', width: 500, height: 300 }]}
            />
          }
        >
          <BlockTitle id="inspeccion">Inspección: Detección de Problemas Antes de que Ocurran</BlockTitle>
          <Prose size="md" className="text-ink">
            <p>
              Sabemos que con el uso diario, las condiciones ambientales y los productos químicos en el agua, las atracciones acuáticas pueden
              presentar <strong>desgaste y deterioro</strong>. Algunos problemas comunes incluyen:
            </p>
            <p>
              ✔ <strong>Toboganes opacos y con sarro</strong> – Afecta la velocidad y seguridad de los deslizamientos.
              <br />✔ <strong>Filtraciones y desalineación en juntas</strong> – Genera goteos y problemas estructurales.
              <br />✔ <strong>Oxidación en estructuras metálicas</strong> – Riesgo de corrosión y debilitamiento.
              <br />✔ <strong>Piezas sueltas en torres y escaleras</strong> – Barandales, escalones y plataformas inestables.
            </p>
            <p>
              En <strong>AQUAKITA</strong>, realizamos <strong>inspecciones detalladas</strong> de todas las atracciones para detectar estos
              problemas y <strong>solucionarlos antes de que representen un peligro para los usuarios</strong>.
            </p>
          </Prose>
        </ServiceRow>
      </ServiceSection>

      {/* Mantenimiento */}
      <ServiceSection tone="dark" aria-labelledby="mantenimiento">
        <ServiceRow
          className="mt-10"
          mediaPosition="right"
          mediaClass="w-[48.6%]"
          contentClass="pr-[60px]"
          media={
            <MediaCard
              className="lg:-mb-[100px]"
              images={[{ src: mantenimiento, alt: 'Aplicación de gel-coat en el mantenimiento de un tobogán acuático', width: 768, height: 1024 }]}
            />
          }
        >
          <BlockTitle id="mantenimiento" tone="dark">
            Mantenimiento: Renovación y Reparación para un Parque Como Nuevo
          </BlockTitle>
          <Prose size="md">
            <p>
              Después de la inspección, procedemos con el mantenimiento necesario para dejar <strong>tus atracciones en óptimas condiciones</strong>.
            </p>
            <p>
              💦 <strong>Aplicación de Gel-Coat en toboganes</strong> – Recupera el brillo y la suavidad de las superficies.
              <br />
              🛑 <strong>Refuerzo de barandales y estructuras</strong> – Más seguridad y estabilidad en torres y escaleras.
              <br />
              🔧 <strong>Reparación de fugas y desajustes</strong> – Sellado y alineación de juntas en toboganes.
              <br />
              🧽 <strong>Limpieza profunda de sarro y residuos</strong> – Eliminamos acumulaciones que afectan el uso.
            </p>
            <p>
              Con este servicio, <strong>tu parque mantendrá un aspecto atractivo y funcional</strong>, garantizando la mejor experiencia para los
              visitantes.
            </p>
          </Prose>
        </ServiceRow>
      </ServiceSection>

      {/* Cambio y renovación */}
      <ServiceSection aria-labelledby="renovacion">
        <ServiceRow
          media={
            <MediaCard
              images={[{ src: renovacion, alt: 'Renovación de piezas de un tobogán en un parque acuático', width: 500, height: 300 }]}
            />
          }
        >
          <BlockTitle id="renovacion">Cambio y Renovación: Moderniza tu Parque y Mantente a la Vanguardia</BlockTitle>
          <Prose size="md" className="text-ink">
            <p>
              En casos de <strong>desgaste extremo o daños severos</strong>, ofrecemos la posibilidad de{' '}
              <strong>renovar o cambiar piezas completas</strong>, manteniendo la estética y seguridad de tu parque.
            </p>
            <p>
              🔹 <strong>Sustitución de secciones dañadas</strong> – Desde tramos de toboganes hasta estructuras metálicas.
              <br />
              🔹 <strong>Rehabilitación completa de atracciones</strong> – Recupera y actualiza juegos acuáticos antiguos.
              <br />
              🔹 <strong>Personalización y actualización de diseño</strong> – Dale una nueva imagen a tu parque.
            </p>
            <p>
              Si buscas <strong>modernizar tus instalaciones y seguir atrayendo más visitantes</strong>, podemos ayudarte con soluciones{' '}
              <strong>de cambio y renovación</strong> a la medida de tus necesidades.
            </p>
          </Prose>
        </ServiceRow>
      </ServiceSection>

      <ServiceCta />
      <ContactSection />
    </>
  )
}
