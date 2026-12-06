/**
 * Page inventory: one row per URL that `npm run build` prerendered, with its type, SEO title,
 * description and the source file that holds its content.
 *
 * - `buildInventory()` is used by scripts/prerender.mjs to publish the internal page /inventario/.
 * - Run directly (after `npm run build`) it writes JSON for the Claude dashboard:
 *     npm run inventory                      → reports/paginas.json
 *     node scripts/inventory.mjs <out.json>  → custom output path
 *
 * Reads dist/sitemap.xml, each dist/<ruta>/index.html and src/app/routes.jsx (fixed pages and
 * attraction paths), so new landings, projects or sub-pages are picked up without changes here.
 */
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const scriptFile = fileURLToPath(import.meta.url)
const ROOT = resolve(dirname(scriptFile), '..')
const SITE_URL = 'https://aquakita.com'

/** Display order of the page types. */
export const PAGE_TYPES = ['Página fija', 'Atracción', 'Sub-página de atracción', 'Proyecto', 'Catálogo', 'Landing']

const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

export async function buildInventory({ root = ROOT, dist = join(root, 'dist') } = {}) {
  const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8')
  const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1])

  // Fixed pages and attraction paths, read from the routes file itself so this never drifts.
  const routesSrc = await readFile(join(root, 'src/app/routes.jsx'), 'utf8')
  const fixedPages = Object.fromEntries(
    [...routesSrc.matchAll(/prerender: '([^']+)' \},\s*lazy: \(\) => import\('@\/pages\/([^']+)'\)/g)].map(([, path, page]) => [
      path,
      `src/pages/${page}.jsx`,
    ]),
  )
  const attractionPaths = [...(routesSrc.match(/attractionPaths = \[([\s\S]*?)\]/)?.[1] ?? '').matchAll(/'([^']+)'/g)].map((m) => m[1])
  const exists = (file) => stat(join(root, file)).then(() => true, () => false)

  async function classify(path) {
    const last = path.split('/').at(-2)
    const subPage = `src/data/attraction-subpages/${path.slice(1, -1).replaceAll('/', '--')}.js`
    if (path.startsWith('/landing-page/')) return ['Landing', `src/data/landings/${last}.js`]
    if (fixedPages[path]) return ['Página fija', fixedPages[path]]
    if (attractionPaths.includes(path)) return ['Atracción', 'src/data/attractionPages.js']
    if (await exists(subPage)) return ['Sub-página de atracción', subPage]
    if (path.startsWith('/proyectos/')) return ['Proyecto', `src/data/project-details/${last}.js`]
    if (path.startsWith('/catalogos/')) return ['Catálogo', 'src/data/catalogs.js']
    return ['Otra', '']
  }

  const rows = []
  for (const path of paths) {
    const html = await readFile(join(dist, path, 'index.html'), 'utf8')
    const [tipo, archivo] = await classify(path)
    rows.push({
      ruta: path,
      tipo,
      seccion: path === '/' ? 'inicio' : path.split('/')[1],
      titulo: decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? '').trim(),
      descripcion: decode(html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1] ?? '').trim(),
      archivo,
      url: `${SITE_URL}${path}`,
      html_kb: Math.round(Buffer.byteLength(html) / 1024),
      indexable: /<meta[^>]*name="robots"[^>]*noindex/.test(html) ? 'no' : 'sí',
    })
  }
  return rows
}

// CLI: write the JSON file used by the Claude dashboard.
if (process.argv[1] && resolve(process.argv[1]) === scriptFile) {
  const out = resolve(process.argv[2] ?? join(ROOT, 'reports', 'paginas.json'))
  const rows = await buildInventory().catch((error) => {
    console.error(error.code === 'ENOENT' ? 'No existe dist/: corre `npm run build` primero.' : error)
    process.exit(1)
  })
  const meta = [
    { label: 'inventory.mjs', value: await readFile(scriptFile, 'utf8'), type: 'code', lang: 'javascript' },
    { label: 'Entrada', value: 'dist/sitemap.xml, dist/<ruta>/index.html y src/app/routes.jsx (npm run build)' },
    { label: 'Generado', value: new Date().toISOString() },
  ]
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, JSON.stringify({ rows, meta }, null, 1))

  console.log(`  inventario: ${rows.length} páginas → ${out.replace(ROOT + '/', '')}`)
  for (const tipo of [...PAGE_TYPES, 'Otra']) {
    const n = rows.filter((r) => r.tipo === tipo).length
    if (n) console.log(`    ${tipo}: ${n}`)
  }
  const unknown = rows.filter((r) => r.tipo === 'Otra')
  if (unknown.length) console.warn(`  ⚠ sin tipo: ${unknown.map((r) => r.ruta).join(', ')}`)
}
