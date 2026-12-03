// /landing-page/tanques-de-fibra/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/tanques-de-fibra-de-vidrio-para-albercas-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/tanques-fibra-vidrio-scaled.webp'
import i3 from '@/assets/images/landings/3.webp'
import i4 from '@/assets/images/landings/2.webp'
import i5 from '@/assets/images/landings/tanques-fibra-03.webp'
import i6 from '@/assets/images/landings/1.webp'
import i7 from '@/assets/images/landings/tanques-fibra-05.webp'
import i8 from '@/assets/images/landings/tanques-de-fibra-de-vidrio-para-albercas.webp'
import i9 from '@/assets/images/landings/tanques-fibra-vidrio-scaled-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Tanques de fibra - Aquakita",
    description: "Almacenamiento seguro, resistente y libre de corrosión En AQUAKITA , fabricamos y suministramos tanques de fibra de vidrio de alta resistencia, ideales…",
    image: "/og/landing-tanques-de-fibra.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 1920, 1440)
      ],
      logo: img(i1, 300, 236),
      title: "Tanques de Fibra de Vidrio",
      html: "<p>Almacenamiento seguro, resistente y libre de corrosión</p>",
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
      title: "somos fabricantes de tanques de fibra de vidrio",
      html: "<p>En <b>AQUAKITA</b>, fabricamos y suministramos tanques de fibra de vidrio de alta resistencia, ideales para el almacenamiento de agua, químicos, soluciones salinas, aguas residuales y más.</p><p>Nuestros tanques están diseñados para ofrecer una larga vida útil, bajo mantenimiento y alta resistencia a ambientes agresivos, siendo una solución confiable para industrias, hoteles, plantas de tratamiento, parques acuáticos, agricultura y más.</p>",
      image: img(i2, 1400, 1050),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "Tanques de Fibra de Vidrio",
      cards: [
        {
          title: "Sector Industrial",
          image: img(i3, 330, 250)
        },
        {
          title: "Comercial",
          image: img(i4, 330, 250)
        },
        {
          title: "Sector Municipal",
          image: img(i5, 330, 250)
        },
        {
          title: "Sector Agrícola",
          image: img(i6, 330, 250)
        },
        {
          title: "Sector Recreativo",
          image: img(i7, 330, 250)
        },
        {
          title: "Sector Residencial",
          image: img(i8, 1400, 1050)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ ¿Por qué elegir tanques de fibra de vidrio?",
      items: [
        "No se oxidan ni se corroen como los metálicos",
        "Alta resistencia química y mecánica",
        "Ligeros y fáciles de instalar",
        "Personalizables en capacidad, forma y accesorios",
        "Compatibles con agua potable y sustancias químicas",
        "Mantenimiento mínimo y mayor durabilidad"
      ],
      image: img(i8, 1400, 1050),
      mask: "shape-8"
    },
    {
      type: "banner",
      image: img(i9, 1920, 1440),
      title: "🏆 Calidad que dura años",
      text: "Nuestros tanques están diseñados bajo estándares industriales y normas de calidad, asegurando que tu inversión sea segura, eficiente y de larga duración.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "📲 Cotiza tu tanque hoy mismo",
      html: "Más ligeros que el acero, más resistentes que el plástico."
    }
  ]
}
