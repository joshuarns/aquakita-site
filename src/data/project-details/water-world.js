// /proyectos/water-world/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/water-world/*.webp', { eager: true, import: 'default' })

export default {
  name: "Water World",
  seo: { title: "Water World - Aquakita", description: "Water World El mejor parque acuático de la Costa Brava, cerca de Barcelona y con atracciones únicas en Europa: montañas rusas acuáticas, kamikases de…", image: '/og/proyecto-water-world.webp' },
  hero: { src: f['/src/assets/images/project-details/water-world/hero.webp'], width: 800, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/water-world/logo.webp'], width: 250, height: 90 }, alt: "Logo de Water World", logo: true },
    { type: 'text', html: "<p>Water World El mejor parque acuático de la Costa Brava, cerca de Barcelona y con atracciones únicas en Europa: montañas rusas acuáticas, kamikases de cabina, el gran interactivo de doble tinaco, y más diversiones.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/water-world/g01.webp'], width: 1067, height: 600 },
    { src: f['/src/assets/images/project-details/water-world/g02.webp'], width: 800, height: 600 },
    { src: f['/src/assets/images/project-details/water-world/g03.webp'], width: 900, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Water World" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
