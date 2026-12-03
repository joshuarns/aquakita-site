// /landing-page/construccion-de-albercas/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/construccion-de-albercas-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/construccion-de-albercas.webp'
import i3 from '@/assets/images/landings/albercas-residenciales.webp'
import i4 from '@/assets/images/landings/recreativas.webp'
import i5 from '@/assets/images/landings/proyectos-a-medida.webp'
import i6 from '@/assets/images/landings/alberca-residencial-02.webp'
import i7 from '@/assets/images/landings/albercas-de-casa-a-medida-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Construcción de Albercas - Aquakita",
    description: "Diseñamos y construimos la alberca perfecta para tu espacio En AQUAKITA , transformamos tu espacio en una zona de confort, entretenimiento y valor…",
    image: "/og/landing-construccion-de-albercas.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 1400, 788)
      ],
      logo: img(i1, 300, 236),
      title: "Construcción de Albercas a la Medida",
      html: "<p>Diseñamos y construimos la alberca perfecta para tu espacio</p>",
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
      title: "¿Estás listo para tener una alberca espectacular?",
      html: "<p>En <b>AQUAKITA</b>, transformamos tu espacio en una zona de confort, entretenimiento y valor agregado. Diseñamos y construimos albercas residenciales, comerciales y recreativas, totalmente personalizadas según tus necesidades, terreno y presupuesto.</p>",
      subtitle: "Qué Tipo de Alberca Necesitas:",
      list: [
        "Albercas residenciales – Para casas, quintas y fraccionamientos",
        "Albercas recreativas o temáticas – Para hoteles, parques, balnearios o centros vacacionales",
        "Jacuzzis, espejos de agua, chapoteaderos y más"
      ],
      image: img(i2, 1400, 788),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "¿Qué Tipo de Alberca Necesitas:?",
      cards: [
        {
          title: "Albercas residenciales",
          text: "Para casas, quintas y fraccionamientos",
          image: img(i3, 267, 189)
        },
        {
          title: "Albercas recreativas o temáticas",
          text: "Para hoteles, parques, balnearios o centros vacacionales",
          image: img(i4, 1400, 788)
        },
        {
          title: "Proyectos a Medida",
          text: "Jacuzzis, espejos de agua, chapoteaderos y más",
          image: img(i5, 300, 168)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ ¿Por qué construir tu alberca con AQUAKITA?",
      items: [
        "Diseños 100% personalizados (no usamos moldes prehechos)",
        "Asesoría técnica desde el proyecto hasta la entrega final",
        "Construcción con materiales de alta durabilidad",
        "Sistemas hidráulicos y de filtrado de última generación",
        "Tiempos de entrega realistas y supervisión profesional"
      ],
      image: img(i6, 640, 480),
      mask: "shape-8"
    },
    {
      type: "banner",
      image: img(i7, 1024, 576),
      title: "📲 ¡Dale vida a tu proyecto hoy!",
      text: "La alberca que imaginas es posible con el equipo adecuado.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "Contáctanos para agendar una cita y recibir una propuesta profesional.",
      html: "<p>Nuestro equipo de expertos en diseño y construcción de parques acuáticos está listo para asesorarte.</p>"
    }
  ]
}
