// /proyectos/acquabeat/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/acquabeat/*.webp', { eager: true, import: 'default' })

export default {
  name: "Acquabeat",
  seo: { title: "Acquabeat - Aquakita", description: "Llegando cada vez más lejos, ahora llegamos a Japón a el área acuática “acquabeat del hotel Suginoil, en Beppu Japón, instalamos un interactivo mod.…", image: '/og/proyecto-acquabeat.webp' },
  hero: { src: f['/src/assets/images/project-details/acquabeat/hero.webp'], width: 1200, height: 800 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/acquabeat/logo.webp'], width: 350, height: 212 }, alt: "Logo de Acquabeat", logo: true },
    { type: 'text', html: "<p>Llegando cada vez más lejos, ahora llegamos a Japón a el área acuática “acquabeat del hotel Suginoil, en Beppu Japón, instalamos un interactivo mod. T-165 lleno de color y con muchos elementos temáticos este interactivo lleva 4 aquatubos en dos diferentes niveles y un gran tinaco que darán diversión a todas las familias, y en esta misma área también se colocaron dos palmas lluvia y una media esfera tira chorros.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/acquabeat/g01.webp'], width: 1200, height: 800 },
    { src: f['/src/assets/images/project-details/acquabeat/g02.webp'], width: 670, height: 300 },
    { src: f['/src/assets/images/project-details/acquabeat/g03.webp'], width: 550, height: 367 },
  ].map((image, i) => ({ ...image, alt: "Acquabeat" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
