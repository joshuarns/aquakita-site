import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter, matchRoutes } from 'react-router'
import { routes } from '@/app/routes'
import { loadSeoOverrides } from '@/lib/seoOverrides'
import '@/styles/index.css'

const basename = import.meta.env.BASE_URL
const container = document.getElementById('root')

// Head tags that came with the HTML (static fallback or prerendered) are replaced by
// the ones each page renders with React 19 metadata, so they never end up duplicated.
document.head.querySelectorAll('[data-seo-default]').forEach((tag) => tag.remove())

async function start() {
  const app = (router) => (
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  )

  // Prerendered page: load its lazy route modules first so the first client render
  // matches the server HTML exactly, then hydrate instead of re-rendering.
  if (container.hasChildNodes()) {
    const matches = matchRoutes(routes, window.location, basename) ?? []
    await Promise.all([
      loadSeoOverrides(basename),
      ...matches
        .filter((m) => m.route.lazy)
        .map(async (m) => {
          const mod = await m.route.lazy()
          Object.assign(m.route, { ...mod, lazy: undefined })
        }),
    ])
    hydrateRoot(container, app(createBrowserRouter(routes, { basename })))
    return
  }

  await loadSeoOverrides(basename)
  createRoot(container).render(app(createBrowserRouter(routes, { basename })))
}

start()
