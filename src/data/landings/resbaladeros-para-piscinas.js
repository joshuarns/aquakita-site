// /landing-page/resbaladeros-para-piscinas/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/figuras-resbaladero-banner-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/pescadito-resbaladero-2.webp'
import i3 from '@/assets/images/landings/figuras-resbaladero-31.webp'
import i4 from '@/assets/images/landings/ballena-resbaladero-1.webp'
import i5 from '@/assets/images/landings/elefante-resbaladero-2.webp'
import i6 from '@/assets/images/landings/figuras-y-resbaladeros-aquakita-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Resbaladeros Para Piscinas - Aquakita",
    description: "Diversión Segura Para Todas Las Edades Los resbaladeros para piscinas son una excelente opción para agregar valor y diversión en parques acuáticos…",
    image: "/og/landing-resbaladeros-para-piscinas.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 1900, 600)
      ],
      logo: img(i1, 300, 236),
      title: "Resbaladeros Para Piscinas",
      html: "<p>Diversión Segura Para Todas Las Edades</p>",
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
      title: "Atracciones que Hacen tu Piscina Más Atractiva",
      html: "<p>Los resbaladeros para piscinas son una excelente opción para agregar valor y diversión en parques acuáticos, hoteles y desarrollos residenciales.</p><p>En Aquakita diseñamos resbaladeros que combinan seguridad, diseño y entretenimiento, creando espacios más atractivos que invitan a los usuarios a disfrutar y permanecer más tiempo.</p>",
      image: img(i2, 600, 400),
      mask: "shape-4"
    },
    {
      type: "cards",
      title: "Tipos de Resbaladeros para Piscinas",
      cards: [
        {
          title: "Resbaladeros infantiles: seguridad y diversión",
          text: "Diseñados para los más pequeños, con recorridos suaves, alturas adecuadas y materiales seguros que garantizan una experiencia confiable.",
          image: img(i3, 600, 400)
        },
        {
          title: "Resbaladeros temáticos: diseño que destaca",
          text: "Opciones con formas y colores llamativos que aportan identidad al espacio y hacen más atractiva el área de piscina.",
          image: img(i4, 600, 400)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ Características de los Resbaladeros",
      items: [
        "Diseños seguros y funcionales",
        "Materiales resistentes al agua y uso continuo",
        "Opciones para diferentes edades",
        "Integración con áreas temáticas",
        "Fácil mantenimiento y operación",
        "Alta durabilidad en exteriores"
      ],
      image: img(i5, 600, 400),
      mask: "shape-1"
    },
    {
      type: "banner",
      image: img(i6, 800, 600),
      title: "Haz crecer tu proyecto con resbaladeros para piscinas",
      text: "Los resbaladeros son una inversión ideal para parques acuáticos, hoteles y desarrollos que buscan mejorar la experiencia, atraer más usuarios y diferenciar su espacio.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "Solicita Tu Proyecto Personalizado",
      html: "<p>¿Listo para integrar una de las atracciones más rentables del mercado?</p><p>👉 Contáctanos hoy y recibe asesoría especializada para desarrollar tu alberca de olas ideal.</p>"
    }
  ]
}
