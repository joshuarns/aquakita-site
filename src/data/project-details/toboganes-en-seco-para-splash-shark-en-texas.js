// /proyectos/toboganes-en-seco-para-splash-shark-en-texas/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/toboganes-en-seco-para-splash-shark-en-texas/*.webp', { eager: true, import: 'default' })

export default {
  name: "Toboganes en seco para Splash Shark en Texas",
  seo: { title: "Toboganes en seco para Splash Shark en Texas - Aquakita", description: "Un gran interactivo lleno de colores, varias entradas aquachorros, una gran variedad de toboganes y la gran atracción un gran barril que tirara una…", image: '/og/proyecto-toboganes-en-seco-para-splash-shark-en-texas.webp' },
  hero: { src: f['/src/assets/images/project-details/toboganes-en-seco-para-splash-shark-en-texas/hero.webp'], width: 900, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/toboganes-en-seco-para-splash-shark-en-texas/logo.webp'], width: 350, height: 160 }, alt: "Logo de Toboganes en seco para Splash Shark en Texas", logo: true },
    { type: 'text', html: "<p>Un gran interactivo lleno de colores, varias entradas aquachorros, una gran variedad de toboganes y la gran atracción un gran barril que tirara una enorme cantidad de agua. Un gran interactivo lleno de accesorios de tematización como tablas de surf, una caseta de salvavidas y tiburones, ven a disfrutarlo.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/toboganes-en-seco-para-splash-shark-en-texas/g01.webp'], width: 800, height: 600 },
    { src: f['/src/assets/images/project-details/toboganes-en-seco-para-splash-shark-en-texas/g02.webp'], width: 900, height: 600 },
    { src: f['/src/assets/images/project-details/toboganes-en-seco-para-splash-shark-en-texas/g03.webp'], width: 820, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Toboganes en seco para Splash Shark en Texas" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
