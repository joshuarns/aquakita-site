// /proyectos/royalton-splash/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/royalton-splash/*.webp', { eager: true, import: 'default' })

export default {
  name: "Royalton Splash",
  seo: { title: "Royalton Splash - Aquakita", description: "Una vez más en Cancún ahora en el parque acuático ROYALTON SPLASH del hotel ROYALTON SPLASH RIVIERA con dos torres de toboganes extremos, un gran…", image: '/og/proyecto-royalton-splash.webp' },
  hero: { src: f['/src/assets/images/project-details/royalton-splash/hero.webp'], width: 1600, height: 1200 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/royalton-splash/logo.webp'], width: 483, height: 214 }, alt: "Logo de Royalton Splash", logo: true },
    { type: 'text', html: "<p>Una vez más en Cancún ahora en el parque acuático ROYALTON SPLASH del hotel ROYALTON SPLASH RIVIERA con dos torres de toboganes extremos, un gran interactivo y una área infantil con varias figuras tirachorros</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/royalton-splash/g01.webp'], width: 1024, height: 769 },
    { src: f['/src/assets/images/project-details/royalton-splash/g02.webp'], width: 1080, height: 1350 },
    { src: f['/src/assets/images/project-details/royalton-splash/g03.webp'], width: 1400, height: 932 },
    { src: f['/src/assets/images/project-details/royalton-splash/g04.webp'], width: 1400, height: 1050 },
    { src: f['/src/assets/images/project-details/royalton-splash/g05.webp'], width: 1400, height: 1050 },
    { src: f['/src/assets/images/project-details/royalton-splash/g06.webp'], width: 1280, height: 720 },
    { src: f['/src/assets/images/project-details/royalton-splash/g07.webp'], width: 1190, height: 881 },
    { src: f['/src/assets/images/project-details/royalton-splash/g08.webp'], width: 1400, height: 933 },
  ].map((image, i) => ({ ...image, alt: "Royalton Splash" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
