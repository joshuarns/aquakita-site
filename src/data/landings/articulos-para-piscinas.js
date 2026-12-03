// /landing-page/articulos-para-piscinas/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/construccion-de-albercas-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/escaleras-02.webp'
import i3 from '@/assets/images/landings/bancas-para-piscinas.webp'
import i4 from '@/assets/images/landings/escaleras-para-piscinas.webp'
import i5 from '@/assets/images/landings/resbaladeros-para-piscinas.webp'
import i6 from '@/assets/images/landings/trampas-de-pelo-02.webp'
import i7 from '@/assets/images/landings/trampolines-para-piscinas.webp'
import i8 from '@/assets/images/landings/accesorios-para-piscinas-01.webp'
import i9 from '@/assets/images/landings/fabricante-de-juegos-mecanicos-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Artículos para piscinas - Aquakita",
    description: "Todo lo que necesitas para mantener y disfrutar tu piscina. En AQUAKITA , ofrecemos una amplia gama de artículos y accesorios para piscinas que…",
    image: "/og/landing-articulos-para-piscinas.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 1400, 788)
      ],
      logo: img(i1, 300, 236),
      title: "Artículos para piscinas",
      html: "<p>Todo lo que necesitas para mantener y disfrutar tu piscina.</p>",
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
      title: "artículos y accesorios para piscinas",
      html: "<p>En <b>AQUAKITA</b>, ofrecemos una amplia gama de artículos y accesorios para piscinas que garantizan limpieza, funcionalidad y diversión. Desde equipos de mantenimiento hasta elementos decorativos, tenemos todo para que tu piscina esté siempre en perfectas condiciones y lista para usarse.</p>",
      image: img(i2, 804, 804),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "Todo lo que necesitas para mantener y disfrutar tu piscina",
      cards: [
        {
          title: "Bancas",
          image: img(i3, 800, 657)
        },
        {
          title: "Escaleras",
          image: img(i4, 225, 225)
        },
        {
          title: "Resbaladeros",
          image: img(i5, 594, 600)
        },
        {
          title: "Trampas de pelo",
          image: img(i6, 804, 804)
        },
        {
          title: "Trampolines",
          image: img(i7, 564, 567)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ Ventajas de nuestros artículos para piscinas",
      items: [
        "Productos de alta calidad y durabilidad",
        "Fácil instalación y uso eficiente",
        "Diseños y materiales resistentes al agua y al sol",
        "Amplio catálogo para mantenimiento y recreación",
        "Compatibles con todo tipo de piscinas",
        "Precios competitivos y asesoría personalizada"
      ],
      image: img(i8, 596, 600),
      mask: "shape-8"
    },
    {
      type: "banner",
      image: img(i9, 1619, 524),
      title: "🏆 Calidad y variedad para cada piscina",
      text: "Con nuestros artículos para piscinas, tu espacio de recreación estará siempre limpio, seguro y atractivo para toda la familia y visitantes.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "📲 Consulta nuestro catálogo y cotiza ahora",
      html: "Dinos qué necesitas para brindarte las mejores opciones a tu medida."
    }
  ]
}
