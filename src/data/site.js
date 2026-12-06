import flagMx from '@/assets/images/flags/mexico.svg'
import flagUs from '@/assets/images/flags/eua.svg'
import flagBr from '@/assets/images/flags/brasil.svg'
import flagKr from '@/assets/images/flags/korea.svg'
import flagAr from '@/assets/images/flags/arabe.svg'
import flagFr from '@/assets/images/flags/france.svg'

/** Global company data shared by header, footer and contact widgets. */
export const SITE_URL = 'https://aquakita.com'

export const company = {
  name: 'AQUAKITA',
  legalName: 'Aquakita',
  email: 'ventas@aquakita.com',
  phone: { label: '+52 81-4844-2270', href: 'tel:+528148442270' },
  whatsapp: {
    label: '+52 81-2002-9781',
    number: '5218120029781',
    message:
      'Hola, estoy consultando Aquakita y quisiera recibir más información.\n\nPágina consultada: https://aquakita.com/',
  },
  privacyUrl: '/aviso-de-privacidad/',
  developer: { name: 'Proyecto Publicitario', url: 'https://www.proyectopublicitario.com' },
}

export const whatsappUrl = (message = company.whatsapp.message) =>
  `https://wa.me/${company.whatsapp.number}?text=${encodeURIComponent(message)}`

/**
 * Main navigation. Internal paths mirror the WordPress permalinks so links keep
 * working (and SEO is preserved) as the rest of the pages get migrated.
 */
export const navigation = [
  { label: 'Inicio', to: '/' },
  {
    label: 'Nosotros',
    children: [{ label: 'Accesorios', to: '/accesorios/' }],
  },
  {
    label: 'Servicios',
    children: [
      { label: 'Diseño y construcción de parques acuáticos', to: '/diseno-y-construccion-de-parques-acuaticos/' },
      { label: 'Mantenimiento', to: '/mantenimiento-parques-acuaticos/' },
    ],
  },
  {
    label: 'Atracciones',
    children: [
      { label: 'Toboganes acuáticos', to: '/toboganes/' },
      { label: 'Toboganes en seco', to: '/toboganes/toboganes-en-seco/' },
      { label: 'Albercas de olas', to: '/albercas/' },
      { label: 'Albercas de surf', to: '/albercas/albercas-de-surf/' },
      { label: 'Ríos lentos y rápidos', to: '/rios/' },
      { label: 'Juegos interactivos acuáticos', to: '/interactivos/' },
      { label: 'Juegos infantiles acuáticas', to: '/areas-infantiles-acuaticas/' },
      { label: 'Estructuras temáticas y decorativas', to: '/esructuras-tematicas-y-decorativas/' },
    ],
  },
  { label: 'Proyectos', to: '/proyectos/' },
  { label: 'Catálogos', to: '/catalogos/' },
  { label: 'Expos', to: '/expos/' },
]

/** Language switcher — each language lives in its own WordPress install for now. */
export const languages = [
  { code: 'es', label: 'Español', flag: flagMx, href: import.meta.env.BASE_URL },
  { code: 'en', label: 'English', flag: flagUs, href: 'https://aquakita.com/en/' },
  { code: 'pt', label: 'Português', flag: flagBr, href: 'https://aquakita.com/br/' },
  { code: 'ko', label: '한국어', flag: flagKr, href: 'https://aquakita.com/kr/' },
  { code: 'ar', label: 'العربية', flag: flagAr, href: 'https://aquakita.com/ar/' },
  { code: 'fr', label: 'Français', flag: flagFr, href: 'https://aquakita.com/fr/' },
]

/** International offices shown in the footer. */
export const offices = [
  {
    country: 'México', countryCode: 'MX',
    phones: ['+52 (81)4844-2269', '+52 (81)4844-2270'],
    address: ['Camino a Pedreras, San Martin', 'Km 1 S/N Escobedo, N.L.', 'México, C.P. 66050'],
  },
  {
    country: 'USA', countryCode: 'US',
    phones: ['(407) 505-9228'],
    address: ['14429 Wabasso Lp', 'Orlando FL', '34787'],
  },
  {
    country: 'España', countryCode: 'ES',
    phones: ['(0034) 629 44 26 85'],
    address: ['Avda. Fuentemar, No. 16.', 'Edificio FUENTEMAR Of. 9-', 'ACP. 28820 Coslada-Madrid'],
  },
  {
    country: 'Brasil', countryCode: 'BR',
    phones: ['+55 21 972 799228'],
    address: ['Rua Holanda 1531 Boa Vista', 'Curitiba. PR 8540-040'],
  },
  {
    country: 'Korea', countryCode: 'KR',
    phones: ['+82 109 750-7470'],
    address: ['Yongin-si, Gihueng-goo,', 'Bojung-ro, 114 Bungil, 34-7.', 'Post-code 16900'],
  },
]
