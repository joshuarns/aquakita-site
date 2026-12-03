// /landing-page/equipo-de-salvamento-para-parques-acuaticos/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/antenna-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/clrclosedfrontdimensions.webp'
import i3 from '@/assets/images/landings/screenshot-144.webp'
import i4 from '@/assets/images/landings/large-rescue-can.webp'
import i5 from '@/assets/images/landings/torre-salvavidas1.webp'
import i6 from '@/assets/images/landings/big-arch-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Equipo de Salvamento Para Parques Acuáticos - Aquakita",
    description: "Seguridad Acuática Profesional El equipo de salvamento es clave para garantizar la seguridad de los visitantes en parques acuáticos, albercas y…",
    image: "/og/landing-equipo-de-salvamento-para-parques-acuaticos.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 402, 345)
      ],
      logo: img(i1, 300, 236),
      title: "Equipo de Salvamento Para Parques Acuáticos",
      html: "<p>Seguridad Acuática Profesional</p>",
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
      title: "Soluciones de Seguridad que Generan Confianza",
      html: "<p>El equipo de salvamento es clave para garantizar la seguridad de los visitantes en parques acuáticos, albercas y desarrollos turísticos.</p><p>En Aquakita ofrecemos soluciones de seguridad acuática diseñadas para brindar respuesta rápida, prevenir riesgos y cumplir con los más altos estándares operativos en tu proyecto.</p>",
      image: img(i2, 906, 1002),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "Tipos de Equipo de Salvamento",
      cards: [
        {
          title: "Equipo de rescate: respuesta rápida y efectiva",
          text: "Elementos diseñados para actuar de inmediato ante cualquier situación, facilitando el rescate y la atención dentro de áreas acuáticas.",
          image: img(i3, 806, 797)
        },
        {
          title: "Equipo de seguridad preventiva: control y protección",
          text: "Soluciones que ayudan a prevenir accidentes, mejorar la supervisión y mantener un entorno seguro para todos los usuarios.",
          image: img(i4, 225, 225)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ Características del Equipo de Salvamento",
      items: [
        "Diseñado para uso profesional",
        "Alta resistencia y durabilidad",
        "Fácil acceso y rápida utilización",
        "Cumplimiento con normas de seguridad",
        "Adaptable a diferentes tipos de proyectos",
        "Optimizado para operación continua"
      ],
      image: img(i5, 800, 810),
      mask: "shape-1"
    },
    {
      type: "banner",
      image: img(i6, 407, 348),
      title: "Haz más seguro tu parque acuático",
      text: "El equipo de salvamento es una inversión esencial para parques acuáticos, hoteles y desarrollos turísticos que buscan proteger a sus visitantes y operar con confianza.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "Solicita Tu Proyecto Personalizado",
      html: "<p>¿Listo para integrar una de las atracciones más rentables del mercado?</p><p>👉 Contáctanos hoy y recibe asesoría especializada para desarrollar tu alberca de olas ideal.</p>"
    }
  ]
}
