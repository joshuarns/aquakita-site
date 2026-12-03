// /proyectos/happy-water-park-en-china/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/happy-water-park-en-china/*.webp', { eager: true, import: 'default' })

export default {
  name: "Happy Water Park en China",
  seo: { title: "Happy Water Park en China - Aquakita", description: "Cruzando mar, dando vuelta al mundo llegamos a china para instalar una gran cantidad de torres de toboganes, varios interactivos, varias áreas…", image: '/og/proyecto-happy-water-park-en-china.webp' },
  hero: { src: f['/src/assets/images/project-details/happy-water-park-en-china/hero.webp'], width: 1600, height: 1200 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/happy-water-park-en-china/logo.webp'], width: 300, height: 95 }, alt: "Logo de Happy Water Park en China", logo: true },
    { type: 'text', html: "<p>Cruzando mar, dando vuelta al mundo llegamos a china para instalar una gran cantidad de torres de toboganes, varios interactivos, varias áreas infantiles y un gran rio lento para diversión de todas las familias en el PARQUE HAPPY WATER PARK</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/happy-water-park-en-china/g01.webp'], width: 906, height: 1600 },
    { src: f['/src/assets/images/project-details/happy-water-park-en-china/g02.webp'], width: 1200, height: 1600 },
    { src: f['/src/assets/images/project-details/happy-water-park-en-china/g03.webp'], width: 1400, height: 647 },
    { src: f['/src/assets/images/project-details/happy-water-park-en-china/g04.webp'], width: 1024, height: 683 },
    { src: f['/src/assets/images/project-details/happy-water-park-en-china/g05.webp'], width: 1400, height: 1050 },
    { src: f['/src/assets/images/project-details/happy-water-park-en-china/g06.webp'], width: 1269, height: 713 },
    { src: f['/src/assets/images/project-details/happy-water-park-en-china/g07.webp'], width: 1200, height: 1600 },
    { src: f['/src/assets/images/project-details/happy-water-park-en-china/g08.webp'], width: 1177, height: 788 },
    { src: f['/src/assets/images/project-details/happy-water-park-en-china/g09.webp'], width: 1400, height: 1050 },
    { src: f['/src/assets/images/project-details/happy-water-park-en-china/g10.webp'], width: 539, height: 955 },
    { src: f['/src/assets/images/project-details/happy-water-park-en-china/g11.webp'], width: 1179, height: 786 },
  ].map((image, i) => ({ ...image, alt: "Happy Water Park en China" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
