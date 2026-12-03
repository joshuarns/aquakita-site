// /proyectos/thermas-dos-laranjais/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/thermas-dos-laranjais/*.webp', { eager: true, import: 'default' })

export default {
  name: "Thermas dos Laranjais",
  seo: { title: "Thermas dos Laranjais - Aquakita", description: "En Aquakita nos enorgullece haber sido parte de uno de los parques acuáticos más icónicos de Brasil con la fabricación de un tobogán de alto impacto…", image: '/og/proyecto-thermas-dos-laranjais.webp' },
  hero: { src: f['/src/assets/images/project-details/thermas-dos-laranjais/hero.webp'], width: 847, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/thermas-dos-laranjais/logo.webp'], width: 204, height: 62 }, alt: "Logo de Thermas dos Laranjais", logo: true },
    { type: 'text', html: "<p>En <b>Aquakita </b>nos enorgullece haber sido parte de uno de los parques acuáticos más icónicos de Brasil con la fabricación de un tobogán de alto impacto que lleva la adrenalina a otro nivel.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/thermas-dos-laranjais/g01.webp'], width: 533, height: 800 },
    { src: f['/src/assets/images/project-details/thermas-dos-laranjais/g02.webp'], width: 847, height: 600 },
    { src: f['/src/assets/images/project-details/thermas-dos-laranjais/g03.webp'], width: 900, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Thermas dos Laranjais" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
