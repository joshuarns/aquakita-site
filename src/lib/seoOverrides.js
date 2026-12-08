/**
 * SEO overrides edited from the admin panel (/admin/seo/).
 *
 * The source of truth is `seo.json` at the web root (written by public/api/seo.php in
 * cPanel, or by the Vite dev middleware from seo/seo.json). Pages keep their default
 * metadata in code (<Seo />); an override only replaces the fields that were filled in.
 *
 *   { "pages": { "/proyectos/": { "title": "…", "description": "…", "noindex": false, … } } }
 */

/** Editable fields of one page (same list as public/api/seo.php). */
export const SEO_FIELDS = ['title', 'description', 'focusKeyword', 'canonical', 'noindex', 'nofollow', 'ogTitle', 'ogDescription', 'ogImage']

let pages = {}

/** Used by the build-time prerenderer and by the admin after saving. */
export function setSeoOverrides(data) {
  pages = data?.pages ?? {}
}

export function getSeoOverride(path) {
  return pages[path] ?? null
}

/**
 * Loads seo.json before the first render. Never blocks the page for long and never
 * fails: without overrides every page simply uses its defaults.
 */
export async function loadSeoOverrides(base = '/') {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 2500)
  try {
    const response = await fetch(`${base}seo.json`, { cache: 'no-cache', signal: controller.signal })
    if (response.ok && response.headers.get('content-type')?.includes('json')) setSeoOverrides(await response.json())
  } catch {
    // offline, missing file or timeout → defaults
  } finally {
    clearTimeout(timer)
  }
}
