// /proyectos/bourbon-cataratas-do-iguacu-resort/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/bourbon-cataratas-do-iguacu-resort/*.webp', { eager: true, import: 'default' })

export default {
  name: "Bourbon Cataratas do Iguaçu Resort",
  seo: { title: "Bourbon Cataratas do Iguaçu Resort - Aquakita", description: "Llegamos una vez más a Brasil, esta vez a Foz do Iguaçu – Paraná‎ para instalar un interactivo nuevo el T-400, que cuenta con un tinaco, 3 diferentes…", image: '/og/proyecto-bourbon-cataratas-do-iguacu-resort.webp' },
  hero: { src: f['/src/assets/images/project-details/bourbon-cataratas-do-iguacu-resort/hero.webp'], width: 900, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/bourbon-cataratas-do-iguacu-resort/logo.webp'], width: 250, height: 163 }, alt: "Logo de Bourbon Cataratas do Iguaçu Resort", logo: true },
    { type: 'text', html: "<p>Llegamos una vez más a Brasil, esta vez a Foz do Iguaçu – Paraná‎ para instalar un interactivo nuevo el T-400, que cuenta con un tinaco, 3 diferentes toboganes , aquasprays y tres palma Lluvia que será todo un espectáculo lleno de agua por todos lados, tematizado a doc con el ambiente.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/bourbon-cataratas-do-iguacu-resort/g01.webp'], width: 1200, height: 600 },
    { src: f['/src/assets/images/project-details/bourbon-cataratas-do-iguacu-resort/g02.webp'], width: 1200, height: 600 },
    { src: f['/src/assets/images/project-details/bourbon-cataratas-do-iguacu-resort/g03.webp'], width: 900, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Bourbon Cataratas do Iguaçu Resort" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
