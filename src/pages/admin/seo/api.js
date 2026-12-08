/** Client for public/api/seo.php (emulated by scripts/seo-dev-api.mjs in development). */
const BASE = import.meta.env.BASE_URL
const API = `${BASE}api/seo.php`

let csrf = ''

async function parse(response) {
  const data = await response.json().catch(() => null)
  if (!data) throw new Error(`La API de SEO no respondió (HTTP ${response.status}). ¿El sitio corre en un servidor con PHP?`)
  if (!response.ok || !data.ok) throw Object.assign(new Error(data.message || `Error ${response.status}`), { status: response.status })
  if (data.csrf) csrf = data.csrf
  return data
}

export const getSession = () => fetch(`${API}?action=session`, { credentials: 'same-origin', cache: 'no-store' }).then(parse)

export const post = (action, body = {}) =>
  fetch(`${API}?action=${action}`, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf },
    body: JSON.stringify(body),
  }).then(parse)

/** Current overrides (the same file the public site reads). */
export async function getStore() {
  const response = await fetch(`${BASE}seo.json`, { cache: 'no-store' })
  const data = response.ok && response.headers.get('content-type')?.includes('json') ? await response.json() : {}
  return { version: 1, ...data, pages: data.pages ?? {} }
}

/** Analysis results of every page: { "/ruta/": { score, title, bad, ok, top, checkedAt } }. */
export async function getReport() {
  const response = await fetch(`${API}?action=report`, { credentials: 'same-origin', cache: 'no-store' })
  return (await parse(response)).pages ?? {}
}
