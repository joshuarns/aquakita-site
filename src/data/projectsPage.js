// Projects shown on /proyectos/ (names converted from all-caps to normal case).
// Images: src/assets/images/projects-page/<slug>.webp — each card links to its detail page (src/data/project-details/<slug>.js).

const files = import.meta.glob('/src/assets/images/projects-page/*.webp', { eager: true, import: 'default' })

const project = (slug, name, width, height, location) => ({
  slug,
  name,
  location,
  to: `/proyectos/${slug}/`,
  image: { src: files[`/src/assets/images/projects-page/${slug}.webp`], width, height },
})

export const projectTabs = [
  {
    id: 'parques',
    label: 'Parques Aquáticos',
    projects: [
      project('acqualinda', 'Acqualinda', 1024, 768),
      project('happy-water-park-en-china', 'Happy Water Park en China', 1024, 768),
      project('pratagy-acqua-park', 'Pratagy Acqua Park', 1024, 670),
      project('royalton-splash', 'Royalton Splash', 1024, 682),
      project('xplor-by-xcaret', 'Xplor by Xcaret', 1024, 576),
      project('acquaventura', 'Acquaventura', 642, 800),
      project('acquabeat', 'Acquabeat', 1024, 683),
      project('aquadiver', 'Aquadiver', 900, 600),
      project('aqualand-agen', 'Aqualand Agen', 931, 600),
      project('aqualandia', 'Aqualandia', 1024, 576),
      project('aqualeon', 'Aqualeon', 900, 600),
      project('aquopolis', 'Aquopolis', 800, 600),
      project('bourbon-cataratas-do-iguacu-resort', 'Bourbon Cataratas de Iguacu', 1024, 512),
      project('dolfinarium-harderwijk', 'Dolfinarium Harderwijk', 804, 600),
      project('illa-fantasia', 'Illa Fantasia', 1024, 568),
      project('pirates-cove-fun-zone', 'Pirates Cove Fun Zone', 900, 600),
      project('safari-aquapark-jerico', 'Safari Aquapark', 1005, 600),
      project('thermas-dos-laranjais', 'Thermas dos Laranjais', 847, 600),
      project('water-world', 'Water World', 800, 600),
      project('westgate-cocoa-beach-resort', 'Westgate Cocoa Beach', 900, 600),
      project('parque-acuatico-xocomil', 'Xocomil', 891, 600),
    ],
  },
  {
    id: 'toboganes-en-seco',
    label: 'Toboganes en Seco',
    projects: [
      project('toboganes-en-seco-para-giggles-en-monterrey', 'Toboganes en Seco para Giggles', 1024, 765, 'Monterrey, Nuevo León'),
      project('tobogan-en-seco-para-patio-batel-en-brasil', 'Tobogán en Seco para Patio Batel', 1024, 575, 'Curitiba, Brasil'),
      project('toboganes-en-seco-para-splash-shark-en-texas', 'Toboganes en Seco para Splash Shark', 900, 600, 'Cedar Park, Texas, EE. UU.'),
    ],
  },
]
