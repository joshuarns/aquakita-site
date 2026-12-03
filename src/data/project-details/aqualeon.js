// /proyectos/aqualeon/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/aqualeon/*.webp', { eager: true, import: 'default' })

export default {
  name: "Aqualeon",
  seo: { title: "Aqualeon - Aquakita", description: "Llegamos a Cancún nuevamente al parque XPLOR de XCARET, donde instalamos la primera atracción 5 en 1 que incluye toboganes extremos y termina en una…", image: '/og/proyecto-aqualeon.webp' },
  hero: { src: f['/src/assets/images/project-details/aqualeon/hero.webp'], width: 900, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/aqualeon/logo.webp'], width: 250, height: 160 }, alt: "Logo de Aqualeon", logo: true },
    { type: 'text', html: "<p>Llegamos a Cancún nuevamente al parque XPLOR de XCARET, donde instalamos la primera atracción 5 en 1 que incluye toboganes extremos y termina en una alberca de olas, una atracción única que no puedes dejar de probar</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/aqualeon/g01.webp'], width: 600, height: 896 },
    { src: f['/src/assets/images/project-details/aqualeon/g02.webp'], width: 900, height: 600 },
    { src: f['/src/assets/images/project-details/aqualeon/g03.webp'], width: 900, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Aqualeon" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
