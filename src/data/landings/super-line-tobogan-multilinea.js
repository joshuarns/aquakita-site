// /landing-page/super-line-tobogan-multilinea/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/super-line-1-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/super-line-2.webp'
import i3 from '@/assets/images/landings/super-line-3.webp'
import i4 from '@/assets/images/landings/super-line-6.webp'
import i5 from '@/assets/images/landings/super-line-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Super Line | Tobogán Multilínea para Carreras | AQUAKITA",
    description: "Descubre Super Line de AQUAKITA, el tobogán multilínea para carreras emocionantes. Carriles personalizables de alta capacidad para parques.",
    image: "/og/landing-super-line-tobogan-multilinea.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 1280, 852)
      ],
      logo: img(i1, 300, 236),
      title: "Super Line: Tobogán Multilínea para Carreras de Alta Velocidad",
      html: "<p>La Atracción que Convierte Cada Descenso en una Competencia Inolvidable</p>",
      buttons: [
        {
          label: "CONTÁCTANOS"
        },
        {
          label: "¿TIENES ALGUNA DUDA?"
        }
      ]
    },
    {
      type: "split",
      layout: "columns",
      title: "¿Qué es Super Line?",
      html: "<p>Super Line es una atracción de múltiples carriles que permite a los usuarios deslizarse simultáneamente utilizando tapetes especiales diseñados para maximizar la velocidad y la seguridad durante el recorrido.</p><p>La experiencia de competir lado a lado convierte cada descenso en un reto emocionante que invita a los visitantes a repetir una y otra vez.</p>",
      image: img(i2, 1280, 852),
      mask: "shape-8"
    },
    {
      type: "split",
      layout: "columns",
      title: "Una Experiencia de Competencia que Atrae Más Visitantes",
      html: "<p>Los usuarios buscan experiencias dinámicas e interactivas. Super Line transforma un simple descenso en una carrera donde la emoción comienza desde la salida y termina al cruzar la meta.</p><p><strong>Beneficios para los visitantes</strong></p><ul><li>Competencias entre amigos y familiares.</li><li>Experiencia emocionante y repetible.</li><li>Sensación de velocidad y adrenalina.</li><li>Diversión para diferentes edades.</li><li>Interacción social y entretenimiento grupal.</li></ul>",
      image: img(i3, 1280, 852),
      mask: "shape-8",
      reverse: true
    },
    {
      type: "split",
      layout: "columns",
      title: "Mayor Capacidad y Rotación de Usuarios",
      html: "<p><b>Super Line</b> está diseñado para recibir un gran volumen de visitantes durante toda la jornada.</p><p>Gracias a su configuración multilínea, permite que varios usuarios participen simultáneamente, reduciendo tiempos de espera y mejorando la experiencia general dentro del parque o centro recreativo.</p><p>Esta característica lo convierte en una excelente inversión para proyectos que buscan maximizar la rentabilidad de sus atracciones.</p>",
      image: img(i4, 1280, 852),
      mask: "shape-1"
    },
    {
      type: "banner",
      image: img(i5, 1920, 1080),
      title: "Lleva la Competencia al Siguiente Nivel",
      text: "Si buscas una atracción que combine velocidad, emoción y una alta capacidad operativa, Super Line es la solución ideal para tu proyecto.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "Solicita Tu Cotización",
      html: "<p>Nuestro equipo está listo para ayudarte a desarrollar un proyecto Super Line totalmente personalizado para tu parque o centro de entretenimiento.</p>"
    },
    {
      type: "faq",
      title: "Preguntas Frecuentes",
      items: [
        {
          q: "¿Qué es Super Line?",
          a: "<p>Super Line es un tobogán multilínea que permite a varios usuarios competir simultáneamente durante el descenso utilizando tapetes especiales.</p>"
        },
        {
          q: "¿Cuántos carriles puede tener un Super Line?",
          a: "<p>El número de carriles puede personalizarse según las necesidades y dimensiones de cada proyecto.</p>"
        },
        {
          q: "¿Para qué tipo de instalaciones es recomendable?",
          a: "<p>Es ideal para parques acuáticos, parques recreativos, centros turísticos y espacios de entretenimiento.</p>"
        },
        {
          q: "¿Super Line es seguro?",
          a: "<p>Sí. Está diseñado bajo estrictos estándares de fabricación para ofrecer una experiencia segura y confiable.</p>"
        }
      ]
    }
  ]
}
