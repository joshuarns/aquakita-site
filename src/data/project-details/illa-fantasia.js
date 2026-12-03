// /proyectos/illa-fantasia/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/illa-fantasia/*.webp', { eager: true, import: 'default' })

export default {
  name: "Illa Fantasía",
  seo: { title: "Illa Fantasía - Aquakita", description: "Es un parque acuático situado en Vilassar de Dalt en la comarca del Maresme (Barcelona, España). Fue inaugurado en 1981. Un complejo de ocio familiar…", image: '/og/proyecto-illa-fantasia.webp' },
  hero: { src: f['/src/assets/images/project-details/illa-fantasia/hero.webp'], width: 1081, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/illa-fantasia/logo.webp'], width: 350, height: 175 }, alt: "Logo de Illa Fantasía", logo: true },
    { type: 'text', html: "<p>Es un parque acuático situado en Vilassar de Dalt en la comarca del Maresme (Barcelona, España). Fue inaugurado en 1981. Un complejo de ocio familiar que cuenta con 22 atracciones acuáticas, repartidas en más de 80.000 m2.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/illa-fantasia/g01.webp'], width: 1051, height: 600 },
    { src: f['/src/assets/images/project-details/illa-fantasia/g02.webp'], width: 901, height: 600 },
    { src: f['/src/assets/images/project-details/illa-fantasia/g03.webp'], width: 1081, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Illa Fantasía" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
