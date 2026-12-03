// /landing-page/productos-de-fibra-de-vidrio/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/macetas-06-hero.webp'
import i1 from '@/assets/images/landings/tanques-fibra-03-hero.webp'
import i2 from '@/assets/images/landings/botes-04-hero.webp'
import i3 from '@/assets/images/landings/mesas-03-hero.webp'
import i4 from '@/assets/images/landings/logo-aquakita-header.webp'
import i5 from '@/assets/images/landings/macetas-01.webp'
import i6 from '@/assets/images/landings/tematizacion-04.webp'
import i7 from '@/assets/images/landings/botes-06.webp'
import i8 from '@/assets/images/landings/cofres-camiones.webp'
import i9 from '@/assets/images/landings/tanques-de-fibra-de-vidrio-para-albercas.webp'
import i10 from '@/assets/images/landings/mesas-04.webp'
import i11 from '@/assets/images/landings/botes-10.webp'
import i12 from '@/assets/images/landings/mobiliario-en-fibra-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Productos de Fibra de Vidrio - Aquakita",
    description: "Diseño resistente, versátil y duradero para múltiples industrias En AQUAKITA somos especialistas en la fabricación de productos en fibra de vidrio…",
    image: "/og/landing-productos-de-fibra-de-vidrio.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 487, 367),
        img(i1, 330, 250),
        img(i2, 377, 335),
        img(i3, 330, 250)
      ],
      logo: img(i4, 300, 236),
      title: "Productos de Fibra de Vidrio",
      html: "<p>Diseño resistente, versátil y duradero para múltiples industrias</p>",
      buttons: [
        {
          label: "CONTÁCTANOS"
        },
        {
          label: "¿TIENES ALGUNA DUDA?"
        }
      ],
      form: {
        card: false
      },
      align: "start"
    },
    {
      type: "split",
      layout: "stacked",
      title: "Producto duradero y de mínimo mantenimiento",
      html: "<p>En <strong>AQUAKITA</strong> somos especialistas en la fabricación de productos en fibra de vidrio, ofreciendo soluciones funcionales, resistentes y personalizables para parques acuáticos, espacios públicos, sector automotriz, comercial, urbano y recreativo.</p>",
      image: img(i5, 376, 407),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "Nuestros productos en Fibra de Vidrio",
      cards: [
        {
          title: "Elementos temáticos y decorativo",
          image: img(i6, 1008, 964)
        },
        {
          title: "Botes de basura de fibra de vidrio",
          image: img(i7, 345, 347)
        },
        {
          title: "Macetas decorativas",
          image: img(i5, 376, 407)
        },
        {
          title: "Piezas para el sector automotriz",
          image: img(i8, 740, 642)
        },
        {
          title: "Tanques de almacenamiento",
          image: img(i9, 1400, 1050)
        },
        {
          title: "Mobiliario urbano y recreativo",
          image: img(i10, 330, 250)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ Ventajas de la fibra de vidrio",
      items: [
        "Alta resistencia a impactos, corrosión, humedad y rayos UV",
        "Ligeros y fáciles de transportar e instalar",
        "Bajo mantenimiento y gran durabilidad",
        "Compatibles con ambientes exteriores e interiores",
        "Amplia variedad de acabados, formas y colores",
        "Fabricación personalizada según planos, medidas o necesidades del cliente"
      ],
      image: img(i11, 373, 321),
      mask: "shape-8"
    },
    {
      type: "banner",
      image: img(i12, 1640, 925),
      title: "🏆 Fabricación con calidad premium",
      text: "Nuestras macetas no solo son decorativas: Combinan diseño moderno, materiales resistentes y acabados elegantes para adaptarse a cualquier entorno.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "📲 Cotiza tu proyecto en fibra de vidrio con AQUAKITA",
      html: "<p>Fabricamos lo que necesitas, con la calidad y resistencia que tu proyecto merece.</p>"
    }
  ]
}
