// /proyectos/acquaventura/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/acquaventura/*.webp', { eager: true, import: 'default' })

export default {
  name: "Acquaventura",
  seo: { title: "Acquaventura - Aquakita", description: "En Aquakita llevamos la adrenalina a otro nivel con el nuevo tobogán acuático que diseñamos e instalamos en uno de los destinos más increíbles de…", image: '/og/proyecto-acquaventura.webp' },
  hero: { src: f['/src/assets/images/project-details/acquaventura/hero.webp'], width: 642, height: 800 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/acquaventura/logo.webp'], width: 800, height: 244 }, alt: "Logo de Acquaventura", logo: true },
    { type: 'text', html: "<p>En Aquakita llevamos la adrenalina a otro nivel con el nuevo tobogán acuático que diseñamos e instalamos en uno de los destinos más increíbles de Brasil. Una experiencia única que combina velocidad, emoción y seguridad, hecha a la medida para sorprender a todos los visitantes.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/acquaventura/g01.webp'], width: 642, height: 800 },
    { src: f['/src/assets/images/project-details/acquaventura/g02.webp'], width: 642, height: 800 },
    { src: f['/src/assets/images/project-details/acquaventura/g03.webp'], width: 642, height: 800 },
  ].map((image, i) => ({ ...image, alt: "Acquaventura" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
