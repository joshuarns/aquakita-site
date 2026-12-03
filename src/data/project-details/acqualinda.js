// /proyectos/acqualinda/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/acqualinda/*.webp', { eager: true, import: 'default' })

export default {
  name: "Acqualinda",
  seo: { title: "Acqualinda - Aquakita", description: "Llegamos a Brasil nuevamente llevando atracciones para todas las edades desde áreas infantiles hasta los grandes toboganes extremos al gran parque…", image: '/og/proyecto-acqualinda.webp' },
  hero: { src: f['/src/assets/images/project-details/acqualinda/hero.webp'], width: 1600, height: 1194 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/acqualinda/logo.webp'], width: 800, height: 800 }, alt: "Logo de Acqualinda", logo: true },
    { type: 'text', html: "<p>Llegamos a Brasil nuevamente llevando atracciones para todas las edades desde áreas infantiles hasta los grandes toboganes extremos al gran parque ACQUALINDA</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/acqualinda/g01.webp'], width: 1400, height: 986 },
    { src: f['/src/assets/images/project-details/acqualinda/g02.webp'], width: 1400, height: 1074 },
    { src: f['/src/assets/images/project-details/acqualinda/g03.webp'], width: 1400, height: 1045 },
    { src: f['/src/assets/images/project-details/acqualinda/g04.webp'], width: 1400, height: 1059 },
    { src: f['/src/assets/images/project-details/acqualinda/g05.webp'], width: 1400, height: 849 },
    { src: f['/src/assets/images/project-details/acqualinda/g06.webp'], width: 1400, height: 1456 },
    { src: f['/src/assets/images/project-details/acqualinda/g07.webp'], width: 1400, height: 1464 },
    { src: f['/src/assets/images/project-details/acqualinda/g08.webp'], width: 1260, height: 1600 },
    { src: f['/src/assets/images/project-details/acqualinda/g09.webp'], width: 1100, height: 825 },
    { src: f['/src/assets/images/project-details/acqualinda/g10.webp'], width: 1000, height: 620 },
    { src: f['/src/assets/images/project-details/acqualinda/g11.webp'], width: 1400, height: 1035 },
    { src: f['/src/assets/images/project-details/acqualinda/g12.webp'], width: 1400, height: 1472 },
    { src: f['/src/assets/images/project-details/acqualinda/g13.webp'], width: 1280, height: 1600 },
    { src: f['/src/assets/images/project-details/acqualinda/g14.webp'], width: 1400, height: 783 },
  ].map((image, i) => ({ ...image, alt: "Acqualinda" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
