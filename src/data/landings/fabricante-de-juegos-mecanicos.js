// /landing-page/fabricante-de-juegos-mecanicos/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/juegos-mecanicos-banner-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/proyectos-especiales.webp'
import i3 from '@/assets/images/landings/carruseles-clasicos.webp'
import i4 from '@/assets/images/landings/ruedas-de-la-fortuna.webp'
import i5 from '@/assets/images/landings/carritos-chocones.webp'
import i6 from '@/assets/images/landings/atracciones-extremas.webp'
import i7 from '@/assets/images/landings/simuladores-tematicos.webp'
import i8 from '@/assets/images/landings/fabricacion-de-juegos-mecanicos.webp'
import i9 from '@/assets/images/landings/fabricante-de-juegos-mecanicos-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Fabricante de Juegos Mecánicos - Aquakita",
    description: "Atracciones hechas a la medida de tu parque y tu público En AQUAKITA , diseñamos y fabricamos juegos mecánicos seguros, resistentes y totalmente…",
    image: "/og/landing-fabricante-de-juegos-mecanicos.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 1920, 1080)
      ],
      logo: img(i1, 300, 236),
      title: "Fabricante de Juegos Mecánicos",
      html: "<p>Atracciones hechas a la medida de tu parque y tu público</p>",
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
      title: "Fabricación de Juegos Mecánicos Personalizados hechos a la medida de tu parque y de tu público",
      html: "<p>En <strong>AQUAKITA</strong>, diseñamos y fabricamos <strong>juegos mecánicos seguros, resistentes y totalmente personalizados</strong>, ideales para parques de diversiones, ferias, plazas comerciales, centros recreativos y más.<p>Creamos experiencias que atraen multitudes y elevan el valor de tu negocio.</p></p>",
      image: img(i2, 1400, 788),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "¿Qué Tipo de Alberca Necesitas:?",
      cards: [
        {
          title: "Carruseles clásicos e infantiles",
          text: "Encanto tradicional y diversión segura para niños y familias en cada giro.",
          image: img(i3, 520, 293)
        },
        {
          title: "Ruedas de la fortuna de diversos tamaños",
          text: "Imponentes vistas y atracción visual que transforma cualquier parque o feria.",
          image: img(i4, 1400, 788)
        },
        {
          title: "Carros chocones y juegos giratorios",
          text: "Diversión dinámica y continua que nunca pasa de moda, ideal para todas las edades.",
          image: img(i5, 1400, 788)
        },
        {
          title: "Montañas rusas y atracciones extremas",
          text: "Adrenalina pura con seguridad garantizada para experiencias inolvidables.",
          image: img(i6, 1400, 788)
        },
        {
          title: "Simuladores y juegos temáticos",
          text: "Tecnología y diseño que transportan a tus visitantes a otro mundo.",
          image: img(i7, 1400, 788)
        },
        {
          title: "Proyectos especiales hechos a medida",
          text: "Diseñamos atracciones únicas según tu espacio, idea y público objetivo.",
          image: img(i2, 1400, 788)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ ¿Por qué elegir a AQUAKITA?",
      items: [
        "Diseños personalizados según espacio, público y presupuesto",
        "Fabricación nacional con materiales certificados y mano de obra especializada",
        "Sistemas mecánicos, hidráulicos y eléctricos de alta durabilidad",
        "Cumplimiento con normas de seguridad nacionales e internacionales",
        "Posibilidad de tematización total, colores, formas y acabados a medida",
        "Asesoría integral: diseño, ingeniería, instalación y puesta en marcha"
      ],
      image: img(i8, 1400, 788),
      mask: "shape-8"
    },
    {
      type: "banner",
      image: img(i9, 1619, 524),
      title: "🌟 Da el siguiente paso: crea una atracción inolvidable",
      text: "Nuestros juegos no solo giran: generan emoción, aumentan visitantes y dan identidad a tu parque.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "Fabricamos atracciones que duran, emocionan y destacan.",
      html: "<p>Nuestro equipo de expertos en diseño y construcción de parques acuáticos está listo para asesorarte.</p>"
    }
  ]
}
