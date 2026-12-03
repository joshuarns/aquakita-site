// /landing-page/tematizacion/ — campaign landing page, content extracted from the original WordPress page
// (texts unchanged; all-caps titles in normal case). Rendered by src/pages/landing/LandingPage.jsx.
import i0 from '@/assets/images/landings/whatsapp-image-2025-09-06-at-11-19-00-am-hero.webp'
import i1 from '@/assets/images/landings/logo-aquakita-header.webp'
import i2 from '@/assets/images/landings/tematizacion-02.webp'
import i3 from '@/assets/images/landings/tematizacion-03.webp'
import i4 from '@/assets/images/landings/tematizacion-04.webp'
import i5 from '@/assets/images/landings/tematicos.webp'
import i6 from '@/assets/images/landings/tematizacion-06.webp'
import i7 from '@/assets/images/landings/tematizacion-08.webp'
import i8 from '@/assets/images/landings/tematizacion-09.webp'
import i9 from '@/assets/images/landings/tematizacion-07.webp'
import i10 from '@/assets/images/landings/tematizacion-10-hero.webp'

const img = (src, width, height) => ({ src, width, height })

export default {
  seo: {
    title: "Tematización - Aquakita",
    description: "Elementos decorativos, escenografía, estructuras y acabados y más. En AQUAKITA , diseñamos y fabricamos elementos decorativos, escenografía, figuras…",
    image: "/og/landing-tematizacion.webp"
  },
  blocks: [
    {
      type: "hero",
      images: [
        img(i0, 1281, 699)
      ],
      logo: img(i1, 300, 236),
      title: "Tematización para Parques Acuáticos",
      html: "<p>Elementos decorativos, escenografía, estructuras y acabados y más.</p>",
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
      title: "Dale vida a tu parque con piezas temáticas impactantes y duraderas",
      html: "<p>En <strong>AQUAKITA</strong>, diseñamos y fabricamos <strong>elementos decorativos, escenografía, figuras temáticas, estructuras y acabados especiales en fibra de vidrio y materiales resistentes</strong>, ideales para tematizar y ambientar parques acuáticos, áreas infantiles, hoteles y espacios recreativos.</p><p>Nuestros productos están pensados para <strong>convertir cualquier espacio en una experiencia visual atractiva y memorable</strong> para tus visitantes.</p>",
      image: img(i2, 1179, 839),
      mask: "shape-8"
    },
    {
      type: "cards",
      title: "¿Que Ofrecemos?",
      cards: [
        {
          title: "Rocas artificiales, cuevas, cascadas y muros decorativos",
          image: img(i3, 819, 614)
        },
        {
          title: "Palmas, conchas, volcanes, plantas temáticas",
          image: img(i4, 1008, 964)
        },
        {
          title: "Elementos piratas (barcos, cofres, timones, anclas)",
          image: img(i5, 819, 614)
        },
        {
          title: "Esculturas para zonas infantiles y personajes caricaturescos",
          image: img(i6, 700, 525)
        },
        {
          title: "Figuras de animales acuáticos",
          image: img(i7, 1086, 735)
        },
        {
          title: "Elementos listos para instalación o integración a proyectos existentes",
          image: img(i8, 1400, 776)
        }
      ]
    },
    {
      type: "checklist",
      layout: "stacked",
      title: "✅ Fabricación profesional en:",
      items: [
        "Fibra de vidrio reforzada y resinas de alta resistencia",
        "Concreto escultórico y materiales de grado exterior",
        "Pintura técnica con protección UV y resistentes a la humedad",
        "Acabados personalizados según el tema, color y estilo del parque"
      ],
      image: img(i9, 710, 966),
      mask: "shape-1"
    },
    {
      type: "banner",
      image: img(i10, 1809, 1388),
      title: "🏆 Elementos que destacan y perduran",
      text: "Nuestros productos temáticos no son solo decoración: Están pensados para resistir el uso intensivo, el clima y la exposición constante al agua y al sol. Impacto visual + durabilidad + fácil integración.",
      overlay: "gradient"
    },
    {
      type: "form",
      title: "📲 Cotiza los elementos decorativos para tu proyecto",
      html: "<p>Dinos qué temática deseas y te ayudamos a elegir los elementos ideales.</p>"
    }
  ]
}
