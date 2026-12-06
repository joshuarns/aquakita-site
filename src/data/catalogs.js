import toboganesAcuaticos from '@/assets/images/catalogs/toboganes-acuaticos.webp'
import toboganesInteractivos from '@/assets/images/catalogs/toboganes-interactivos.webp'
import areasInfantiles from '@/assets/images/catalogs/areas-infantiles-acuaticas.webp'
import toboganesResidenciales from '@/assets/images/catalogs/toboganes-residenciales.webp'
import albercasRios from '@/assets/images/catalogs/albercas-y-rios.webp'
import toboganesSeco from '@/assets/images/catalogs/toboganes-en-seco-resbaladillas.webp'
import accesorios from '@/assets/images/catalogs/accesorios-para-parques-acuaticos.webp'

/**
 * Downloadable catalogs. The PDFs live in public/ under the SAME path WordPress used
 * (/wp-content/uploads/2025/05/…) so links already indexed by Google keep working.
 */
const pdf = (file) => `${import.meta.env.BASE_URL}wp-content/uploads/2025/05/${file}.pdf`

const heroes = import.meta.glob('/src/assets/images/catalogs/hero-*.webp', { eager: true, import: 'default' })
const hero = (slug) => heroes[`/src/assets/images/catalogs/hero-${slug}.webp`]

/** Each catalog also has its own page, /catalogos/catalogo-<slug>/, with the same URL as WordPress. */
const page = (slug, heading) => ({ path: `/catalogos/catalogo-${slug}/`, heading, hero: hero(slug) })

export const catalogs = [
  { title: 'Toboganes para Parques Acuáticos', cover: toboganesAcuaticos, file: pdf('TOBOGANES-ACUATICOS-1'), size: '24 MB', pages: 82, ...page('toboganes-para-parques-acuaticos', 'Toboganes para Parques Acuáticos') },
  { title: 'Toboganes Interactivos Acuáticos', cover: toboganesInteractivos, file: pdf('TOBOGANES-INTERACTIVOS'), size: '19 MB', pages: 64, ...page('toboganes-interactivos-acuaticos', 'Catálogo de Toboganes Interactivos') },
  { title: 'Áreas Infantiles Acuáticas', cover: areasInfantiles, file: pdf('AREAS-INFANTILES-ACUATICAS'), size: '12 MB', pages: 48, ...page('areas-infantiles-acuaticas', 'Catálogo de Áreas Infantiles') },
  { title: 'Toboganes Residenciales', cover: toboganesResidenciales, file: pdf('TOBOGANES-RESIDENCIALES'), size: '2.5 MB', pages: 12, ...page('toboganes-residenciales', 'Catálogo de Toboganes Residenciales') },
  { title: 'Albercas y Ríos para Parques Acuáticos', cover: albercasRios, file: pdf('ALBERCAS-Y-RIOS'), size: '9 MB', pages: 32, ...page('albercas-y-rios-para-parques-acuaticos', 'Catálogo de Albercas y Ríos') },
  { title: 'Toboganes en Seco Resbaladillas', cover: toboganesSeco, file: pdf('TOBOGANES-EN-SECO-RESBALADILLAS'), size: '2.5 MB', pages: 12, ...page('toboganes-en-seco-y-resbaladillas', 'Toboganes en Seco y Resbaladillas') },
  { title: 'Accesorios para Parques Aquáticos', cover: accesorios, file: pdf('ACCESORIOS-PARA-PARQUES-ACUATICOS'), size: '9 MB', pages: 48, ...page('accesorios-para-parques-acuaticos', 'Catálogo de Accesorios') },
]
