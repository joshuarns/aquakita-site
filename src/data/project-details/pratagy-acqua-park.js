// /proyectos/pratagy-acqua-park/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/pratagy-acqua-park/*.webp', { eager: true, import: 'default' })

export default {
  name: "Pratagy Acqua Park",
  seo: { title: "Pratagy Acqua Park - Aquakita", description: "Ahora nuestro punto de llegada es el PARQUE ACUATICO PRATAGY en pescaria maceio alagoas brasil donde instalamos un gran interactivo y una gran área…", image: '/og/proyecto-pratagy-acqua-park.webp' },
  hero: { src: f['/src/assets/images/project-details/pratagy-acqua-park/hero.webp'], width: 1600, height: 898 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/pratagy-acqua-park/logo.webp'], width: 800, height: 800 }, alt: "Logo de Pratagy Acqua Park", logo: true },
    { type: 'text', html: "<p>Ahora nuestro punto de llegada es el PARQUE ACUATICO PRATAGY en pescaria maceio alagoas brasil donde instalamos un gran interactivo y una gran área infantil</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/pratagy-acqua-park/g01.webp'], width: 1400, height: 916 },
    { src: f['/src/assets/images/project-details/pratagy-acqua-park/g02.webp'], width: 1400, height: 1050 },
    { src: f['/src/assets/images/project-details/pratagy-acqua-park/g03.webp'], width: 1400, height: 1050 },
    { src: f['/src/assets/images/project-details/pratagy-acqua-park/g04.webp'], width: 1200, height: 1600 },
    { src: f['/src/assets/images/project-details/pratagy-acqua-park/g05.webp'], width: 1400, height: 934 },
    { src: f['/src/assets/images/project-details/pratagy-acqua-park/g06.webp'], width: 1067, height: 1600 },
    { src: f['/src/assets/images/project-details/pratagy-acqua-park/g07.webp'], width: 1080, height: 936 },
    { src: f['/src/assets/images/project-details/pratagy-acqua-park/g08.webp'], width: 1024, height: 848 },
    { src: f['/src/assets/images/project-details/pratagy-acqua-park/g09.webp'], width: 720, height: 480 },
    { src: f['/src/assets/images/project-details/pratagy-acqua-park/g10.webp'], width: 1400, height: 786 },
  ].map((image, i) => ({ ...image, alt: "Pratagy Acqua Park" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
