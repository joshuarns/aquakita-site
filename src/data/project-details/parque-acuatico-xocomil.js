// /proyectos/parque-acuatico-xocomil/ — content extracted from the original WordPress page (texts unchanged; all-caps titles in normal case).
const f = import.meta.glob('/src/assets/images/project-details/parque-acuatico-xocomil/*.webp', { eager: true, import: 'default' })

export default {
  name: "Parque Acuático Xocomil",
  seo: { title: "Parque Acuático Xocomil - Aquakita", description: "Es un parque ubicado en Quetzaltenango por la costa sur de Guatemala, en donde puedes disfrutar los más impresionantes juegos acuáticos en medio de una…", image: '/og/proyecto-parque-acuatico-xocomil.webp' },
  hero: { src: f['/src/assets/images/project-details/parque-acuatico-xocomil/hero.webp'], width: 891, height: 600 },
  intro: [
    { type: 'image', ...{ src: f['/src/assets/images/project-details/parque-acuatico-xocomil/logo.webp'], width: 350, height: 175 }, alt: "Logo de Parque Acuático Xocomil", logo: true },
    { type: 'text', html: "<p>Es un parque ubicado en Quetzaltenango por la costa sur de Guatemala, en donde puedes disfrutar los más impresionantes juegos acuáticos en medio de una exuberante vegetación y ambiente que nos muestra la imponente arquitectura Maya, asimismo lo más moderno en equipo, instalaciones y comodidades de un parque Acuático de clase Mundial. En 1998 la Asociación Mundial de Parques Acuáticos (WWA) le otorgó un reconocimiento como el mejor Parque Acuático del mundo en la categoría de Innovación.</p>" },
  ],
  gallery: [
    { src: f['/src/assets/images/project-details/parque-acuatico-xocomil/g01.webp'], width: 889, height: 600 },
    { src: f['/src/assets/images/project-details/parque-acuatico-xocomil/g02.webp'], width: 902, height: 600 },
    { src: f['/src/assets/images/project-details/parque-acuatico-xocomil/g03.webp'], width: 891, height: 600 },
  ].map((image, i) => ({ ...image, alt: "Parque Acuático Xocomil" + ` – proyecto de Aquakita, imagen ${i + 1}` })),
}
