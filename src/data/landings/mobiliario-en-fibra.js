// /landing-page/mobiliario-en-fibra/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/mobiliario-en-fibra-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/mesas-picnic-01.webp'
import i3 from '@/assets/images/landings/mesas-04.webp'
import i4 from '@/assets/images/landings/mesas-03.webp'
import i5 from '@/assets/images/landings/mesas-02.webp'
import i6 from '@/assets/images/landings/mesas-01.webp'
import i7 from '@/assets/images/landings/camastros.webp'
import i8 from '@/assets/images/landings/bancas.webp'
import i9 from '@/assets/images/landings/mesas-06.webp'
import i10 from '@/assets/images/landings/mesas-de-picnic-en-fibra-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Mobiliario en fibra - Aquakita",
    description: "Diseño, resistencia y estilo para espacios únicos En AQUAKITA , fabricamos mobiliario de fibra de vidrio con acabados modernos, alta durabilidad y…",
    image: "/og/landing-mobiliario-en-fibra.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 1640, 925)
      ],
      logo: img(i1, 300, 236),
      title: "Mobiliario de Fibra de Vidrio",
      html: "<p>Diseño, resistencia y estilo para espacios únicos</p>",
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
      title: "fabricamos mobiliario de fibra de vidrio con acabados modernos",
      html: "<p>En <b>AQUAKITA</b>, fabricamos mobiliario de fibra de vidrio con acabados modernos, alta durabilidad y resistencia al ambiente exterior. Ideal para espacios públicos, residenciales, comerciales y recreativos que buscan funcionalidad y estética.</p><p>Nuestros muebles combinan diseño innovador con materiales resistentes que no se oxidan, deforman ni deterioran fácilmente, ofreciendo una solución práctica y elegante para interiores y exteriores.</p>",
      image: img(i2, 600, 450),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "¿Qué Tipo de mobiliario Necesitas?",
      cards: [
        {
          title: "Mobiliario para Parques",
          image: img(i3, 330, 250)
        },
        {
          title: "Mobiliario para Albercas",
          image: img(i4, 330, 250)
        },
        {
          title: "Mobiliario para Plazas",
          image: img(i5, 330, 250)
        },
        {
          title: "Muebles para Jardines",
          image: img(i6, 330, 250)
        },
        {
          title: "Equipamiento para Albercas",
          image: img(i7, 330, 250)
        },
        {
          title: "Mobiliario para Oficinas",
          image: img(i8, 330, 250)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ Ventajas del mobiliario de fibra de vidrio",
      items: [
        "Ligero y fácil de transportar",
        "Alta resistencia a la intemperie, humedad y corrosión",
        "Superficies lisas y acabados personalizables",
        "Diseños ergonómicos y modernos",
        "Bajo mantenimiento y fácil limpieza",
        "Ideal para interiores y exteriores"
      ],
      image: img(i9, 800, 800),
      mask: "shape-8"
    },
    {
      type: "banner",
      image: img(i10, 1540, 1032),
      title: "🏆 Calidad, diseño y resistencia en un solo producto",
      text: "Nuestro mobiliario de fibra de vidrio es la opción ideal para quienes buscan combinar funcionalidad, estilo y durabilidad en sus espacios.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "📲 Solicita tu cotización",
      html: "Disfruta de muebles que conservan su belleza y rendimiento a lo largo del tiempo."
    }
  ]
}
