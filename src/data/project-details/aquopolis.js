// /proyectos/aquopolis/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/aquopolis/*.webp', { eager: true, import: 'default' })

export default {
  name: "Aquopolis",
  seo: { title: "Aquopolis - Aquakita", description: "Aquopolis es un parque acuático ubicado en Mar del Plata Argentina el cual tiene un gran número de atracciones aptas para toda la familia, cuenta con…", image: '/og/proyecto-aquopolis.webp' },
  hero: { src: f['/src/assets/images/project-details/aquopolis/hero.webp'], width: 945, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/aquopolis/logo.webp'], width: 258, height: 112 }, alt: "Logo de Aquopolis", logo: true },
    { type: 'text', html: "<p>Aquopolis es un parque acuático ubicado en Mar del Plata Argentina el cual tiene un gran número de atracciones aptas para toda la familia, cuenta con interactivos, toboganes para todo tipo de aventura desde los normales hasta los extremos y recientemente con la medusa que es un tobogán extremo en el cual giras en el tobogán para salir disparado por un carril hasta llegar al fina emoción total.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/aquopolis/g01.webp'], width: 906, height: 600 },
    { src: f['/src/assets/images/project-details/aquopolis/g02.webp'], width: 800, height: 600 },
    { src: f['/src/assets/images/project-details/aquopolis/g03.webp'], width: 945, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Aquopolis" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
