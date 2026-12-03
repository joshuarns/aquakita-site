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
const pdf = (file) => `/wp-content/uploads/2025/05/${file}.pdf`

export const catalogs = [
  { title: 'Toboganes para Parques Acuáticos', cover: toboganesAcuaticos, file: pdf('TOBOGANES-ACUATICOS-1'), size: '61 MB' },
  { title: 'Toboganes Interactivos Acuáticos', cover: toboganesInteractivos, file: pdf('TOBOGANES-INTERACTIVOS'), size: '50 MB' },
  { title: 'Áreas Infantiles Acuáticas', cover: areasInfantiles, file: pdf('AREAS-INFANTILES-ACUATICAS'), size: '30 MB' },
  { title: 'Toboganes Residenciales', cover: toboganesResidenciales, file: pdf('TOBOGANES-RESIDENCIALES'), size: '6 MB' },
  { title: 'Albercas y Ríos para Parques Acuáticos', cover: albercasRios, file: pdf('ALBERCAS-Y-RIOS'), size: '24 MB' },
  { title: 'Toboganes en Seco Resbaladillas', cover: toboganesSeco, file: pdf('TOBOGANES-EN-SECO-RESBALADILLAS'), size: '6 MB' },
  { title: 'Accesorios para Parques Aquáticos', cover: accesorios, file: pdf('ACCESORIOS-PARA-PARQUES-ACUATICOS'), size: '23 MB' },
]
