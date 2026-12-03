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

import hero from '@/assets/images/services/design/hero.jpg'
import steps from '@/assets/images/services/design/pasos.jpg'
import factibilidad from '@/assets/images/services/design/factibilidad.jpg'
import masterPlanning1 from '@/assets/images/services/design/master-planning-1.jpg'
import masterPlanning2 from '@/assets/images/services/design/master-planning-2.jpg'
import diseno1 from '@/assets/images/services/design/diseno-1.jpg'
import diseno2 from '@/assets/images/services/design/diseno-2.jpg'
import diseno3 from '@/assets/images/services/design/diseno-3.jpg'
import ingenieria from '@/assets/images/services/design/ingenieria.jpg'
import produccion from '@/assets/images/services/design/produccion.jpg'
import construccion from '@/assets/images/services/design/construccion.jpg'
import instalacion from '@/assets/images/services/design/instalacion.jpg'
import puestaEnMarcha from '@/assets/images/services/design/puesta-en-marcha.jpg'
import tematizacion1 from '@/assets/images/services/design/tematizacion-1.jpg'
import tematizacion2 from '@/assets/images/services/design/tematizacion-2.jpg'
import tematizacion3 from '@/assets/images/services/design/tematizacion-3.jpg'
import tematizacion4 from '@/assets/images/services/design/tematizacion-4.jpg'

const PATH = '/diseno-y-construccion-de-parques-acuaticos/'
const TITLE = 'Diseño y Construcción de Parques Acuáticos ✍ AQUAKITA'
const DESCRIPTION =
  'AQUAKITA es líder mundial en estudio, análisis, planeación, diseño y producción de toboganes | Parques acuáticos de clase mundial ✅'

const square = (src, alt) => ({ src, alt, width: 800, height: 800 })

/** Sub-heading inside a block (e.g. "Materia prima"). */
const SubHeading = ({ children, tone = 'light', size = 'card' }) => (
  <h3
    className={`${size === 'card' ? 'mb-[9px] text-card' : 'mb-[7px] text-subtitle lg:leading-[1.2]'} font-bold ${
      tone === 'dark' ? 'text-white' : 'text-primary'
    }`}
  >
    {children}
  </h3>
)

export default function DesignConstructionPage() {
  return (
    <>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path={PATH}
        image="/og/diseno-y-construccion.jpg"
        jsonLd={[
          serviceSchema({ name: 'Diseño y Construcción de Parques Acuáticos', description: DESCRIPTION, path: PATH }),
          breadcrumbSchema([{ name: 'Diseño y Construcción de Parques Acuáticos', path: PATH }]),
          organizationSchema,
        ]}
      />

      <ServiceHero title="Diseño y Construcción de Parques Acuáticos" image={hero} />

      {/* Process overview */}
      <section aria-labelledby="process-title" className="mt-[130px] mb-[50px] px-[15px] max-md:mt-[90px]">
        <div className="container-boxed flex flex-col items-center gap-5 pt-[15px] pr-[15px] pb-[15px] pl-[35px] max-md:px-0">
          <IconDivider icon={<SlideIcon />} className="text-[#231f20]" />
          <h2 id="process-title" className="title-section mb-[3px] text-center text-primary lg:mb-[23px]">
            Te ayudamos a Construir, Instalar, Planear y Diseñar tu parque acuático
          </h2>
          <img
            src={steps}
            alt="Pasos para el diseño y construcción de parques acuáticos: estudio de factibilidad, master planning, diseño, ingeniería, producción, construcción, instalación y puesta en marcha"
            width="1310"
            height="860"
            loading="lazy"
            decoding="async"
            className="w-full"
          />
        </div>
      </section>

      {/* 1. Estudio de factibilidad */}
      <ServiceSection aria-labelledby="factibilidad">
        <ServiceRow
          media={
            <MediaCard
              headingId="factibilidad"
              label={{ title: 'Estudio de Factibilidad', icon: 'Search' }}
              images={[{ src: factibilidad, alt: 'Equipo de Aquakita analizando el estudio de factibilidad de un parque acuático', width: 1000, height: 921 }]}
            />
          }
        >
          <Prose className="text-ink">
            <p>
              Es por eso que <b>Aquakita </b>ofrece a sus clientes estudio correcto, cubriendo todas las herramientas necesarias para obtener el
              diagnóstico correcto de sus necesidades, que los ayudará a tomar las mejores decisiones de inversión sobre el desarrollo del parque
              acuático.
            </p>
          </Prose>
          <SubHeading size="subtitle">Todo proyecto exitoso comienza con un análisis que garantice su factibilidad.</SubHeading>
          <Prose className="text-ink">
            <p>
              El estudio de factibilidad nos brindará información detallada que permitirá proyectar un parque en una locación específica. Por
              ejemplo, conoceremos el número estimado de asistentes tanto en periodos regulares como en vacaciones; la edad y preferencias del
              público, lo cual nos ayudará a definir el tipo de atracciones más adecuadas; y el nivel socioeconómico de los visitantes, información
              clave para sugerir un precio de admisión apropiado. También se consideran muchos otros factores determinantes al momento de iniciar un
              parque acuático. En definitiva, un estudio de factibilidad es la mejor herramienta para tomar decisiones acertadas al invertir en un
              proyecto de esta magnitud.
            </p>
          </Prose>
        </ServiceRow>
      </ServiceSection>

      {/* 2. Master planning */}
      <ServiceSection tone="dark" aria-labelledby="master-planning">
        <ServiceRow
          className="mt-10"
          media={
            <MediaCard
              headingId="master-planning"
              frame="min-h-[395px]"
              label={{ title: 'Master Planning', icon: 'Consult' }}
              images={[
                { src: masterPlanning2, alt: 'Render del plan maestro de un parque acuático diseñado por Aquakita', width: 1000, height: 563 },
                { src: masterPlanning1, alt: 'Vista aérea del master planning de un parque acuático', width: 1000, height: 563 },
              ]}
            />
          }
        >
          <Prose>
            <p>
              El Plan Maestro es un estudio que reúne todas las etapas de cada área de un parque acuático, para poder planear su mejor desarrollo.
              Con un plan maestro, podrás visualizar todos los procedimientos de manera subsecuente, permitiéndote desarrollar de la manera correcta
              desde tener el concepto de un proyecto hasta tenerlo funcionando de manera exitosa. Tomando en consideración ingeniería, arquitectura,
              tematización, atracciones y factibilidad del proyecto, ayuda a decidir si realizar inversiones parciales o totales, así como el tiempo
              que el proyecto debe tomar para su puesta en marcha.
            </p>
          </Prose>
        </ServiceRow>
        <div className="mt-[15px] flex flex-col gap-5">
          <Prose>
            <p>
              Si tu mejor opción es crecer poco a poco a través de los años, con el plan maestro cada fase estará perfectamente establecida para que
              el parque pueda empezar operaciones y sea rentable, de modo que futuras fases puedan irse integrando gradualmente sin causar ningún
              problema para los visitantes, y que al final ellos puedan ver el proyecto completo terminado sin ningún inconveniente.
            </p>
          </Prose>
          <SubHeading tone="dark" size="subtitle">
            Este es un servicio que Aquakita recomienda fuertemente para los inversionistas que prefieren empezar su proyecto por etapas,
            considerando cierto presupuesto para su comienzo.
          </SubHeading>
        </div>
      </ServiceSection>

      {/* 3. Diseño */}
      <ServiceSection aria-labelledby="diseno" className="mt-[110px]">
        <ServiceRow
          mediaAlign="self-stretch"
          media={
            <MediaCard
              headingId="diseno"
              frame="fill"
              label={{ title: 'Diseño', icon: 'Idea' }}
              images={[
                square(diseno1, 'Diseño conceptual de atracciones acuáticas de Aquakita'),
                square(diseno2, 'Diseño de toboganes acuáticos por el equipo creativo de Aquakita'),
                square(diseno3, 'Diseño de un parque acuático temático de Aquakita'),
              ]}
            />
          }
        >
          <Prose className="text-ink">
            <p>
              El diseño es el punto de partida en cualquier parque acuático, es por eso que <b>Aquakita </b>se ha concentrado en tener al equipo
              creativo más calificado para este departamento. Cada uno de los diseñadores se enfoca en traer lo mejor de su creatividad y talento
              para este trabajo de manera individual, pero trabajando bajo un mismo objetivo: crear las más divertidas y emocionantes atracciones y
              diseñar los mejores parques acuáticos. Nuestro equipo de diseñadores ha trabajado en una larga lista de proyectos alrededor del mundo,
              logrando conceptualizar cada detalle, desde o más básico y tradicional, hasta el desarrollo de atracciones únicas en el mercado.
            </p>
          </Prose>
        </ServiceRow>
      </ServiceSection>

      {/* 4. Ingeniería */}
      <ServiceSection tone="dark" aria-labelledby="ingenieria">
        <ServiceRow
          className="mt-10"
          mediaClass="w-[40.45%]"
          media={
            <MediaCard
              headingId="ingenieria"
              label={{ title: 'Ingeniería', icon: 'Ruler' }}
              images={[square(ingenieria, 'Ingenieros de Aquakita revisando el diseño estructural de un tobogán')]}
            />
          }
        >
          <Prose>
            <p>
              Uno de los pilares de <b>Aquakita </b>es nuestro departamento de Ingeniería, conformado por un equipo altamente calificado con profundo
              conocimiento en diseño industrial, resistencia de materiales, cálculos estructurales, herrería, sistemas hidráulicos, eléctricos y
              procesos de fabricación. Gracias a la integración de estos campos técnicos y al uso de tecnología de vanguardia, nuestros ingenieros
              garantizan el funcionamiento preciso de cada tobogán, figura y atracción. Esto nos permite maximizar aspectos clave como la variedad,
              capacidad, seguridad y diversión —factores que, en conjunto, dan vida a parques acuáticos exitosos y altamente redituables.
            </p>
          </Prose>
        </ServiceRow>
      </ServiceSection>

      {/* 5. Producción */}
      <ServiceSection aria-labelledby="produccion" className="mt-[110px]">
        <ServiceRow
          className="pt-10"
          media={
            <MediaCard
              headingId="produccion"
              label={{ title: 'Producción', icon: 'Idea' }}
              images={[square(produccion, 'Planta de producción de toboganes de fibra de vidrio de Aquakita')]}
            />
          }
        >
          <Prose className="text-ink">
            <p>
              En <strong>Aquakita</strong> estamos en constante búsqueda de maquinaria, materiales y procesos de Producción de última generación,
              para fabricar únicamente productos de primera calidad, con los cuales construimos los mejores Parques Acuáticos del mercado
              internacional. Para poder lograr este compromiso, en Aquakita tenemos en cuenta dos aspectos muy importantes:
            </p>
          </Prose>
          <SubHeading>Materia prima</SubHeading>
          <Prose className="text-ink">
            <p>
              Gracias a los intercambios comerciales internacionales, hemos podido adquirir los mejores insumos a nivel mundial, logrando con ello
              mayor durabilidad, belleza y resistencia en todos nuestros productos.
            </p>
          </Prose>
        </ServiceRow>
        <div className="mt-10 flex flex-col gap-[18px] pr-[60px] max-lg:pr-0">
          <SubHeading>Maquinaria y Procesos</SubHeading>
          <Prose className="text-ink">
            <p>
              Al igual que en cualquier otro rubro, también en la fabricación clásica de toboganes hay grandes avances tecnológicos que nos permiten
              producirlos con mayor resistencia, mejores acabados y en menor tiempo. Traduciendo todos estos beneficios para nuestros clientes, en
              mayor seguridad, duración y optimización de su presupuesto.
            </p>
          </Prose>
          <Prose className="text-ink">
            <p>RTM:</p>
            <p>
              En años recientes y después de numerosas investigaciones hemos podido adaptar el proceso de RTM (Resin Transfer Molding), como una
              opción de excelencia para la producción de nuestros toboganes. El Proceso de RTM para la fabricación de piezas de plástico reforzado
              con fibra de vidrio, es un moldeo cerrado en donde se hace la inyección
            </p>
            <p>
              de los materiales en las cantidades exactas, a un molde perfectamente calibrado, dando como resultado piezas perfectas con innovadoras
              cualidades, entre las que destacan:
            </p>
            <ul>
              <li>Las dos caras del juego son completamente lisas, dándole una apariencia de belleza única y facilitando su limpieza.</li>
              <li>
                Su espesor es totalmente uniforme en todo el cuerpo de la pieza y por consiguiente, él de todas las piezas que componen un juego.
              </li>
              <li>Las uniones son perfectas, con lo que se facilita su instalación y se disminuye el tiempo de la misma.</li>
              <li>Proceso de fabricación más rápido, con lo que nuestros períodos de entrega son los mejores a nivel internacional.</li>
              <li>Mayor resistencia en su estructura.</li>
              <li>Mayor durabilidad y resistencia a los agentes externos como el sol, el cloro y la corrosión.</li>
              <li>
                Tecnología limpia, reduciendo significativamente el desperdicio de materiales, ayudando con ello a ofrecer mejores precios y a cuidar
                el medio ambiente.
              </li>
            </ul>
            <p>
              Gracias a estos detalles y en conjunto de la mano de obra mexicana, que es considerada como una de las mejores del mundo, nuestros
              toboganes han sido considerados como pioneros en la nueva era de los juegos acuáticos, siendo reconocidos varias veces con premios
              internacionales.
            </p>
          </Prose>
        </div>
      </ServiceSection>

      {/* 6. Construcción */}
      <ServiceSection tone="dark" aria-labelledby="construccion">
        <ServiceRow
          className="mt-10"
          mediaClass="w-[40.45%]"
          media={
            <MediaCard
              headingId="construccion"
              label={{ title: 'Construcción', icon: 'ChartLine' }}
              images={[square(construccion, 'Construcción de la obra civil de un parque acuático por Aquakita')]}
            />
          }
        >
          <Prose>
            <p>
              Otra fase muy importante para los Parques Acuáticos es la <strong>Construcción</strong> de la obra civil, es por ello que en{' '}
              <strong>Aquakita</strong> te ofrecemos este servicio para la elaboración de albercas, ríos, plataformas, tiendas, restaurantes, etc.
              Nuestro personal está capacitado para acudir a cualquier ciudad del mundo o bien coordinar la subcontratación de personal local, según
              sea más conveniente para la construcción de tu proyecto.
            </p>
          </Prose>
        </ServiceRow>
      </ServiceSection>

      {/* 7. Instalación */}
      <ServiceSection aria-labelledby="instalacion" className="mt-[110px]">
        <ServiceRow
          className="pt-10"
          media={
            <MediaCard
              headingId="instalacion"
              label={{ title: 'Instalación', icon: 'ChartLine' }}
              images={[square(instalacion, 'Equipo de Aquakita instalando un tobogán acuático')]}
            />
          }
        >
          <Prose className="text-ink">
            <p>
              Sabemos bien que este es un tema de preocupación para muchos clientes. Una mala instalación puede tener como resultado el mal
              funcionamiento de las atracciones, haciéndolas extremadamente peligrosas para los usuarios finales. Nos tomamos muy enserio este tema y
              por eso, <b>Aquakita </b>ofrece equipos de instalación y supervisores que han desarrollado múltiples habilidades y experiencia a través
              de años de capacitación. Nuestros servicios de instalación son flexibles y personalizados a cada proyecto, ofreciendo 3 diferentes
              esquemas:
            </p>
          </Prose>
          <SubHeading>Instalación total:</SubHeading>
          <Prose className="text-ink">
            <p>
              Incluye servicios de supervisión, toda la mano de obra y todas las herramientas y equipo de ensamblaje necesario para la correcta
              instalación de las atracciones. Este tipo de servicio es ideal para los clientes que no cuentan con experiencia en este campo.
            </p>
          </Prose>
        </ServiceRow>
        <div className="mt-10 flex flex-col gap-[18px] pr-[60px] max-lg:pr-0">
          <SubHeading>Instalación parcial:</SubHeading>
          <Prose className="text-ink">
            <p>
              Incluye los servicios de supervisión y la mano de obra técnica. Este tipo de servicio es recomendado cuando el cliente cuenta con
              ayudantes generales y acceso a equipo de ensilaje.
            </p>
          </Prose>
          <SubHeading>Sólo supervisión:</SubHeading>
          <Prose className="text-ink">
            <p>
              Este servicio incluye consejo técnico y guía a través de toda la instalación. Nosotros enviamos a nuestros mejores supervisores para
              coordinar al equipo de instalación proveído por el cliente.
            </p>
          </Prose>
        </div>
      </ServiceSection>

      {/* 8. Puesta en marcha */}
      <ServiceSection tone="dark" aria-labelledby="puesta-en-marcha">
        <ServiceRow
          className="mt-10"
          mediaClass="w-[40.45%]"
          media={
            <MediaCard
              headingId="puesta-en-marcha"
              label={{ title: 'Puesta en marcha', icon: 'Water' }}
              images={[square(puestaEnMarcha, 'Pruebas de funcionamiento en la puesta en marcha de un parque acuático')]}
            />
          }
        >
          <Prose>
            <p>
              Finalmente, en la puesta en marcha, se realizan pruebas de funcionamiento, inspecciones de seguridad y capacitación del personal,
              asegurando que todas las instalaciones operen correctamente antes de la apertura al público.
            </p>
          </Prose>
        </ServiceRow>
      </ServiceSection>

      {/* 9. Otros servicios */}
      <ServiceSection aria-labelledby="otros" className="mt-[110px]">
        <ServiceRow
          className="pt-10"
          media={
            <MediaCard
              headingId="otros"
              frame="square"
              label={{ title: 'Otros', icon: 'ChartLine' }}
              images={[
                square(tematizacion1, 'Tematización de un parque acuático por Aquakita'),
                square(tematizacion2, 'Escultura temática para parque acuático fabricada por Aquakita'),
                square(tematizacion3, 'Ambientación temática en un parque acuático'),
                square(tematizacion4, 'Decoración temática de atracciones acuáticas de Aquakita'),
              ]}
            />
          }
        >
          <Prose className="text-ink">
            <p>
              El equipo de especialistas en <strong>Tematización</strong> de <strong>Aquakita</strong>, junto con la selección de los materiales
              adecuados, logran transformar los sueños en verdaderas obras de arte, creando ambientes que te trasladaran en el tiempo y en el espacio
              a lugares reales o fantásticos, siempre creando ambientes increíbles para que tu Parque Acuático sea envidiablemente atractivo. La
              Tematización de tu proyecto te ayudará a darle una personalidad única para lograr que la experiencia sea inolvidable y altamente
              recomendable, ya sea que se construya en el Parque completo o en pequeñas zonas que quieras darles un sello distintivo. Nuestra
              experiencia internacional nos ha consolidado como empresa vanguardista en Tematización.
            </p>
          </Prose>
        </ServiceRow>
        <div className="mt-10 flex flex-col gap-[18px] pr-[60px] max-lg:pr-0">
          <SubHeading>Servicios y Equipamiento</SubHeading>
          <Prose className="text-ink">
            <p>
              Para complementar nuestros servicios para ustedes contamos con una gama de productos y servicios para poder satisfacer las necesidades
              de su parque podemos complementar su parque con áreas de descanso y comida. Así mismo contamos con los accesorios para viajar en los
              ríos lentos o albercas de olas como los son las balsas o tapetes que también sirven en los diferentes juegos. También suministramos
              accesorios para mantener limpias las áreas como son botes de basura tematizadas y macetas. Y para las albercas y ríos contamos con el
              servicio de bombas y filtrado.
            </p>
          </Prose>
          <SubHeading>Asesoría</SubHeading>
          <Prose className="text-ink">
            <p>
              <strong>La asesoría es un servicio que consiste en bridar información a una persona real o jurídica</strong>. Médiate la misma se
              busca dar un respaldo en un tema que se conoce con gran detalle, respaldo que tiene una contrapartida en el hecho de garantizar un
              manejo eficiente de una situación determinada.
              <br />
              En Aquakita témenos personal altamente calificado para poder asesorarle en la construcción de un gran parque, escogiendo las
              atracciones más adecuadas a su entorno y así poder brindarle un parque competitivo lleno de juegos que atraigan a los usuarios.
            </p>
          </Prose>
          <SubHeading>Mantenimiento Post-Venta</SubHeading>
          <Prose className="text-ink">
            <p>
              El Departamento de <strong>Mantenimiento Post-Venta</strong>, tiene como objetivos principales, el conservar los juegos en perfecto
              estado manteniendo su belleza inicial, así como su buen funcionamiento, para garantizar la seguridad de los visitantes. Nuestros
              asesores, además de ser entrenados en mantenimiento y supervisión de Parques Acuáticos, están al pendiente de informarte de nuevos
              productos y de sugerirte el momento adecuado en el cual puedes incrementar tus atracciones para continuar vigente en el gusto de tu
              público.
            </p>
          </Prose>
        </div>
      </ServiceSection>

      <ServiceCta />
      <ContactSection />
    </>
  )
}
