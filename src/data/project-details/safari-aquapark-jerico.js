// /proyectos/safari-aquapark-jerico/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/safari-aquapark-jerico/*.webp', { eager: true, import: 'default' })

export default {
  name: "Safari Aquapark Jerico",
  seo: { title: "Safari Aquapark Jerico - Aquakita", description: "En Aquakita transformamos la diversión en una experiencia inolvidable con la construcción del espectacular Safari Aquapark , un parque acuático…", image: '/og/proyecto-safari-aquapark-jerico.webp' },
  hero: { src: f['/src/assets/images/project-details/safari-aquapark-jerico/hero.webp'], width: 1005, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/safari-aquapark-jerico/logo.webp'], width: 200, height: 153 }, alt: "Logo de Safari Aquapark Jerico", logo: true },
    { type: 'text', html: "<p>En <b>Aquakita </b>transformamos la diversión en una experiencia inolvidable con la construcción del espectacular <b>Safari Aquapark</b>, un parque acuático temático que combina naturaleza, emoción y entretenimiento para toda la familia.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/safari-aquapark-jerico/g01.webp'], width: 1005, height: 600 },
    { src: f['/src/assets/images/project-details/safari-aquapark-jerico/g02.webp'], width: 900, height: 600 },
    { src: f['/src/assets/images/project-details/safari-aquapark-jerico/g03.webp'], width: 800, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Safari Aquapark Jerico" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
