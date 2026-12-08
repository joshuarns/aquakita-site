import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouterProvider, createStaticHandler, createStaticRouter } from 'react-router'
import { routes } from '@/app/routes'
import { SITE_URL } from '@/data/site'
import { setSeoOverrides } from '@/lib/seoOverrides'

export { prerenderPaths } from '@/app/routes'

/** Renders one route to HTML at build time (used by scripts/prerender.mjs). */
export async function render(path, seoOverrides) {
  setSeoOverrides(seoOverrides)
  // Same basename as the browser router (src/main.jsx), so links include APP_BASE.
  const basename = import.meta.env.BASE_URL
  const handler = createStaticHandler(routes, { basename })
  const context = await handler.query(new Request(new URL(basename + path.slice(1), SITE_URL)))
  if (context instanceof Response) throw new Error(`Unexpected redirect while prerendering ${path}`)

  const router = createStaticRouter(handler.dataRoutes, context)
  return renderToString(
    <StrictMode>
      {/* No loaders → no hydration data needed; keeps the markup identical to the client. */}
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
}
