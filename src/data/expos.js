// Trade shows where Aquakita exhibits (texts from the original /expos/ page; names
// converted from all-caps to normal case, acronyms kept). Logos: src/assets/images/expos/.
const logos = import.meta.glob('/src/assets/images/expos/*.webp', { eager: true, import: 'default' })
const logo = (name) => logos[`/src/assets/images/expos/${name}.webp`]

export const expos = [
  { name: 'CAE Beijing, China', date: 'del 21 al 23 de marzo', venue: 'Centro de Exposiciones Internacionales de China', logo: logo('cae-beijing-2025') },
  { name: 'IAAPA México México DF', date: 'marzo 24-26', venue: 'Hotel Presidente Intercontinental, México D.F.', logo: logo('iaapa-expo-mexico') },
  { name: 'DEAL 2025 Dubai', date: 'abril 8-10', venue: 'Dubai World Trade Center, Dubai', logo: logo('expo-deal-2025') },
  { name: 'ACOLAP Bogotá, Colombia,', date: 'mayo 8-10', venue: 'Agora, Bogota, Colombia', logo: logo('expo-acolap') },
  { name: 'FHS Saudi Arabia, Saudi Arabia', date: 'del 11 al 13 de mayo', venue: 'Mandarin Oriental Al Faisaliah Riyadh', logo: logo('fhs-saudi-arabia') },
  { name: 'Sindepat Summit Campos de Jordão Brasil', date: 'mayo 14-16', venue: 'Campos do Jordão, Brasil', logo: logo('expo-sindepat') },
  { name: 'ICSC, Las Vegas Nevada, EEUU', date: 'del 18 al 20 de mayo', venue: 'Centro de Convenciones de las Vegas', logo: logo('icsc-las-vegas') },
  { name: 'SEA Expo, Arabia Saudita', date: 'del 20 al 22 de mayo', venue: 'Riyadh, Front, Saudi Arabia', logo: logo('sea-expo') },
  {
    name: 'IAAPA Asia Shanghai, China',
    date: 'julio 1-3',
    venue: 'Nuevo Centro Internacional de Exposiciones de Shanghai (SNIEC) 2345 Longyang Road, Pudong New Area, Shanghai, China',
    logo: logo('iaapa-expo-asia'),
  },
  { name: 'Theme Park Vietnam, Ho Chi Ming, Vietnam', date: 'del 27 al 25 de agosto.', venue: 'The Adora Center, 431 Hoang van Thu St.', logo: logo('theme-park-vietnam') },
  { name: 'AMPABA, Cancún, QR.', date: 'del 27 al 29 de agosto', venue: 'Por definir', logo: logo('ampaba') },
  { name: 'Equipotel, Sao Paulo Brasil', date: 'del 16 al 19 de sep.', venue: 'Expo Center Norte, San Paulo, Brasil', logo: logo('equipotel') },
  { name: 'NRPA 2025, Orlando FL.', date: 'del 16 al 17 de septiembre', venue: 'Orange County Convention Center (Orlando, Florida)', logo: logo('nrpa-2025') },
  { name: 'IAAPA Europa, Barcelona', date: 'del 22 al 26 de septiembre', venue: 'Fira Gran Via Exhibition Center, Barcelona, España', logo: logo('iaapa-expo-europa') },
  { name: 'ANRP, México,', date: 'sin fecha aún', venue: 'Por definir', logo: logo('anrp') },
  { name: 'WWA EE.UU. Orlando, FL USA', date: 'octubre 20-23', venue: 'Walt Disney World Resort, Orlando, FL. EE.UU', logo: logo('expo-wwashow') },
  {
    name: 'International Pool & Spa Patio Las Vegas EE.UU.',
    date: 'octubre 22-24',
    venue: 'POOLISPA PATIO Las Vegas Convention Center, South Hall, Las Vegas NV',
    logo: logo('expo-international'),
  },
  { name: 'Pool Wellness Outdoor, Barcelona,', date: 'del 17 al 18 de nov.', venue: 'Recinto Gran Via - Barcelona', logo: logo('pool-wellness-outdoor') },
  { name: 'IAAPA, Orlando FL.', date: 'del 17 al 21 de noviembre', venue: 'Orange County Convention Center', logo: logo('iaapa-expo-florida') },
  { name: 'Leisure, Japón', date: '26 al 28 de noviembre', venue: 'Tokio Big Sight - East Hall', logo: logo('leisure') },
]
