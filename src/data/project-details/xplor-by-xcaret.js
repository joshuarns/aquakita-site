// /proyectos/xplor-by-xcaret/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/xplor-by-xcaret/*.webp', { eager: true, import: 'default' })

export default {
  name: "Xplor by Xcaret",
  seo: { title: "Xplor by Xcaret - Aquakita", description: "Llegamos a Cancún nuevamente al parque XPLOR de XCARET, donde instalamos la primera atracción 5 en 1 que incluye toboganes extremos y termina en una…", image: '/og/proyecto-xplor-by-xcaret.webp' },
  hero: { src: f['/src/assets/images/project-details/xplor-by-xcaret/hero.webp'], width: 1600, height: 898 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/xplor-by-xcaret/logo.webp'], width: 465, height: 177 }, alt: "Logo de Xplor by Xcaret", logo: true },
    { type: 'text', html: "<p>Llegamos a Cancún nuevamente al parque XPLOR de XCARET, donde instalamos la primera atracción 5 en 1 que incluye toboganes extremos y termina en una alberca de olas, una atracción única que no puedes dejar de probar</p>" },
    { type: 'image', ...{ src: f['/src/assets/images/project-details/xplor-by-xcaret/intro-2.webp'], width: 589, height: 282 }, alt: "Atracción instalada por Aquakita en Xplor by Xcaret", logo: false },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/xplor-by-xcaret/g01.webp'], width: 907, height: 907 },
    { src: f['/src/assets/images/project-details/xplor-by-xcaret/g02.webp'], width: 992, height: 1600 },
    { src: f['/src/assets/images/project-details/xplor-by-xcaret/g03.webp'], width: 1400, height: 788 },
    { src: f['/src/assets/images/project-details/xplor-by-xcaret/g04.webp'], width: 1200, height: 674 },
    { src: f['/src/assets/images/project-details/xplor-by-xcaret/g05.webp'], width: 1200, height: 800 },
    { src: f['/src/assets/images/project-details/xplor-by-xcaret/g06.webp'], width: 1400, height: 786 },
    { src: f['/src/assets/images/project-details/xplor-by-xcaret/g07.webp'], width: 907, height: 907 },
    { src: f['/src/assets/images/project-details/xplor-by-xcaret/g08.webp'], width: 900, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Xplor by Xcaret" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
