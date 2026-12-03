// /proyectos/pirates-cove-fun-zone/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/pirates-cove-fun-zone/*.webp', { eager: true, import: 'default' })

export default {
  name: "Pirates Cove Fun Zone",
  seo: { title: "Pirates Cove Fun Zone - Aquakita", description: "Llegamos a Burleson TX, para instalar dos torres una de 4 toboganes un aquatubo, un tobogán abierto 36 y un kamikase y un fast track de 6 carriles, y…", image: '/og/proyecto-pirates-cove-fun-zone.webp' },
  hero: { src: f['/src/assets/images/project-details/pirates-cove-fun-zone/hero.webp'], width: 900, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/pirates-cove-fun-zone/logo.webp'], width: 350, height: 209 }, alt: "Logo de Pirates Cove Fun Zone", logo: true },
    { type: 'text', html: "<p>Llegamos a Burleson TX, para instalar dos torres una de 4 toboganes un aquatubo, un tobogán abierto 36 y un kamikase y un fast track de 6 carriles, y la otra torre tiene un aquatubo y un tobogán abierto 36.</p><p>En el tobogán abierto tendrás una diversión completa por el tipo de recorrido que tiene este tobogán bajadas, curvas y giros que te harán subir una y otra vez.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/pirates-cove-fun-zone/g01.webp'], width: 900, height: 600 },
    { src: f['/src/assets/images/project-details/pirates-cove-fun-zone/g02.webp'], width: 900, height: 600 },
    { src: f['/src/assets/images/project-details/pirates-cove-fun-zone/g03.webp'], width: 534, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Pirates Cove Fun Zone" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
