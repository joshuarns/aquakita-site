// /landing-page/fuentes-interactivas-sprays-y-fuentes-interactivas-figuras/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/antenna-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/rain-omega.webp'
import i3 from '@/assets/images/landings/rainbow.webp'
import i4 from '@/assets/images/landings/starfish.webp'
import i5 from '@/assets/images/landings/duck.webp'
import i6 from '@/assets/images/landings/big-arch-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Fuentes Interactivas Sprays y Fuentes Interactivas Figuras - Aquakita",
    description: "Juegos Acuáticos Para Niños Las Fuentes Interactivas tipo figuras combinan estructuras creativas con efectos de agua, dando vida a espacios llenos de…",
    image: "/og/landing-fuentes-interactivas-sprays-y-fuentes-interactivas-figuras.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 402, 345)
      ],
      logo: img(i1, 300, 236),
      title: "Fuentes Interactivas Sprays y Fuentes Interactivas Figuras",
      html: "<p>Juegos Acuáticos Para Niños</p>",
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
      title: "Juegos Interactivos que Atraen Familias",
      html: "<p>Las Fuentes Interactivas tipo figuras combinan estructuras creativas con efectos de agua, dando vida a espacios llenos de color y personalidad.</p><p>En Aquakita diseñamos áreas infantiles con fuentes interactivas que integran agua, interacción y seguridad, creando espacios dinámicos que aumentan la permanencia y el valor de tu proyecto.</p>",
      image: img(i2, 404, 348),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "Tipos de Fuentes Interactivas",
      cards: [
        {
          title: "Fuentes interactivas sprays: rociadores de agua para máxima diversión",
          text: "Chorros de agua interactivos que salen desde el piso o estructuras, creando una experiencia dinámica y refrescante. Son ideales para zonas de juego libre con alto flujo de usuarios.",
          image: img(i3, 406, 345)
        },
        {
          title: "Fuentes interactivas figuras: diseños creativos que cobran vida con el agua",
          text: "Chorros de agua interactivos que salen desde el piso o estructuras, creando una experiencia dinámica y refrescante. Son ideales para zonas de juego libre con alto flujo de usuarios.",
          image: img(i4, 404, 355)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ Características de las Fuentes Interactivas",
      items: [
        "Interacción constante para los usuarios",
        "Experiencia segura para niños",
        "Alta capacidad y flujo continuo",
        "Diseños atractivos y coloridos",
        "Integración con áreas temáticas",
        "Fácil mantenimiento y operación"
      ],
      image: img(i5, 403, 342),
      mask: "shape-1"
    },
    {
      type: "banner",
      image: img(i6, 407, 348),
      title: "Haz crecer tu parque con fuentes interactivas",
      text: "Las áreas infantiles con fuentes interactivas son una inversión inteligente para parques acuáticos y desarrollos turísticos que buscan diferenciarse.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "Solicita Tu Proyecto Personalizado",
      html: "<p>¿Listo para integrar una de las atracciones más rentables del mercado?</p><p>👉 Contáctanos hoy y recibe asesoría especializada para desarrollar tu alberca de olas ideal.</p>"
    }
  ]
}
