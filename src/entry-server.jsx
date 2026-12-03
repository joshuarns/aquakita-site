import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouterProvider, createStaticHandler, createStaticRouter } from 'react-router'
import { routes } from '@/app/routes'
import { SITE_URL } from '@/data/site'

export { prerenderPaths } from '@/app/routes'

/** Renders one route to HTML at build time (used by scripts/prerender.mjs). */
export async function render(path) {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(new URL(path, SITE_URL)))
  if (context instanceof Response) throw new Error(`Unexpected redirect while prerendering ${path}`)

  const router = createStaticRouter(handler.dataRoutes, context)
  return renderToString(
    <StrictMode>
      {/* No loaders → no hydration data needed; keeps the markup identical to the client. */}
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
}
