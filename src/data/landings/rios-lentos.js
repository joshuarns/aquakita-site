// /landing-page/rios-lentos/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/rio-lento-baxal-ja-merida-1-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/rios-lentos-principal-aquakita.webp'
import i3 from '@/assets/images/landings/rio-lento-baxal-ja-merida.webp'
import i4 from '@/assets/images/landings/rio-lento-mayan-palace.webp'
import i5 from '@/assets/images/landings/rio-lento-parque-el-agua.webp'
import i6 from '@/assets/images/landings/rio-lento-baxal-ja-merida-1.webp'
import i7 from '@/assets/images/landings/rios-lentos-aquakita-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Ríos Lentos - Aquakita",
    description: "La Experiencia de Relajación Que Aumenta el Tiempo de Permanencia Los ríos lentos son una de las atracciones más atractivas y versátiles dentro de un…",
    image: "/og/landing-rios-lentos.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 600, 400)
      ],
      logo: img(i1, 300, 236),
      title: "Ríos Lentos para Parques Acuáticos",
      html: "<p>La Experiencia de Relajación Que Aumenta el Tiempo de Permanencia</p>",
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
      layout: "stacked",
      title: "Aumenta la Experiencia y Permanencia en Tu Parque Acuático con un río lento",
      html: "<p>Los<b> ríos lentos</b> son una de las atracciones más atractivas y versátiles dentro de un parque acuático.<br/>Diseñados para ofrecer un recorrido relajante sobre el agua, permiten a los visitantes disfrutar del entorno mientras flotan suavemente a lo largo de un circuito continuo.</p><p>En <b>Aquakita</b>, diseñamos y fabricamos <b>ríos lentos</b> que combinan estética, ingeniería y experiencia de usuario para convertir tu proyecto en un espacio altamente rentable y memorable.</p>",
      image: img(i2, 800, 600),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "Tipos de Ríos Lentos",
      cards: [
        {
          title: "Río Lento Tradicional",
          text: "Recorrido suave y continuo ideal para relajación total.",
          image: img(i3, 600, 400)
        },
        {
          title: "Río Lento Tematizado",
          text: "Integrado con elementos visuales como rocas, cascadas, vegetación y estructuras decorativas.",
          image: img(i4, 600, 400)
        },
        {
          title: "Río Lento Interactivo",
          text: "Incluye chorros de agua, juegos y elementos dinámicos para mayor entretenimiento.",
          image: img(i5, 600, 400)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ Características de Nuestros Ríos Lentos",
      items: [
        "Corriente continua controlada y uniforme.",
        "Sistemas de bombeo de alta eficiencia.",
        "Diseño personalizado según espacio y temática.",
        "Profundidad segura y accesibilidad total.",
        "Integración con tematización y paisajismo.",
        "Operación eficiente y bajo mantenimiento."
      ],
      image: img(i6, 600, 400),
      mask: "shape-1"
    },
    {
      type: "banner",
      image: img(i7, 800, 600),
      title: "Convierte Tu Parque en un Espacio Completo con un Río Lento",
      text: "Un río lento es el elemento que equilibra la adrenalina con la relajación, logrando que tu parque sea atractivo para todos los públicos.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "📲 ¿Quieres integrar una experiencia relajante y altamente rentable en tu parque?",
      html: "👉 Contáctanos y recibe asesoría especializada para desarrollar tu río lento a la medida."
    }
  ]
}
