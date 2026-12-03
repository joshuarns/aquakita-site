// /landing-page/areas-infantiles-acuaticas/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/areas-infantiles-acuaticas-1-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/areas-infantiles-acuaticas-6.webp'
import i3 from '@/assets/images/landings/areas-infantiles-acuaticas-4.webp'
import i4 from '@/assets/images/landings/areas-infantiles-acuaticas-7.webp'
import i5 from '@/assets/images/landings/areas-infantiles-acuaticas.webp'
import i6 from '@/assets/images/landings/areas-infantiles-acuaticas-5.webp'
import i7 from '@/assets/images/landings/areas-infantiles-acuaticas-3.webp'
import i8 from '@/assets/images/landings/areas-infantiles-acuaticas-2-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Áreas Infantiles Acuáticas para Parques Acuáticos | Aquakita",
    description: "Diseñamos áreas infantiles acuáticas personalizadas con aquajets, resbaladeros y juegos interactivos para parques acuáticos.",
    image: "/og/landing-areas-infantiles-acuaticas.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 1920, 1280)
      ],
      logo: img(i1, 300, 236),
      title: "Áreas Infantiles Acuáticas Personalizadas para Parques Acuáticos",
      html: "<p>Diseñamos y fabricamos áreas infantiles acuáticas que combinan diversión, seguridad e innovación para crear experiencias inolvidables.</p>",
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
      layout: "columns",
      title: "Creamos Espacios Acuáticos Infantiles que Atraen Más Visitantes",
      html: "<p>Las <b>áreas infantiles acuáticas </b>se han convertido en una de las atracciones más populares dentro de parques acuáticos, hoteles, resorts y desarrollos turísticos. <b>En Aquakita diseñamos soluciones totalmente personalizadas </b>que transforman cualquier espacio en una zona de diversión segura, interactiva y visualmente impactante.</p>",
      image: img(i2, 800, 600),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "Tipos de Áreas Infantiles Acuáticas",
      cards: [
        {
          title: "Aquajets",
          text: "Chorros de agua diseñados para juegos interactivos, brindando diversión refrescante y segura.",
          image: img(i3, 800, 600)
        },
        {
          title: "Figuras Resbaladeros",
          text: "Diseños creativos y coloridos que combinan juego, agua y deslizamientos suaves.",
          image: img(i4, 800, 600)
        },
        {
          title: "Lily Pads",
          text: "Chorros de agua diseñados para juegos interactivos, brindando diversión refrescante y segura.",
          image: img(i5, 800, 600)
        }
      ]
    },
    {
      type: "checklist",
      layout: "columns",
      title: "Beneficios de Nuestras Áreas Infantiles Acuáticas",
      items: [
        "<b>Seguridad Certificada <br/></b> Fabricamos cada componente utilizando materiales resistentes y seguros para garantizar la protección de los usuarios.",
        "<b>Diseños Personalizados <br/></b>Adaptamos cada proyecto a las necesidades específicas de hoteles, parques acuáticos, resorts y centros recreativos.",
        "<b>Mayor Atracción de Visitantes <br/></b>Las zonas infantiles incrementan el atractivo del complejo, mejorando la experiencia de familias y grupos."
      ],
      image: img(i6, 800, 600),
      mask: "shape-1"
    },
    {
      type: "split",
      layout: "columns",
      title: "Fabricantes de Áreas Infantiles Acuáticas",
      html: "<p>En Aquakita somos especialistas en el diseño, fabricación e instalación de áreas infantiles para proyectos acuáticos de cualquier tamaño. Nuestro equipo desarrolla conceptos innovadores que integran agua, color, movimiento y elementos interactivos para estimular la imaginación y garantizar horas de entretenimiento.</p><p>Cada proyecto es diseñado considerando la capacidad del espacio, el flujo de visitantes y la temática del parque o resort, logrando áreas únicas que generan mayor valor para el negocio y una experiencia excepcional para los usuarios.</p>",
      image: img(i7, 1400, 663),
      mask: "shape-1"
    },
    {
      type: "banner",
      image: img(i8, 1920, 1080),
      title: "Aumenta el Valor de tu Proyecto",
      text: "Las áreas infantiles ofrecen diversión segura e interactiva para niños, convirtiéndose en una atracción ideal para parques acuáticos, hoteles y resorts que buscan atraer más visitantes y mejorar la experiencia familiar.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "Diseñemos Juntos Tu Área Infantil Acuática",
      html: "<p>Si buscas incrementar el atractivo de tu parque acuático, hotel o resort, nuestras áreas infantiles acuáticas son la solución ideal.</p><p>Solicita una Cotización Personalizada Hoy Mismo</p>"
    },
    {
      type: "faq",
      title: "Preguntas Frecuentes",
      items: [
        {
          q: "¿Qué son las áreas infantiles acuáticas?",
          a: "<p>Son espacios diseñados específicamente para niños que integran juegos de agua, chorros interactivos, resbaladeros y estructuras temáticas para ofrecer entretenimiento seguro.</p>"
        },
        {
          q: "¿Se pueden personalizar las áreas infantiles acuáticas?",
          a: "<p>Sí. En Aquakita diseñamos proyectos personalizados adaptados a la temática, dimensiones y objetivos de cada cliente.</p>"
        },
        {
          q: "¿Qué tipo de negocios pueden instalar estas atracciones?",
          a: "<p>Parques acuáticos, hoteles, resorts, clubes deportivos, centros recreativos y desarrollos turísticos.</p>"
        },
        {
          q: "¿Son seguras para los niños?",
          a: "<p>Sí. Todos nuestros diseños priorizan la seguridad mediante materiales certificados y configuraciones adecuadas para uso infantil.</p>"
        }
      ]
    }
  ]
}
