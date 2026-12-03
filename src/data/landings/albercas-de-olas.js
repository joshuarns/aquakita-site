// /landing-page/albercas-de-olas/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/olas-avnetura-amazonica-1-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/albercas-de-surf3.webp'
import i3 from '@/assets/images/landings/olas-marina-parc-1.webp'
import i4 from '@/assets/images/landings/olas-mundo-a-2.webp'
import i5 from '@/assets/images/landings/olas-avnetura-amazonica-2.webp'
import i6 from '@/assets/images/landings/tematizacion-10-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Albercas de Olas - Aquakita",
    description: "Tecnología Avanzada para Recrear el Océano en Cualquier Parque Acuático Las albercas de olas son una de las atracciones más icónicas y rentables dentro…",
    image: "/og/landing-albercas-de-olas.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 600, 400)
      ],
      logo: img(i1, 300, 236),
      title: "Alberca de Olas para Parques Acuáticos",
      html: "<p>Tecnología Avanzada para Recrear el Océano en Cualquier Parque Acuático</p>",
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
      title: "La Atracción Que Convierte Tu Proyecto en un Destino Inolvidable",
      html: "<p>Las <strong>albercas de olas</strong> son una de las atracciones más icónicas y rentables dentro de un parque acuático. Su capacidad para simular el movimiento del mar permite ofrecer una experiencia única, emocionante y accesible para todas las edades.</p><p>En <strong>Aquakita</strong>, diseñamos y fabricamos albercas de olas personalizadas, combinando tecnología avanzada, seguridad y diseño estratégico para maximizar la atracción de visitantes y la rentabilidad de tu proyecto.</p>",
      image: img(i2, 800, 600),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "Tipos de Albercas de Olas",
      cards: [
        {
          title: "Alberca de Olas Sencilla",
          text: "Ideal para espacios compactos, con olas suaves que simulan un día de playa.",
          image: img(i3, 600, 400)
        },
        {
          title: "Alberca de Olas Doble",
          text: "Mayor capacidad y entretenimiento continuo, permitiendo más usuarios al mismo tiempo.",
          image: img(i4, 600, 400)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ Características de Nuestras Albercas de Olas",
      items: [
        "Olas personalizables en altura e intensidad.",
        "Tecnología avanzada de generación de olas.",
        "Diseño modular adaptable a cualquier espacio.",
        "Seguridad con profundidad progresiva.",
        "Materiales de alta resistencia y larga vida útil.",
        "Bajo mantenimiento y alta durabilidad."
      ],
      image: img(i5, 600, 400),
      mask: "shape-1"
    },
    {
      type: "banner",
      image: img(i6, 1809, 1388),
      title: "Haz Crecer Tu Parque con una Alberca de Olas",
      text: "Una alberca de olas no es el elemento que puede transformar tu proyecto en un destino obligatorio para el turismo y entretenimiento acuático.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "Solicita Tu Proyecto Personalizado",
      html: "<p>¿Listo para integrar una de las atracciones más rentables del mercado?</p><p>👉 Contáctanos hoy y recibe asesoría especializada para desarrollar tu alberca de olas ideal.</p>"
    }
  ]
}
