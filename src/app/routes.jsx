import RootLayout from '@/layouts/RootLayout'
import LandingLayout from '@/layouts/LandingLayout'
import RouteError from '@/pages/RouteError'
import { catalogs } from '@/data/catalogs'

/**
 * Application routes, shared by the browser (src/main.jsx) and the build-time
 * prerenderer (src/entry-server.jsx). Pages are code-split with `lazy`.
 *
 * `handle.prerender` marks routes whose HTML is generated at build time
 * (scripts/prerender.mjs) — add it to every finished, indexable page.
 */

/** Attraction pages share one template (src/pages/attractions/AttractionPage.jsx). */
export const attractionPaths = [
  '/toboganes/',
  '/toboganes/toboganes-en-seco/',
  '/toboganes/super-line/',
  '/albercas/',
  '/albercas/albercas-de-surf/',
  '/rios/',
  '/interactivos/',
  '/areas-infantiles-acuaticas/',
  '/esructuras-tematicas-y-decorativas/',
]

// One data module per attraction sub-page, loaded on demand.
const subPageModules = import.meta.glob('/src/data/attraction-subpages/*.js')

/** /toboganes/lancha/ → toboganes--lancha */
const subPageSlug = (path) => path.slice(1, -1).replaceAll('/', '--')

export const attractionSubPaths = Object.keys(subPageModules)
  .map((file) => `/${file.split('/').pop().replace('.js', '').replaceAll('--', '/')}/`)
  .sort()

function attractionRoutes() {
  const page = (path, loadData) => ({
    path: path.slice(1, -1),
    handle: { prerender: path },
    lazy: async () => {
      const [{ default: AttractionPage }, data] = await Promise.all([import('@/pages/attractions/AttractionPage'), loadData()])
      return { Component: () => <AttractionPage path={path} page={data} /> }
    },
  })

  return [
    ...attractionPaths.map((path) => page(path, () => import('@/data/attractionPages').then((m) => m.attractionPages[path]))),
    ...attractionSubPaths.map((path) =>
      page(path, () => subPageModules[`/src/data/attraction-subpages/${subPageSlug(path)}.js`]().then((m) => m.default)),
    ),
  ]
}

// One data module per project detail page (/proyectos/<slug>/), loaded on demand.
const projectModules = import.meta.glob('/src/data/project-details/*.js')

export const projectPaths = Object.keys(projectModules)
  .map((file) => `/proyectos/${file.split('/').pop().replace('.js', '')}/`)
  .sort()

function projectRoutes() {
  return projectPaths.map((path) => ({
    path: path.slice(1, -1),
    handle: { prerender: path },
    lazy: async () => {
      const slug = path.split('/').at(-2)
      const [{ default: ProjectDetailPage }, { default: data }] = await Promise.all([
        import('@/pages/projects/ProjectDetailPage'),
        projectModules[`/src/data/project-details/${slug}.js`](),
      ])
      return { Component: () => <ProjectDetailPage path={path} page={data} /> }
    },
  }))
}

// One page per catalog (/catalogos/catalogo-<slug>/); paths come from src/data/catalogs.js.

function catalogRoutes() {
  return catalogs.map((catalog) => ({
    path: catalog.path.slice(1, -1),
    handle: { prerender: catalog.path },
    lazy: async () => {
      const { default: CatalogDetailPage } = await import('@/pages/catalogs/CatalogDetailPage')
      return { Component: () => <CatalogDetailPage catalog={catalog} /> }
    },
  }))
}

// Campaign landing pages (/landing-page/<slug>/): one data module each, own layout
// without the site header/footer (as on WordPress).
const landingModules = import.meta.glob('/src/data/landings/*.js')

export const landingPaths = Object.keys(landingModules)
  .map((file) => `/landing-page/${file.split('/').pop().replace('.js', '')}/`)
  .sort()

function landingRoutes() {
  return landingPaths.map((path) => ({
    path: path.slice(1, -1),
    handle: { prerender: path },
    lazy: async () => {
      const slug = path.split('/').at(-2)
      const [{ default: LandingPage }, { default: data }] = await Promise.all([
        import('@/pages/landing/LandingPage'),
        landingModules[`/src/data/landings/${slug}.js`](),
      ])
      return { Component: () => <LandingPage path={path} page={data} /> }
    },
  }))
}

export const routes = [
  // SEO panel (Yoast-style). Not prerendered, never indexed; needs login in production.
  {
    path: 'admin/seo',
    errorElement: <RouteError />,
    lazy: () => import('@/pages/admin/seo/SeoAdminPage').then((m) => ({ Component: m.default })),
  },
  {
    element: <LandingLayout />,
    errorElement: <RouteError />,
    children: landingRoutes(),
  },
  {
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      {
        index: true,
        handle: { prerender: '/' },
        lazy: () => import('@/pages/home/HomePage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'accesorios',
        handle: { prerender: '/accesorios/' },
        lazy: () => import('@/pages/accessories/AccessoriesPage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'diseno-y-construccion-de-parques-acuaticos',
        handle: { prerender: '/diseno-y-construccion-de-parques-acuaticos/' },
        lazy: () => import('@/pages/services/DesignConstructionPage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'mantenimiento-parques-acuaticos',
        handle: { prerender: '/mantenimiento-parques-acuaticos/' },
        lazy: () => import('@/pages/services/MaintenancePage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'proyectos',
        handle: { prerender: '/proyectos/' },
        lazy: () => import('@/pages/projects/ProjectsPage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'catalogos',
        handle: { prerender: '/catalogos/' },
        lazy: () => import('@/pages/catalogs/CatalogsPage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'expos',
        handle: { prerender: '/expos/' },
        lazy: () => import('@/pages/expos/ExposPage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'contacto',
        handle: { prerender: '/contacto/' },
        lazy: () => import('@/pages/contact/ContactPage').then((m) => ({ Component: m.default })),
      },
      {
        path: 'aviso-de-privacidad',
        handle: { prerender: '/aviso-de-privacidad/' },
        lazy: () => import('@/pages/legal/PrivacyPage').then((m) => ({ Component: m.default })),
      },
      ...projectRoutes(),
      ...catalogRoutes(),
      ...attractionRoutes(),
      { path: '*', lazy: () => import('@/pages/NotFoundPage').then((m) => ({ Component: m.default })) },
    ],
  },
]

/** Paths generated as static HTML at build time (also used for sitemap.xml). */
export const prerenderPaths = routes.flatMap((route) => route.children ?? []).flatMap((r) => (r.handle?.prerender ? [r.handle.prerender] : []))
