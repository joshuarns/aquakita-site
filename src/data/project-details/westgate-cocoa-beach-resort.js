// /proyectos/westgate-cocoa-beach-resort/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/westgate-cocoa-beach-resort/*.webp', { eager: true, import: 'default' })

export default {
  name: "Westgate Cocoa Beach Resort",
  seo: { title: "Westgate Cocoa Beach Resort - Aquakita", description: "Fuimos parte del cambio de imagen de este resort, al llevarle alegría, diversión y relax para todos sus huéspedes, aquí instalamos un interactivo tipo…", image: '/og/proyecto-westgate-cocoa-beach-resort.webp' },
  hero: { src: f['/src/assets/images/project-details/westgate-cocoa-beach-resort/hero.webp'], width: 900, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/westgate-cocoa-beach-resort/logo.webp'], width: 250, height: 250 }, alt: "Logo de Westgate Cocoa Beach Resort", logo: true },
    { type: 'text', html: "<p>Fuimos parte del cambio de imagen de este resort, al llevarle alegría, diversión y relax para todos sus huéspedes, aquí instalamos un interactivo tipo garner con tinaco tematizado al estilo hawaiano, a doc a todo el ambiente del resort, también se instaló una gran cantidad de aquasprays en el área del interactivo, y varios más alrededor del río lento que también instalamos. Diversión para chicos y grandes.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/westgate-cocoa-beach-resort/g01.webp'], width: 800, height: 600 },
    { src: f['/src/assets/images/project-details/westgate-cocoa-beach-resort/g02.webp'], width: 1059, height: 600 },
    { src: f['/src/assets/images/project-details/westgate-cocoa-beach-resort/g03.webp'], width: 900, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Westgate Cocoa Beach Resort" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
