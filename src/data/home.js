import about1 from '@/assets/images/about/about-1.webp'
import about2 from '@/assets/images/about/about-2.webp'
import about3 from '@/assets/images/about/about-3.webp'

import iconToboganes from '@/assets/images/attractions/icon-toboganes.png'
import iconOlas from '@/assets/images/attractions/icon-olas.png'
import iconSurf from '@/assets/images/attractions/icon-surf.png'
import iconRios from '@/assets/images/attractions/icon-rios.png'
import iconInteractivos from '@/assets/images/attractions/icon-interactivos.png'
import iconInfantiles from '@/assets/images/attractions/icon-infantiles.png'
import iconTematicas from '@/assets/images/attractions/icon-tematicas.png'
import iconSeco from '@/assets/images/attractions/icon-seco.png'
import iconSuperline from '@/assets/images/attractions/icon-superline.png'

import imgToboganes from '@/assets/images/attractions/toboganes.webp'
import imgOlas from '@/assets/images/attractions/olas.webp'
import imgSurf from '@/assets/images/attractions/surf.webp'
import imgRios from '@/assets/images/attractions/rios.webp'
import imgInteractivos from '@/assets/images/attractions/interactivos.webp'
import imgInfantiles from '@/assets/images/attractions/infantiles.webp'
import imgTematicas from '@/assets/images/attractions/tematicas.webp'
import imgSeco from '@/assets/images/attractions/seco.webp'
import imgSuperline from '@/assets/images/attractions/superline.webp'

import clientAcquabeat from '@/assets/images/clients/acquabeat.png'
import clientAcqualinda from '@/assets/images/clients/acqualinda.png'
import clientAcquaMotion from '@/assets/images/clients/acqua-motion-gramado.png'
import clientElIdilio from '@/assets/images/clients/acuapark-el-idilio.png'
import clientAquadriver from '@/assets/images/clients/aquadriver.png'

import projectHappyWater from '@/assets/images/projects/happy-water-village.jpg'
import projectRoyalton from '@/assets/images/projects/royalton-splash-rivera.jpg'
import projectXplore from '@/assets/images/projects/xplore.jpg'

export const hero = {
  eyebrow: 'Más de 38 Años de Experiencia',
  title: 'Empresa Internacional de Diseño y Construcción de Parques Acuáticos',
  description:
    'Somos una Compañia Reconocida Internacionalmente por el Diseño, Planeación y Construcción de Parques Acuáticos de Clase Mundial.',
  video: { youtubeId: 'Ah3_tI74mMo', start: 22, end: 40 },
  actions: [
    { label: 'CONTÁCTANOS', to: '/contacto/', variant: 'accent' },
    { label: '¿TIENES ALGUNA DUDA?', to: '/contacto/', variant: 'secondary' },
  ],
}

export const stats = [
  { icon: 'Globe', value: '+2500', label: 'Instalaciones en todo el mundo' },
  { icon: 'User', value: '+600', label: 'Profesionales calificados' },
  { icon: 'ThumbsUp', value: '+3000', label: 'Clientes satisfechos' },
  { icon: 'ShieldCheck', value: 'Estándares Internacionales', label: 'ASTM, EUR.1, CECEI' },
]

export const about = {
  kicker: 'Sobre Aquakita',
  title: 'Expertos en Diseño, Ingeniería y Construcción de Parques Acuáticos',
  description:
    'Aquakita es una empresa global especializada en el diseño, la ingeniería y la construcción de parques acuáticos. Trabajamos con desarrolladores e inversionistas para crear proyectos de entretenimiento acuático rentables y de alto rendimiento en todo el mundo.',
  services: [
    ['Estudio de Factibilidad', 'Master Planning', 'Diseño', 'Ingeniería'],
    ['Fabricación', 'Construcción', 'Instalación', 'Puesta en Marcha'],
  ],
  badge: '+38 Años de Experiencia',
  images: {
    top: { src: about1, alt: 'Torre de toboganes acuáticos en espiral diseñados y fabricados por Aquakita' },
    bottom: { src: about2, alt: 'Vista aérea de un parque acuático techado construido por Aquakita' },
    main: { src: about3, alt: 'Visitante disfrutando de un tobogán acuático en un parque construido por Aquakita' },
  },
}

export const attractionsIntro = {
  title: 'Atracciones y Soluciones Acuáticas',
  description:
    'Contamos con una amplia variedad de atracciones acuáticas, diseñadas para atraer visitantes, enriquecer la oferta de entretenimiento y aumentar el atractivo de cada proyecto.',
}

export const attractions = [
  { title: 'Toboganes Acuáticos', icon: iconToboganes, image: imgToboganes, alt: 'Niños bajando por toboganes acuáticos fabricados por Aquakita', to: '/toboganes/' },
  { title: 'Albercas de Olas', icon: iconOlas, image: imgOlas, alt: 'Personas en flotadores disfrutando una alberca de olas', to: '/albercas/' },
  { title: 'Albercas de Surf', icon: iconSurf, image: imgSurf, alt: 'Niña surfeando en una alberca de surf con ola artificial', to: '/albercas/albercas-de-surf/', tone: 'accent' },
  { title: 'Ríos Lentos y Rápidos', icon: iconRios, image: imgRios, alt: 'Familia recorriendo un río lento en flotador', to: '/rios/' },
  { title: 'Juegos Interactivos Acuáticos', icon: iconInteractivos, image: imgInteractivos, alt: 'Estructura de juegos interactivos acuáticos con toboganes y cubetas', to: '/interactivos/' },
  { title: 'Áreas Infantiles Acuáticas', icon: iconInfantiles, image: imgInfantiles, alt: 'Área infantil acuática con palmeras en un hotel', to: '/areas-infantiles-acuaticas/' },
  { title: 'Estructuras Temáticas y Decorativas', icon: iconTematicas, image: imgTematicas, alt: 'Escultura temática de dragón junto a un río en un parque acuático', to: '/esructuras-tematicas-y-decorativas/' },
  { title: 'Toboganes en Seco', icon: iconSeco, image: imgSeco, alt: 'Toboganes en seco de colores en un parque de diversiones techado', to: '/toboganes/toboganes-en-seco/' },
  { title: 'Super Line', icon: iconSuperline, image: imgSuperline, alt: 'Visitantes en el tobogán multipista Super Line', to: '/toboganes/super-line/' },
]

export const clientsIntro = {
  title: 'Nuestros Proyectos No Tienen Frontera',
  description:
    'Hemos desarrollado proyectos de diseño y construcción de parques acuáticos para hoteles, resorts, parques municipales, desarrolladores turísticos y empresas de entretenimiento en diversos países.',
}

export const clients = [
  { name: 'Acquabeat', logo: clientAcquabeat },
  { name: 'Acqualinda', logo: clientAcqualinda },
  { name: 'Acqua Motion Gramado', logo: clientAcquaMotion },
  { name: 'Acuapark El Idilio', logo: clientElIdilio },
  { name: 'Aquadriver', logo: clientAquadriver },
]

export const recentProjectsIntro = {
  title: 'Proyectos Recientes De Parques Acuáticos',
  description:
    'Explora los proyectos de diseño y construcción de parques acuáticos que respaldan nuestra trayectoria y experiencia internacional en la industria acuática.',
  cta: { label: 'VER TODOS LOS PROYECTOS', to: '/proyectos/' },
}

export const recentProjects = [
  { name: 'Happy Water Village', image: projectHappyWater, alt: 'Vista aérea de los toboganes del parque acuático Happy Water Village, construido por Aquakita' },
  { name: 'Royalton Splash Riviera', image: projectRoyalton, alt: 'Área de juegos interactivos acuáticos del proyecto Royalton Splash Riviera, construida por Aquakita' },
  { name: 'Xplore', image: projectXplore, alt: 'Vista aérea de los toboganes del parque acuático Xplore, construido por Aquakita' },
]

export const turnkey = {
  title: 'Soluciones Llave en Mano para Parques Acuáticos',
  description:
    'Desde el diseño hasta la inauguración, entregamos proyectos acuáticos innovadores, seguros y rentables, listos para operar.',
  cta: { label: 'SOLICITA UNA PROPUESTA', to: '/contacto/' },
}

export const contactIntro = {
  title: '¿Estás Listo Para Invertir En Esta Excelente Oportunidad de Negocio?',
  description:
    'Nuestro equipo de expertos en diseño y construcción de parques acuáticos está listo para asesorarte.',
}
