// /landing-page/botes/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/aquakita-botes-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/botes-02.webp'
import i3 from '@/assets/images/landings/botes-03.webp'
import i4 from '@/assets/images/landings/botes-06.webp'
import i5 from '@/assets/images/landings/botes-07.webp'
import i6 from '@/assets/images/landings/botes-09.webp'
import i7 from '@/assets/images/landings/botes-10.webp'
import i8 from '@/assets/images/landings/botes-11.webp'
import i9 from '@/assets/images/landings/botes-04.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Botes - Aquakita",
    description: "Resistencia, funcionalidad y diseño para espacios limpios y ordenados En AQUAKITA fabricamos botes de basura de fibra de vidrio pensados para resistir…",
    image: "/og/landing-botes.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 1411, 1202)
      ],
      logo: img(i1, 300, 236),
      title: "Botes de Basura de Fibra de Vidrio",
      html: "<p>Resistencia, funcionalidad y diseño para espacios limpios y ordenados</p>",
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
      title: "Diseño ergonómico y funcional para fácil vaciado",
      html: "<p>En <strong>AQUAKITA</strong> fabricamos botes de basura de fibra de vidrio pensados para resistir el uso rudo, el clima y el paso del tiempo, sin perder su apariencia ni funcionalidad.<br/>Ideales para parques, áreas públicas, centros recreativos, escuelas, hoteles, plazas comerciales y espacios urbanos que requieren soluciones de recolección duraderas y estéticas.</p>",
      image: img(i2, 410, 407),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "Tipos de botes de fibra de vidrio",
      cards: [
        {
          title: "Botes cilíndricos, cuadrados y tipo cónico",
          image: img(i3, 427, 355)
        },
        {
          title: "Todo tipo de diseños, modernos, industriales, etc",
          image: img(i4, 345, 347)
        },
        {
          title: "Capacidades desde 30 hasta 120 litros o más",
          image: img(i5, 361, 340)
        },
        {
          title: "Con tapa abatible, ranura, domo o apertura lateral",
          image: img(i6, 333, 358)
        },
        {
          title: "Con o sin pedal, soporte interno para bolsa o contenedor",
          image: img(i7, 373, 321)
        },
        {
          title: "Personalizados con logotipo, color institucional o íconos de reciclaje",
          image: img(i8, 492, 326)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ Ventajas de nuestros botes de basura",
      items: [
        "Material anticorrosivo y resistente a impactos",
        "Ideales para uso exterior e interior",
        "No se oxidan, agrietan ni deforman",
        "Fáciles de limpiar y de bajo mantenimiento",
        "Diseños personalizables en color, forma y capacidad",
        "Preparados para sistemas de separación o recolección selectiva"
      ],
      image: img(i9, 377, 335),
      mask: "shape-8"
    },
    {
      type: "banner",
      image: img(i0, 1411, 1202),
      title: "🏆 Limpieza con imagen profesional",
      text: "Nuestros botes de basura no solo cumplen una función operativa, también aportan orden, estética y durabilidad a cualquier entorno.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "📲 Cotiza tus botes de basura personalizados",
      html: "<p>Cuéntanos el diseño, capacidad o color que necesitas y te brindamos la mejor solución.</p>"
    }
  ]
}
