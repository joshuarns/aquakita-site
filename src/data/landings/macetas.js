// /landing-page/macetas/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/aquakita-macetas-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/macetas-01.webp'
import i3 from '@/assets/images/landings/macetas-02.webp'
import i4 from '@/assets/images/landings/macetas-03.webp'
import i5 from '@/assets/images/landings/macetas-04.webp'
import i6 from '@/assets/images/landings/macetas-05.webp'
import i7 from '@/assets/images/landings/macetas-06.webp'
import i8 from '@/assets/images/landings/macetas-07.webp'
import i9 from '@/assets/images/landings/macetas-08.webp'
import i10 from '@/assets/images/landings/133169-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Macetas - Aquakita",
    description: "Estilo, resistencia y diseño para interiores y exteriores En AQUAKITA fabricamos y comercializamos macetas de fibra de vidrio con diseño moderno…",
    image: "/og/landing-macetas.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 874, 773)
      ],
      logo: img(i1, 300, 236),
      title: "Macetas de Fibra de Vidrio",
      html: "<p>Estilo, resistencia y diseño para interiores y exteriores</p>",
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
      title: "Producto duradero y de mínimo mantenimiento",
      html: "<p>En <strong>AQUAKITA</strong> fabricamos y comercializamos macetas de fibra de vidrio con diseño moderno, acabados premium y alta durabilidad.<br/>Ideales para hogares, oficinas, hoteles, centros comerciales, espacios públicos y proyectos arquitectónicos que buscan un toque decorativo de calidad y bajo mantenimiento</p>",
      image: img(i2, 376, 407),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "Macetas de Fibra de Vidrio",
      cards: [
        {
          title: "Macetas altas, anchas",
          image: img(i3, 398, 375)
        },
        {
          title: "Tipo cubo, cono o base estrecha",
          image: img(i4, 377, 408)
        },
        {
          title: "tipo cubo, cono o base estrecha",
          image: img(i5, 346, 346)
        },
        {
          title: "Cilíndricas, cuadradas, rectangulares, tipo bola y estilo minimalista",
          image: img(i6, 330, 401)
        },
        {
          title: "Colores neutros, vibrantes, metálicos o personalizados",
          image: img(i7, 487, 367)
        },
        {
          title: "Opciones para plantas pequeñas, medianas y grandes",
          image: img(i8, 245, 247)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ Ventajas de nuestras macetas",
      items: [
        "Ligeras y fáciles de mover e instala",
        "Resistentes a la intemperie, humedad y rayos UV",
        "No se agrietan, no se oxidan y no se deforman",
        "Disponibles en múltiples formas, tamaños y colores",
        "Ideales para interior y exterior",
        "Diseños elegantes y personalizables para todo tipo de espacio"
      ],
      image: img(i9, 480, 358),
      mask: "shape-8"
    },
    {
      type: "banner",
      image: img(i10, 1000, 667),
      title: "🏆 Fabricación con calidad premium",
      text: "Nuestras macetas no solo son decorativas: Combinan diseño moderno, materiales resistentes y acabados elegantes para adaptarse a cualquier entorno.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "📲 Cotiza tus macetas ahora",
      html: "<p>Te ayudamos a elegir las macetas ideales para tu proyecto o espacio.</p>"
    }
  ]
}
