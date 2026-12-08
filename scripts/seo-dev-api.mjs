/**
 * Vite dev-server stand-in for public/api/seo.php, so /admin/seo/ works with `npm run dev`.
 *
 * - GET /seo.json and the API read/write seo/seo.json (the same file the build applies).
 * - No password in development: the dev server only listens on this machine.
 * - There is no prerendered HTML here, so saving only updates seo/seo.json.
 */
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const store = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'seo', 'seo.json')
const FIELDS = ['title', 'description', 'focusKeyword', 'canonical', 'noindex', 'nofollow', 'ogTitle', 'ogDescription', 'ogImage']
const PATH = /^\/(?:[a-z0-9][a-z0-9-]*\/)*$/

const read = async () => {
  const data = JSON.parse(await readFile(store, 'utf8').catch(() => '{}'))
  return { version: 1, ...data, pages: data.pages ?? {} }
}
const write = async (data) => {
  data.pages = Object.fromEntries(Object.entries(data.pages).sort(([a], [b]) => a.localeCompare(b)))
  await writeFile(store, `${JSON.stringify({ ...data, updatedAt: new Date().toISOString() }, null, 2)}\n`)
}
const clean = (seo = {}) => {
  const page = Object.fromEntries(FIELDS.map((f) => [f, typeof seo[f] === 'boolean' ? seo[f] : String(seo[f] ?? '').trim()]))
  page.noindex = Boolean(seo.noindex)
  page.nofollow = Boolean(seo.nofollow)
  if (Number.isFinite(seo.score)) page.score = Math.max(0, Math.min(100, Math.round(seo.score)))
  return { ...page, updatedAt: new Date().toISOString() }
}

const body = (req) =>
  new Promise((ok) => {
    let raw = ''
    req.on('data', (chunk) => (raw += chunk))
    req.on('end', () => {
      try {
        ok(JSON.parse(raw || '{}'))
      } catch {
        ok({})
      }
    })
  })

export default function seoDevApi() {
  return {
    name: 'aquakita-seo-dev-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, 'http://localhost')
        const json = (status, data) => {
          res.statusCode = status
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify(data))
        }

        if (url.pathname === '/seo.json') return json(200, await read())
        if (url.pathname !== '/api/seo.php') return next()

        const action = url.searchParams.get('action')
        if (req.method === 'GET' && action === 'session') return json(200, { ok: true, authenticated: true, configured: true, csrf: 'dev', dev: true })
        if (req.method !== 'POST') return json(405, { ok: false, message: 'Método no permitido.' })

        const input = await body(req)
        const data = await read()
        switch (action) {
          case 'login':
          case 'logout':
            return json(200, { ok: true, authenticated: true, csrf: 'dev' })
          case 'save': {
            if (!PATH.test(input.path ?? '')) return json(404, { ok: false, message: 'Ruta no válida.' })
            data.pages[input.path] = clean({ ...input.seo, score: input.score })
            await write(data)
            return json(200, { ok: true, page: data.pages[input.path] })
          }
          case 'sync':
            return json(200, { ok: true, synced: 0 })
          case 'import': {
            let imported = 0
            for (const [path, seo] of Object.entries(input.pages ?? {})) {
              if (PATH.test(path)) {
                data.pages[path] = clean(seo)
                imported++
              }
            }
            await write(data)
            return json(200, { ok: true, imported })
          }
          default:
            return json(400, { ok: false, message: 'Acción desconocida.' })
        }
      })
    },
  }
}
