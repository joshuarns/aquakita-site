/**
 * Build-time prerendering (static site generation).
 *
 * After `vite build` (client) and `vite build --ssr` (server entry) this script:
 *   1. keeps the empty SPA shell as dist/spa.html (fallback for non-prerendered routes),
 *   2. renders every route listed in `prerenderPaths` to real HTML,
 *   3. moves the page's <title>/<meta>/<link> into <head> (JSON-LD stays in the body),
 *   4. writes dist/<path>/index.html (WordPress-style URLs with trailing slash) and dist/sitemap.xml.
 * SEO edited in the admin panel (seo/seo.json, see src/lib/seoOverrides.js) is applied here too;
 * pages marked noindex are left out of the sitemap.
 * The browser then hydrates the HTML (src/main.jsx) instead of rendering from scratch.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { buildInventory } from './inventory.mjs'
import { renderInventoryPage } from './inventory-page.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')
const SITE_URL = 'https://aquakita.com'

const { render, prerenderPaths } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

// Overrides saved from /admin/seo/ (export them from production to keep this file current).
const seoOverrides = JSON.parse(await readFile(join(root, 'seo', 'seo.json'), 'utf8').catch(() => '{"pages":{}}'))
const indexable = prerenderPaths.filter((path) => !seoOverrides.pages?.[path]?.noindex)

const template = await readFile(join(dist, 'index.html'), 'utf8')

// Sub-folder deploys (APP_BASE=/carpeta/ npm run build): point .htaccess at that folder.
const base = process.env.APP_BASE || '/'
if (base !== '/') {
  const htaccess = join(dist, '.htaccess')
  await writeFile(htaccess, (await readFile(htaccess, 'utf8')).replace(/^(\s*RewriteBase )\/$/m, `$1${base}`))
  console.log(`  .htaccess → RewriteBase ${base}`)
}
await writeFile(join(dist, 'spa.html'), template)

// Tags React 19 hoists to <head> on the client. In a fragment render they come out inline,
// so we lift them. JSON-LD <script>s are NOT hoisted by React: they stay in the body.
const HOISTABLE = /<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>/g

for (const path of prerenderPaths) {
  const rendered = await render(path, seoOverrides)
  const headTags = rendered.match(HOISTABLE) ?? []
  const body = rendered.replace(HOISTABLE, '')

  const head = headTags
    .map((tag) => tag.replace(/^<(\w+)/, '<$1 data-seo-default'))
    .join('\n    ')

  const html = template
    // drop the static fallback tags; the page's own tags replace them
    .replace(/\s*<title data-seo-default>[\s\S]*?<\/title>/g, '')
    .replace(/\s*<(meta|link)\s+data-seo-default\b[^>]*>/g, '')
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)

  // Same permalinks as WordPress (trailing slash): '/' → index.html, '/servicio/' → servicio/index.html
  const file = join(dist, path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`  prerendered ${path} → ${file.replace(root + '/', '')} (${(html.length / 1024).toFixed(1)} kB)`)
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
await writeFile(join(dist, 'sitemap.xml'), sitemap)
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

// Internal inventory page (/inventario/): not in the sitemap, marked noindex.
const inventory = await buildInventory({ root, dist })
await mkdir(join(dist, 'inventario'), { recursive: true })
await writeFile(join(dist, 'inventario', 'index.html'), renderInventoryPage(inventory, { base }))
console.log(`  inventario/index.html with ${inventory.length} page(s)`)

await rm(ssrDir, { recursive: true, force: true })
// Seed for the production store (public/api/seo.php uses it until seo.json exists in public_html).
await mkdir(join(dist, 'api', 'data'), { recursive: true })
await writeFile(join(dist, 'api', 'data', 'seo-seed.json'), JSON.stringify(seoOverrides, null, 2))

console.log(`  sitemap.xml with ${indexable.length} URL(s)`)
