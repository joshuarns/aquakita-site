// /proyectos/tobogan-en-seco-para-patio-batel-en-brasil/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/tobogan-en-seco-para-patio-batel-en-brasil/*.webp', { eager: true, import: 'default' })

export default {
  name: "Tobogán en seco para Patio Batel en Brasil",
  seo: { title: "Tobogán en seco para Patio Batel en Brasil - Aquakita", description: "Tobogán en seco – Centro Comercial Pátio Batel, Brasil Aquakita tuvo el honor de colaborar con el prestigioso Centro Comercial Pátio Batel, en…", image: '/og/proyecto-tobogan-en-seco-para-patio-batel-en-brasil.webp' },
  hero: { src: f['/src/assets/images/project-details/tobogan-en-seco-para-patio-batel-en-brasil/hero.webp'], width: 1600, height: 898 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/tobogan-en-seco-para-patio-batel-en-brasil/logo.webp'], width: 452, height: 164 }, alt: "Logo de Tobogán en seco para Patio Batel en Brasil", logo: true },
    { type: 'text', html: "<p>Tobogán en seco – Centro Comercial Pátio Batel, Brasil</p><p>Aquakita tuvo el honor de colaborar con el prestigioso Centro Comercial Pátio Batel, en Curitiba, Brasil, con la instalación de un tobogán en seco en el área central; el cual sale del 3er nivel y llega al 1er nivel. Este proyecto combinó diseño moderno, funcionalidad y seguridad, creando una experiencia divertida para los más pequeños dentro de un entorno comercial de alto nivel.</p><p>El tobogán fue diseñado para integrarse estéticamente con el espacio, aportando un toque lúdico sin romper con la elegancia del centro. Una solución recreativa que eleva la experiencia del visitante y demuestra cómo un solo elemento puede marcar la diferencia.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/tobogan-en-seco-para-patio-batel-en-brasil/g01.webp'], width: 1000, height: 1500 },
    { src: f['/src/assets/images/project-details/tobogan-en-seco-para-patio-batel-en-brasil/g02.webp'], width: 1000, height: 1500 },
    { src: f['/src/assets/images/project-details/tobogan-en-seco-para-patio-batel-en-brasil/g03.webp'], width: 1000, height: 1500 },
    { src: f['/src/assets/images/project-details/tobogan-en-seco-para-patio-batel-en-brasil/g04.webp'], width: 1400, height: 933 },
    { src: f['/src/assets/images/project-details/tobogan-en-seco-para-patio-batel-en-brasil/g05.webp'], width: 1400, height: 933 },
  ].map((image, i) => ({ ...image, alt: "Tobogán en seco para Patio Batel en Brasil" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
