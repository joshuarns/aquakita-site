// /proyectos/aquadiver/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/aquadiver/*.webp', { eager: true, import: 'default' })

export default {
  name: "Aquadiver",
  seo: { title: "Aquadiver - Aquakita", description: "Parque acuático situado en Platja d’Aro, Girona, España, aquí usted podrá disfrutar de diferentes atracciones cómo: piscinas de olas, ríos rápidos…", image: '/og/proyecto-aquadiver.webp' },
  hero: { src: f['/src/assets/images/project-details/aquadiver/hero.webp'], width: 900, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/aquadiver/logo.webp'], width: 250, height: 90 }, alt: "Logo de Aquadiver", logo: true },
    { type: 'text', html: "<p>Parque acuático situado en Platja d’Aro, Girona, España, aquí usted podrá disfrutar de diferentes atracciones cómo: piscinas de olas, ríos rápidos, toboganes, kamikazes y las fantásticas pistas blandas. Un conjunto de atracciones orientadas tanto para público infantil como para el adulto</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/aquadiver/g01.webp'], width: 1400, height: 594 },
    { src: f['/src/assets/images/project-details/aquadiver/g02.webp'], width: 889, height: 553 },
    { src: f['/src/assets/images/project-details/aquadiver/g03.webp'], width: 900, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Aquadiver" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
