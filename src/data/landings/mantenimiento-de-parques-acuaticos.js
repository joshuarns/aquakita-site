// /landing-page/mantenimiento-de-parques-acuaticos/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/mantenimiento-de-juegos-acuaticos-scaled-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/mantenimiento-tobogan.webp'
import i3 from '@/assets/images/landings/mantenimiento-aquakita.webp'
import i4 from '@/assets/images/landings/mtto-4-1.webp'
import i5 from '@/assets/images/landings/mtto-6.webp'
import i6 from '@/assets/images/landings/mantenimiento-de-toboganes.webp'
import i7 from '@/assets/images/landings/banner-contacto-scaled-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Mantenimiento de Parques Acuáticos - Aquakita",
    description: "Más Seguridad, Menos Riesgos, Máxima Diversión Invertir en un parque acuático es una gran decisión, pero su éxito y rentabilidad a largo plazo dependen…",
    image: "/og/landing-mantenimiento-de-parques-acuaticos.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 1920, 864)
      ],
      logo: img(i1, 300, 236),
      title: "Mantenimiento Profesional para Parques Acuáticos",
      html: "<p>Más Seguridad, Menos Riesgos, Máxima Diversión</p>",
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
      title: "🔧 ¿Por qué es crucial el mantenimiento en tu parque acuático?",
      html: "<p>Invertir en un parque acuático es una gran decisión, pero su éxito y rentabilidad a largo plazo dependen de un mantenimiento adecuado. En <b>AQUAKITA</b>, ofrecemos un servicio completo de inspección, mantenimiento y renovación de atracciones acuáticas, asegurando que tus instalaciones se mantengan en perfectas condiciones, sean seguras y atractivas para los visitantes.</p><p>El uso constante, el contacto con el agua clorada, las cremas solares, la exposición al sol y la humedad pueden deteriorar las instalaciones con el tiempo. Evita accidentes y reparaciones costosas con un mantenimiento preventivo y correctivo adecuado.</p>",
      subtitle: "Algunos Beneficios Son:",
      list: [
        "Prevención de accidentes por desgaste o mal funcionamiento.",
        "Mayor vida útil de toboganes, piscinas y juegos acuáticos.",
        "Ahorro a largo plazo evitando reparaciones mayores.",
        "Experiencia segura y positiva para tus visitantes.",
        "Cumplimiento normativo en temas de seguridad y operación."
      ]
    },
    {
      type: "cards",
      title: "🛠 Servicios Especializados",
      cards: [
        {
          title: "Inspección Profesional",
          text: "Detección de desgastes, corrosión, piezas sueltas o daños estructurales.",
          image: img(i2, 768, 1024)
        },
        {
          title: "Mantenimiento Preventivo",
          text: "Revisión periódica, ajustes, limpieza técnica y lubricación de sistemas.",
          image: img(i3, 500, 300)
        },
        {
          title: "Mantenimiento Correctivo",
          text: "Reparación de fallas, filtraciones, pintura especializada y recubrimientos anticorrosivos.",
          image: img(i4, 500, 300)
        },
        {
          title: "Renovación de Atracciones",
          text: "Actualización de imagen, refuerzos estructurales y mejora estética.",
          image: img(i5, 500, 300)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "💡 ¿Por qué elegir a AQUAKITA?",
      items: [
        "Experiencia comprobada en mantenimiento de parques acuáticos",
        "Técnicos especializados en sistemas hidráulicos, mecánicos y estructurales",
        "Soluciones personalizadas según el tamaño y antigüedad de tus instalaciones",
        "Intervenciones rápidas, seguras y efectivas"
      ],
      image: img(i6, 1200, 1600),
      mask: "shape-8"
    },
    {
      type: "banner",
      image: img(i7, 1920, 864),
      title: "📲 Contáctanos para una propuesta personalizada",
      text: "Te ayudamos a planear un servicio de mantenimiento que se ajuste al ritmo operativo de tu parque.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "Evita contratiempos y protege tu inversión con un plan de mantenimiento bien ejecutado.",
      html: "<p>Nuestro equipo de expertos en diseño y construcción de parques acuáticos está listo para asesorarte.</p>"
    }
  ]
}
