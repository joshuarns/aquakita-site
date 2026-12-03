// /proyectos/aqualand-agen/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/aqualand-agen/*.webp', { eager: true, import: 'default' })

export default {
  name: "Aqualand Agen",
  seo: { title: "Aqualand Agen - Aquakita", description: "Por primera vez en Francia, llegamos con la ilusión de crear algo grande y diferente, lo logramos al instalar una gran torre de toboganes de lancha…", image: '/og/proyecto-aqualand-agen.webp' },
  hero: { src: f['/src/assets/images/project-details/aqualand-agen/hero.webp'], width: 931, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/aqualand-agen/logo.webp'], width: 350, height: 121 }, alt: "Logo de Aqualand Agen", logo: true },
    { type: 'text', html: "<p>Por primera vez en Francia, llegamos con la ilusión de crear algo grande y diferente, lo logramos al instalar una gran torre de toboganes de lancha, espectaculares los 4 por un lado de la torre los toboganes aquatubo 58 y el tobogan de lancha los cuales tienen un increíble y largo recorrido que te darán gran diversión, por el otro lado están los más extremos que son el tumbler y el toboloco</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/aqualand-agen/g01.webp'], width: 931, height: 600 },
    { src: f['/src/assets/images/project-details/aqualand-agen/g02.webp'], width: 855, height: 600 },
    { src: f['/src/assets/images/project-details/aqualand-agen/g03.webp'], width: 1066, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Aqualand Agen" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
