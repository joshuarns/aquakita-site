// /proyectos/toboganes-en-seco-para-giggles-en-monterrey/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/toboganes-en-seco-para-giggles-en-monterrey/*.webp', { eager: true, import: 'default' })

export default {
  name: "Toboganes en seco para Giggles en Monterrey",
  seo: { title: "Toboganes en seco para Giggles en Monterrey - Aquakita", description: "En Aquakita nos apasiona transformar espacios en lugares llenos de diversión y aventura. Un claro ejemplo es nuestro proyecto para Giggles, un salón de…", image: '/og/proyecto-toboganes-en-seco-para-giggles-en-monterrey.webp' },
  hero: { src: f['/src/assets/images/project-details/toboganes-en-seco-para-giggles-en-monterrey/hero.webp'], width: 1600, height: 898 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/toboganes-en-seco-para-giggles-en-monterrey/logo.webp'], width: 800, height: 231 }, alt: "Logo de Toboganes en seco para Giggles en Monterrey", logo: true },
    { type: 'text', html: "<p>En Aquakita nos apasiona transformar espacios en lugares llenos de diversión y aventura. Un claro ejemplo es nuestro proyecto para Giggles, un salón de fiestas infantiles ubicado en Monterrey, Nuevo León, donde diseñamos, fabricamos e instalamos una serie de <b>toboganes en seco personalizados</b> que se han convertido en una de las principales atracciones del establecimiento para niños y familias.</p><p>Con un enfoque en la seguridad, la durabilidad y, sobre todo, la diversión, creamos estructuras coloridas e innovadoras que se integran al concepto lúdico y a la distribución interior del salón. Los diferentes tipos de toboganes fueron adaptados al espacio disponible y a la identidad visual de Giggles, demostrando nuestra capacidad para desarrollar soluciones de entretenimiento de acuerdo con las necesidades y el entorno de cada cliente.</p><p>Gracias a este proyecto, Giggles cuenta con nuevas atracciones que enriquecen la experiencia de sus visitantes y fortalecen su propuesta como espacio para la celebración y el entretenimiento infantil. Este caso demuestra cómo los <b>toboganes en seco para interiores</b> pueden incorporarse a salones de fiestas, centros de entretenimiento familiar y áreas recreativas que buscan ofrecer experiencias más atractivas a sus visitantes.</p><p>En Aquakita diseñamos, fabricamos e instalamos <b>toboganes en seco para proyectos comerciales</b>, adaptándonos a las dimensiones, concepto y necesidades particulares de cada espacio.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/toboganes-en-seco-para-giggles-en-monterrey/g01.webp'], width: 1200, height: 896 },
    { src: f['/src/assets/images/project-details/toboganes-en-seco-para-giggles-en-monterrey/g02.webp'], width: 720, height: 960 },
    { src: f['/src/assets/images/project-details/toboganes-en-seco-para-giggles-en-monterrey/g03.webp'], width: 720, height: 960 },
    { src: f['/src/assets/images/project-details/toboganes-en-seco-para-giggles-en-monterrey/g04.webp'], width: 720, height: 960 },
  ].map((image, i) => ({ ...image, alt: "Toboganes en seco para Giggles en Monterrey" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
