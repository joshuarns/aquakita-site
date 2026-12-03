// /landing-page/albercas-de-surf/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/albercas-de-olas-y-albercas-de-surf-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/albercas-de-surf3.webp'
import i3 from '@/assets/images/landings/albercas-de-surf2.webp'
import i4 from '@/assets/images/landings/surf-deportivo-san-agustin-mty-nl-3.webp'
import i5 from '@/assets/images/landings/surf-deportivo-san-agustin-mty-nl-6.webp'
import i6 from '@/assets/images/landings/surf-deportivo-san-agustin-mty-nl-5.webp'
import i7 from '@/assets/images/landings/albercas-de-surf2-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Albercas de Surf - Aquakita",
    description: "La Experiencia Extrema Que Eleva Tu Parque Acuático En Aquakita , desarrollamos soluciones de surf artificial que combinan ingeniería avanzada, diseño…",
    image: "/og/landing-albercas-de-surf.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 800, 600)
      ],
      logo: img(i1, 300, 236),
      title: "Albercas de Surf",
      html: "<p>La Experiencia Extrema Que Eleva Tu Parque Acuático</p>",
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
      title: "La Nueva Generación de Entretenimiento Acuático",
      html: "<p>En <b>Aquakita</b>, desarrollamos soluciones de surf artificial que combinan ingeniería avanzada, diseño estratégico y alto impacto visual para convertir tu proyecto en un punto de atracción premium.</p><p>Las <b>albercas de surf</b> representan el siguiente nivel en entretenimiento acuático. Diseñadas para generar olas continuas y dinámicas, permiten a los usuarios vivir una experiencia similar al surf real en un entorno seguro y controlado.</p>",
      image: img(i2, 800, 600),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "Tipos de Sistemas de Surf Artificial",
      cards: [
        {
          title: "Olas Estacionarias (Flow Rider)",
          text: "Generan una lámina de agua continua ideal para surf y bodyboard en un mismo punto.",
          image: img(i3, 800, 600)
        },
        {
          title: "Olas Dinámicas",
          text: "Simulan el comportamiento de olas reales con mayor recorrido y variación.",
          image: img(i4, 600, 400)
        },
        {
          title: "Sistemas Híbridos",
          text: "Combinan entretenimiento y deporte, adaptándose a distintos niveles de usuario.",
          image: img(i5, 600, 400)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ Características de Nuestras Albercas de Surf",
      items: [
        "Generación de olas continuas o estacionarias.",
        "Tecnología de alto rendimiento y control preciso.",
        "Diseño personalizado según espacio y demanda.",
        "Superficie segura y materiales especializados.",
        "Operación optimizada y bajo mantenimiento.",
        "Estructura resistente para uso intensivo."
      ],
      image: img(i6, 600, 400),
      mask: "shape-1"
    },
    {
      type: "banner",
      image: img(i7, 800, 600),
      title: "Solicita Tu Proyecto de Surf Artificial",
      text: "Una alberca de olas con efecto surf no es solo una atracción… es una experiencia que convierte tu parque en un destino moderno, innovador y altamente rentable.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "📲 ¿Quieres integrar una experiencia de surf en tu proyecto?",
      html: "<p>👉 Contáctanos y recibe asesoría especializada para desarrollar una solución a la medida.</p>"
    }
  ]
}
