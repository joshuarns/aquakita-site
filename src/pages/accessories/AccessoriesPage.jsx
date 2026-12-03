import Seo from '@/components/seo/Seo'
import ContactSection from '@/components/sections/ContactSection'
import Prose from '@/components/services/Prose'
import CategoryGallery from '@/components/sections/CategoryGallery'
import ServiceCta from '@/components/services/ServiceCta'
import ServiceHero from '@/components/services/ServiceHero'
import { PairGallery } from '@/components/ui/MasonryGallery'
import { gallery } from '@/data/accessories'
import { breadcrumbSchema, organizationSchema } from '@/lib/structuredData'
import { SITE_URL } from '@/data/site'
import hero from '@/assets/images/accessories/hero.webp'

const PATH = '/accesorios/'
const TITLE = 'Accesorios, figuras temáticas y equipos hidráulicos - AQUAKITA'
const DESCRIPTION =
  'Descubre en AQUAKITA accesorios, figuras temáticas y equipos hidráulicos de calidad para aventuras acuáticas únicas. ¡Sumérgete ahora!'

/** Lifeguard / pool products shown as small two-photo cards. */
const lifeguardProducts = [
  { title: 'Camillas', group: 'camillas', label: 'Camilla de rescate' },
  { title: 'Chalecos', group: 'chalecos', label: 'Chaleco salvavidas' },
  { title: 'Inmobilizador', group: 'inmovilizador', label: 'Inmovilizador de cabeza' },
  { title: 'Porta Extinguidor', group: 'porta-extinguidor', label: 'Porta extinguidor' },
  { title: 'Porta Vidas', group: 'porta-vidas', label: 'Porta vidas de rescate' },
  { title: 'Protector de Salvavidas', group: 'protector-salvavidas', label: 'Protector de salvavidas' },
  { title: 'Salvavidas', group: 'salvavidas', label: 'Salvavidas' },
  { title: 'Sillas', group: 'sillas', label: 'Silla de salvavidas' },
  { title: 'Sombrilla para Salvavidas', group: 'sombrilla-salvavidas', label: 'Sombrilla para salvavidas' },
  { title: 'Salvavidas', group: 'torre-salvavidas', label: 'Torre de salvavidas' },
  { title: 'Sillas', group: 'tubo-rescate', label: 'Tubo de rescate salvavidas' },
]

const poolProducts = [
  { title: 'Caja de Equipos', group: 'caja-equipos', label: 'Caja de equipos para alberca' },
  { title: 'Caja de Valvulas', group: 'caja-valvulas', label: 'Caja de válvulas para alberca' },
  { title: 'Canal Perimetral', group: 'canal-perimetral', label: 'Canal perimetral para alberca' },
  { title: 'Cisterna', group: 'cisterna', label: 'Cisterna para alberca' },
  { title: 'Coples Estancamiento', group: 'coples-estancamiento', label: 'Coples de estancamiento' },
  { title: 'Escaleras', group: 'escaleras', label: 'Escalera para alberca' },
  { title: 'Storage Box', group: 'storage-box', label: 'Storage box para alberca' },
  { title: 'Tanques Colectores', group: 'tanques-colectores', label: 'Tanque colector' },
  { title: 'Trampas de pelo', group: 'trampas-de-pelo', label: 'Trampa de pelo para bomba' },
]

/** Grid of product cards (title + two photos). */
function ProductGrid({ products }) {
  return (
    <div className="mb-[110px] px-[15px] max-md:mb-[72px]">
      <ul className="container-boxed grid grid-cols-3 gap-y-[110px] max-lg:grid-cols-2 max-lg:gap-y-16 max-md:grid-cols-1 max-md:gap-y-12">
        {products.map((product) => (
          <li key={product.group}>
            <h3 className="mb-[42px] text-card font-bold text-primary max-md:mb-6">{product.title}</h3>
            <PairGallery images={gallery(product.group, product.label)} className="px-[25px] pt-[10px] max-md:px-0" />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function AccessoriesPage() {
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
            about: { '@id': `${SITE_URL}/#organization` },
          },
          breadcrumbSchema([{ name: 'Accesorios', path: PATH }]),
          organizationSchema,
        ]}
      />

      <ServiceHero title="Accesorios para Parques Acuáticos: Funcionalidad, Seguridad y Diseño" image={hero} />

      {/* Intro */}
      <section aria-label="Introducción" className="mt-[130px] mb-[50px] px-[15px] max-md:mt-[90px]">
        <div className="container-boxed pt-[15px] pr-[15px] pb-[15px] pl-[35px] text-center max-md:px-0">
          <Prose className="text-ink">
            <p>
              En <strong>AQUAKITA</strong>, nuestro compromiso no solo es ofrecerte las mejores atracciones acuáticas, sino también
              proporcionarte una línea completa de <strong>accesorios y complementos</strong> que mejoran la seguridad, la imagen y la experiencia
              de tus visitantes.
            </p>
            <p>
              Desde <strong>tematización y mobiliario hasta equipos hidráulicos y de filtración</strong>, contamos con soluciones diseñadas para
              elevar la calidad y funcionalidad de cualquier parque acuático.
            </p>
          </Prose>
        </div>
      </section>

      <CategoryGallery id="tematizacion" title="Tematización: Transforma tu Parque en un Mundo de Fantasía" images={gallery('tematizacion', 'Figura temática para parque acuático de Aquakita')}>
        <p>La tematización es una de las claves para crear un ambiente único y envolvente en tu parque acuático.</p>
        <p>
          🏝 <strong>Ambientes personalizados</strong> – Desde selvas tropicales hasta mundos de fantasía.
          <br />
          🎨 <strong>Materiales de alta calidad</strong> – Resistencia al agua, sol y uso constante.
          <br />
          🌊 <strong>Integración con atracciones</strong> – Diseños que complementan la experiencia del visitante
        </p>
        <p>
          Nuestro equipo especializado en tematización diseña y crea <strong>figuras, escenarios y decoraciones</strong> para que tu parque se
          convierta en una verdadera obra de arte.
        </p>
      </CategoryGallery>

      <CategoryGallery id="macetas" title="Macetas y Botes de Basura: Espacios Más Limpios y Agradables" images={gallery('macetas-botes', 'Maceta o bote de basura temático para parque acuático')}>
        <p>Sabemos la importancia de la estética y la limpieza en cualquier parque acuático. Por ello, ofrecemos una línea completa de:</p>
        <p>
          🪴 <strong>Macetas decorativas</strong> – Dale un toque natural y fresco a tu parque.
          <br />
          🗑 <strong>Botes de basura resistentes</strong> – Diseños funcionales que mantienen el espacio limpio.
        </p>
        <p>
          Estos elementos <strong>no solo mejoran la imagen del parque, sino que también contribuyen a la comodidad y satisfacción de los visitantes.</strong>
        </p>
      </CategoryGallery>

      <CategoryGallery id="mobiliario" title="Mobiliario: Comodidad para el Descanso y la Relajación" images={gallery('mobiliario', 'Mobiliario para parque acuático: camastros, mesas y sombrillas')}>
        <p>Para ofrecer una experiencia completa, los parques acuáticos necesitan zonas de descanso bien equipadas.</p>
        <p>
          🪑 <strong>Mesas y bancos</strong> – Ideales para áreas de picnic y zonas de descanso.
          <br />
          ☂️ <strong>Sombrillas de fibra de vidrio</strong> – Protección contra el sol con diseños modernos.
          <br />
          🛏 <strong>Camastros resistentes</strong> – Perfectos para hoteles, resorts y zonas VIP.
        </p>
        <p>
          Estos accesorios brindan <strong>mayor comodidad a los visitantes y potencian la rentabilidad del parque</strong> al incentivar la
          permanencia y el consumo en el lugar.
        </p>
      </CategoryGallery>

      <CategoryGallery id="lanchas" title="Lanchas y Colchonetas: Diversión Garantizada en el Agua" images={gallery('lanchas', 'Lancha o colchoneta para toboganes y ríos lentos')}>
        <p>Los juegos y atracciones acuáticas se complementan con equipos flotantes de alta calidad.</p>
        <p>
          🎈 <strong>Balsas en tamaños estándar</strong> – Adaptadas a distintos tipos de toboganes y ríos.
          <br />
          🛶 <strong>Colchonetas y flotadores</strong> – Diseñadas para seguridad y durabilidad.
        </p>
        <p>
          En <strong>AQUAKITA</strong>, te garantizamos productos de <strong>primera calidad y alta resistencia</strong>, siempre buscando la mejor
          opción para tu parque.
        </p>
      </CategoryGallery>

      <CategoryGallery id="salvamento" title="Accesorios de Salvamento: Seguridad que protege y previene">
        <p>
          En <b>Aquakita</b>, la seguridad es nuestra prioridad. Por eso, contamos con una línea especializada de accesorios de salvamento
          diseñados para brindar protección en piscinas, parques acuáticos y espacios recreativos.
        </p>
      </CategoryGallery>
      <ProductGrid products={lifeguardProducts} />

      <CategoryGallery id="albercas" title="Accesorios para Albercas">
        <p>
          En <b>Aquakita</b>, la diversión y el confort van de la mano. Por eso, ofrecemos una línea especializada de accesorios para albercas,
          diseñados para mejorar la experiencia en espacios recreativos, hoteles y parques acuáticos.
        </p>
      </CategoryGallery>
      <ProductGrid products={poolProducts} />

      <CategoryGallery id="bombas" title="Bombas y Equipos de Filtrado: Mantén tu Parque en Perfectas Condiciones" images={gallery('bombas-filtrado', 'Bomba o equipo de filtrado para parque acuático')}>
        <p>El correcto funcionamiento de un parque acuático depende en gran medida de su sistema hidráulico.</p>
        <p>
          🔹 <strong>Bombas de alto rendimiento</strong> – Garantizan el flujo de agua constante en toboganes y atracciones.
          <br />
          🔹 <strong>Sistemas de filtración avanzados</strong> – Mantienen el agua limpia y cristalina.
          <br />
          🔹 <strong>Equipos de fácil mantenimiento</strong> – Duraderos y eficientes para un parque sin interrupciones.
        </p>
        <p>
          Nuestro equipo de expertos te asesora para que elijas el sistema más eficiente y adecuado para{' '}
          <strong>maximizar la operatividad y reducir costos de mantenimiento.</strong>
        </p>
      </CategoryGallery>

      <ServiceCta
        title="Eleva la Experiencia de tu Parque con los Mejores Accesorios"
        description="En AQUAKITA, tenemos todo lo que necesitas para que tu parque acuático sea más atractivo, funcional y seguro."
      />
      <ContactSection />
    </>
  )
}
