// /proyectos/dolfinarium-harderwijk/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/dolfinarium-harderwijk/*.webp', { eager: true, import: 'default' })

export default {
  name: "Dolfinarium Harderwijk",
  seo: { title: "Dolfinarium Harderwijk - Aquakita", description: "Llagamos a Holanda, al delfinario harderwijk es el hogar de uno de nuestros interactivos, el T-600, con una tematización tipo casitas de campo, y…", image: '/og/proyecto-dolfinarium-harderwijk.webp' },
  hero: { src: f['/src/assets/images/project-details/dolfinarium-harderwijk/hero.webp'], width: 900, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/dolfinarium-harderwijk/logo.webp'], width: 250, height: 250 }, alt: "Logo de Dolfinarium Harderwijk", logo: true },
    { type: 'text', html: "<p>Llagamos a Holanda, al delfinario harderwijk es el hogar de uno de nuestros interactivos, el T-600, con una tematización tipo casitas de campo, y colores de tierra que va acorde al lugar y que hacen resaltar todos los toboganes y el imponente tinaco, mucha agua y muchos toboganes de varios tipos que darán diversión a toda la familia.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/dolfinarium-harderwijk/g01.webp'], width: 900, height: 600 },
    { src: f['/src/assets/images/project-details/dolfinarium-harderwijk/g02.webp'], width: 1050, height: 600 },
    { src: f['/src/assets/images/project-details/dolfinarium-harderwijk/g03.webp'], width: 804, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Dolfinarium Harderwijk" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
