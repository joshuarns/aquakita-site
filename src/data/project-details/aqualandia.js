// /proyectos/aqualandia/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/aqualandia/*.webp', { eager: true, import: 'default' })

export default {
  name: "Aqualandia",
  seo: { title: "Aqualandia - Aquakita", description: "Es un parque acuático situado en Benidorm, Alicante. Abrió sus puertas en 1985, siendo el parque acuático más grande de Europa hasta la inauguración el…", image: '/og/proyecto-aqualandia.webp' },
  hero: { src: f['/src/assets/images/project-details/aqualandia/hero.webp'], width: 1067, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/aqualandia/logo.webp'], width: 269, height: 91 }, alt: "Logo de Aqualandia", logo: true },
    { type: 'text', html: "<p>Es un parque acuático situado en Benidorm, Alicante. Abrió sus puertas en 1985, siendo el parque acuático más grande de Europa hasta la inauguración el 15 de septiembre de 2008 del Siam Park en Costa Adeje, Tenerife. Está situado en las faldas de Sierra Helada junto con el parque de animales Mundomar, inaugurado en 1996 y que pertenece al mismo propietario. Aqualandia es un parque muy reconocido.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/aqualandia/g01.webp'], width: 841, height: 600 },
    { src: f['/src/assets/images/project-details/aqualandia/g02.webp'], width: 1067, height: 600 },
    { src: f['/src/assets/images/project-details/aqualandia/g03.webp'], width: 800, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Aqualandia" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
