import { attractionPaths, attractionSubPaths, landingPaths, prerenderPaths, projectPaths } from '@/app/routes'
import { catalogs } from '@/data/catalogs'

/** Every prerendered page, grouped like the site sections. New pages show up automatically. */
export const GROUPS = (() => {
  const sets = [
    ['Atracciones', new Set([...attractionPaths, ...attractionSubPaths])],
    ['Proyectos', new Set(projectPaths)],
    ['Catálogos', new Set(catalogs.map((c) => c.path))],
    ['Landing pages', new Set(landingPaths)],
  ]
  const main = prerenderPaths.filter((path) => !sets.some(([, set]) => set.has(path)))
  return [['Páginas principales', main], ...sets.map(([name, set]) => [name, prerenderPaths.filter((path) => set.has(path))])]
})()

export const ALL_PAGES = prerenderPaths

export const groupOf = (path) => GROUPS.find(([, paths]) => paths.includes(path))?.[0] ?? ''

/** "Contacto | Diseño de toboganes 🌊 AQUAKITA" → "Contacto". */
const cleanTitle = (title) =>
  title
    .replace(/\s*\p{Extended_Pictographic}\uFE0F?\s*/gu, ' | ')
    .split(/\s+[|–—-]\s+|\s*\|\s*/)[0]
    .replace(/\s*aquakita\s*$/i, '')
    .trim()

const sentence = (text) => {
  const lower = text === text.toUpperCase() ? text.toLowerCase() : text
  return lower.charAt(0).toUpperCase() + lower.slice(1)
}

/** Readable name of a page: its real title once analyzed, otherwise built from the URL. */
export function pageName(path, reportEntry) {
  if (path === '/') return 'Inicio'
  const title = reportEntry?.title && cleanTitle(reportEntry.title)
  if (title) return sentence(title)
  return sentence(decodeURI(path).split('/').filter(Boolean).at(-1).replaceAll('-', ' '))
}

export const isEdited = (entry) => Boolean(entry && (entry.title || entry.description || entry.ogTitle || entry.ogDescription || entry.ogImage || entry.canonical || entry.noindex || entry.nofollow))
