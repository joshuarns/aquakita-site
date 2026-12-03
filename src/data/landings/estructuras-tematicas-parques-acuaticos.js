// /landing-page/estructuras-tematicas-parques-acuaticos/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/estructuras-tematicas-para-parques-acuaticos-1-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/estructuras-tematicas-para-parques-acuaticos-4.webp'
import i3 from '@/assets/images/landings/estructuras-tematicas-para-parques-acuaticos-6.webp'
import i4 from '@/assets/images/landings/estructuras-tematicas-para-parques-acuaticos-7.webp'
import i5 from '@/assets/images/landings/estructuras-tematicas-para-parques-acuaticos-5.webp'
import i6 from '@/assets/images/landings/estructuras-tematicas-para-parques-acuaticos-8.webp'
import i7 from '@/assets/images/landings/estructuras-tematicas-para-parques-acuaticos-2-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Estructuras Temáticas para Parques Acuáticos | Aquakita",
    description: "Diseñamos estructuras temáticas y decorativas para parques acuáticos, hoteles y resorts. Figuras personalizadas y ambientación única.",
    image: "/og/landing-estructuras-tematicas-parques-acuaticos.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 1920, 1280)
      ],
      logo: img(i1, 300, 236),
      title: "Estructuras Temáticas y Decorativas para Parques Acuáticos Personalizadas",
      html: "<p>Las <strong>estructuras temáticas para parques acuáticos</strong> transforman espacios comunes en ambientes inmersivos, visualmente impactantes y altamente atractivos para visitantes.</p>",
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
      title: "Diseño y Fabricación de Estructuras Acuáticas Temáticas",
      html: "<p>En <b>Aquakita </b>somos especialistas en la creación de <strong>estructuras decorativas para parques acuáticos</strong> que combinan arte, ingeniería y funcionalidad. Cada proyecto es desarrollado a medida para lograr una ambientación única que conecte con los visitantes y convierta cada espacio en una experiencia memorable.</p><p>Nuestras soluciones están diseñadas para integrarse perfectamente con toboganes, áreas infantiles y zonas recreativas, generando un entorno visual atractivo que incrementa el valor del proyecto.</p>",
      image: img(i2, 800, 600),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "Tipos de Estructuras Temáticas para Parques Acuáticos",
      cards: [
        {
          title: "Estructuras Temáticas",
          text: "Diseños temáticos personalizados con juegos y toboganes acuáticos para crear experiencias únicas.",
          image: img(i3, 800, 600)
        },
        {
          title: "Figuras Temáticas",
          text: "Elementos decorativos y funcionales que agregan magia y diversión a cualquier espacio.",
          image: img(i4, 800, 600)
        }
      ]
    },
    {
      type: "checklist",
      layout: "columns",
      title: "Beneficios de las Estructuras Temáticas Aquakita",
      items: [
        "<b>Experiencia Inmersiva <br/></b>Transforma tu parque acuático en un entorno temático que sorprende y atrapa a los visitantes desde el primer momento.",
        "<b>Diseño Personalizado <br/></b>Cada estructura es desarrollada según la temática, estilo y objetivos del proyecto.",
        "<b>Alta Resistencia <br/></b>Fabricamos con materiales de grado profesional resistentes al agua, sol y uso constante.",
        "<b>Mayor Valor Comercial <br/></b>Una tematización bien ejecutada aumenta el posicionamiento y la rentabilidad del proyecto."
      ],
      image: img(i5, 800, 600),
      mask: "shape-1"
    },
    {
      type: "split",
      layout: "columns",
      title: "Estructuras Decorativas para Parques Acuáticos que Marcan la Diferencia",
      html: "<p>Las <strong>estructuras decorativas para parques acuáticos</strong> son clave para crear identidad, diferenciarse de la competencia y generar experiencias inolvidables. En Aquakita convertimos espacios comunes en destinos temáticos de alto impacto visual.</p>",
      image: img(i6, 800, 600),
      mask: "shape-1"
    },
    {
      type: "banner",
      image: img(i7, 1920, 1080),
      title: "Convertimos Ideas en Experiencias Reales",
      text: "No solo construimos estructuras, creamos ambientes temáticos completos que cuentan historias y generan emociones. Nuestro equipo combina diseño creativo, ingeniería y experiencia en parques acuáticos para desarrollar proyectos únicos en México y Latinoamérica.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "¿Quieres transformar tu parque acuático con estructuras temáticas únicas?",
      html: "<p>Hablemos de tu proyecto y diseñemos una propuesta personalizada que eleve el valor de tu parque o resort.</p><p>Solicita tu Cotización Ahora</p>"
    },
    {
      type: "faq",
      title: "Preguntas Frecuentes",
      items: [
        {
          q: "¿Qué son las estructuras temáticas para parques acuáticos?",
          a: "<p>Son elementos arquitectónicos y decorativos diseñados para ambientar parques acuáticos, resorts y hoteles, creando espacios inmersivos que mejoran la experiencia del visitante.</p>"
        },
        {
          q: "¿Para qué sirven las estructuras decorativas en parques acuáticos?",
          a: "<p>Sirven para dar identidad visual al parque, mejorar la experiencia del usuario y aumentar el atractivo del lugar, generando más visitas y mayor permanencia.</p>"
        },
        {
          q: "¿Se pueden personalizar las estructuras temáticas?",
          a: "<p>Sí, todas nuestras <strong>estructuras temáticas para parques acuáticos</strong> se diseñan a medida según la temática, espacio disponible y objetivos del proyecto.</p>"
        },
        {
          q: "¿Qué materiales se utilizan en la fabricación?",
          a: "<p>Utilizamos materiales de alta resistencia al agua, sol y uso constante, garantizando durabilidad, seguridad y bajo mantenimiento.</p>"
        }
      ]
    }
  ]
}
