import { useActionState, useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import logo from '@/assets/images/brand/logo.png'
import { scoreStatus } from './analysis'
import { getReport, getSession, getStore, post } from './api'
import Overview from './Overview'
import { ALL_PAGES, GROUPS, isEdited, pageName } from './pages'
import SeoEditor from './SeoEditor'
import { Button, StatusDot, Toast } from './ui'

const FILTERS = {
  all: { label: 'Todas', test: () => true },
  bad: { label: 'Problemas', test: (_, r) => scoreStatus(r?.score) === 'bad' },
  ok: { label: 'Mejorables', test: (_, r) => scoreStatus(r?.score) === 'ok' },
  good: { label: 'Bien', test: (_, r) => scoreStatus(r?.score) === 'good' },
  none: { label: 'Sin analizar', test: (_, r) => r?.score == null },
  edited: { label: 'Editadas', test: (e) => isEdited(e) },
}
const QUICK_FILTERS = ['all', 'bad', 'none', 'edited']

const Head = () => (
  <>
    <title>Panel SEO | Aquakita</title>
    <meta name="robots" content="noindex, nofollow" />
  </>
)

/** Water line at the bottom of the login screen: the one decorative touch of the panel. */
const Waves = () => (
  <svg aria-hidden="true" viewBox="0 0 1440 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-40 w-full">
    <path d="M0 80c240-40 480-40 720 0s480 40 720 0v80H0z" className="fill-primary/20" />
    <path d="M0 110c200-30 440-30 720 0s520 30 720 0v50H0z" className="fill-primary/40" />
  </svg>
)

function Login({ configured, onLogin }) {
  const [error, action, pending] = useActionState(async (_, formData) => {
    try {
      await post('login', { password: formData.get('password') })
      onLogin()
      return ''
    } catch (e) {
      return e.message
    }
  }, '')

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-lagoon px-4 py-16">
      <Waves />
      <form action={action} className="relative w-full max-w-[400px] rounded-2xl bg-white p-8 shadow-panel sm:p-10">
        <img src={logo} alt="Aquakita" className="mb-6 h-20 w-auto" />
        <h1 className="mb-2 text-24 text-lagoon">Panel SEO</h1>
        {configured ? (
          <>
            <p className="mb-6 text-16 text-muted">Entra para editar cómo aparecen las páginas del sitio en Google y en redes sociales.</p>
            <label htmlFor="password" className="mb-2 block text-16 font-semibold text-ink">
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'login-error' : undefined}
              className="mb-4 h-12 w-full rounded-lg border border-line px-3 text-16 outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 aria-invalid:border-bad"
            />
            {error && (
              <p id="login-error" role="alert" className="mb-4 text-16 text-bad">
                {error}
              </p>
            )}
            <Button type="submit" variant="primary" disabled={pending} className="h-12 w-full">
              {pending ? 'Entrando…' : 'Entrar'}
            </Button>
          </>
        ) : (
          <p className="text-16 text-muted">
            El panel aún no tiene contraseña. Agrégala en <code className="rounded bg-canvas px-1 text-ink">api/seo-config.php</code> desde el Administrador de archivos de cPanel; el archivo explica cómo.
          </p>
        )}
      </form>
    </main>
  )
}

function Sidebar({ store, report, selected, filter, setFilter, query, setQuery, onSelect, onOverview, dev, actions }) {
  const q = query.trim().toLowerCase()
  const visible = (path) => FILTERS[filter].test(store.pages[path], report[path]) && (!q || path.includes(q) || pageName(path, report[path]).toLowerCase().includes(q) || store.pages[path]?.focusKeyword?.toLowerCase().includes(q))
  const shown = ALL_PAGES.filter(visible).length
  const list = useRef(null)

  // Keep the open page visible in the list (e.g. when it was opened from the overview).
  useEffect(() => {
    list.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' })
  }, [selected])

  return (
    <aside className={`flex-col bg-lagoon text-white lg:sticky lg:top-0 lg:flex lg:h-screen ${selected ? 'hidden' : 'flex'}`}>
      <div className="flex items-center gap-3 px-5 pt-5 pb-4">
        <img src={logo} alt="" className="h-10 w-auto" />
        <span className="text-16 font-semibold">Panel SEO</span>
        {dev && (
          <span className="ml-auto rounded bg-secondary px-2 text-16 text-ink" title="En desarrollo los cambios se guardan en seo/seo.json">
            Local
          </span>
        )}
      </div>

      <div className="px-3">
        <button
          type="button"
          onClick={onOverview}
          aria-current={!selected ? 'page' : undefined}
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-16 transition-colors ${!selected ? 'bg-white/15 font-semibold' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 13V8M6 13V4M10 13V7M14 13V2" />
          </svg>
          Resumen del sitio
        </button>
      </div>

      <div className="grid gap-3 border-b border-white/10 px-5 pt-5 pb-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar página o frase clave"
          aria-label="Buscar páginas"
          className="h-10 w-full rounded-lg bg-white/10 px-3 text-16 text-white outline-none placeholder:text-white/55 focus:bg-white/15 focus:ring-2 focus:ring-primary"
        />
        <div role="radiogroup" aria-label="Filtrar páginas" className="flex flex-wrap gap-2">
          {[...QUICK_FILTERS, ...(QUICK_FILTERS.includes(filter) ? [] : [filter])].map((key) => {
            const active = filter === key
            return (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setFilter(active && key !== 'all' ? 'all' : key)}
                className={`rounded-full px-3 py-1 text-16 transition-colors focus-visible:outline-2 focus-visible:outline-primary ${active ? 'bg-white text-lagoon' : 'bg-white/10 text-white/80 hover:bg-white/15 hover:text-white'}`}
              >
                {FILTERS[key].label}
              </button>
            )
          })}
        </div>
        <p className="text-16 text-white/60" aria-live="polite">
          {shown === ALL_PAGES.length ? `${shown} páginas` : `${shown} de ${ALL_PAGES.length} páginas`}
        </p>
      </div>

      <nav ref={list} aria-label="Páginas del sitio" className="flex-1 overflow-y-auto px-3 py-3 [scrollbar-color:rgb(255_255_255/0.2)_transparent]">
        {GROUPS.map(([name, paths]) => {
          const items = paths.filter(visible)
          if (!items.length) return null
          return (
            <div key={name} className="mb-4">
              <p className="px-3 py-1 text-16 text-white/55">{name}</p>
              <ul>
                {items.map((path) => {
                  const r = report[path]
                  const active = selected === path
                  return (
                    <li key={path}>
                      <button
                        type="button"
                        onClick={() => onSelect(path)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-primary ${active ? 'bg-white text-lagoon' : 'text-white/85 hover:bg-white/10 hover:text-white'}`}
                      >
                        <StatusDot status={scoreStatus(r?.score)} />
                        <span className="min-w-0 flex-1 truncate text-16">{pageName(path, r)}</span>
                        {store.pages[path]?.noindex && <span className={`text-16 ${active ? 'text-bad' : 'text-white/55'}`}>noindex</span>}
                        <span className={`w-8 text-right text-16 tabular-nums ${active ? 'text-muted' : 'text-white/55'}`}>{r?.score ?? ''}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
        {shown === 0 && <p className="px-3 py-6 text-16 text-white/70">Ninguna página coincide con la búsqueda o el filtro.</p>}
      </nav>

      <div className="flex flex-wrap gap-1 border-t border-white/10 px-3 py-3">{actions}</div>
    </aside>
  )
}

export default function SeoAdminPage() {
  const [session, setSession] = useState({ status: 'loading' })
  const [store, setStore] = useState({ pages: {} })
  const [report, setReport] = useState({})
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [toast, setToast] = useState(null)
  const dirty = useRef(false)
  const fileInput = useRef(null)
  const selected = ALL_PAGES.includes(params.get('p')) ? params.get('p') : null

  const refresh = useCallback(async () => {
    try {
      const s = await getSession()
      setSession({ status: s.authenticated ? 'in' : 'out', configured: s.configured, dev: s.dev })
      if (!s.authenticated) return
      const [storeData, reportData] = await Promise.all([getStore(), getReport().catch(() => ({}))])
      setStore(storeData)
      setReport(reportData)
      // After a new build is uploaded the HTML lost the overrides: re-apply them.
      post('sync')
        .then(({ synced }) => synced && setToast({ message: `Se volvieron a aplicar los cambios de SEO en ${synced} páginas tras la última publicación.` }))
        .catch(() => {})
    } catch (error) {
      setSession({ status: 'error', error: error.message })
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  useEffect(() => {
    const warn = (e) => dirty.current && e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [])

  const onDirtyChange = useCallback((value) => {
    dirty.current = value
  }, [])
  const onSaved = useCallback((path, page, entry) => {
    setStore((s) => ({ ...s, pages: { ...s.pages, [path]: page } }))
    if (entry) setReport((r) => ({ ...r, [path]: { ...entry, checkedAt: new Date().toISOString() } }))
  }, [])
  const onReport = useCallback((path, entry) => {
    setReport((r) => ({ ...r, [path]: { ...entry, checkedAt: new Date().toISOString() } }))
  }, [])
  const saveReport = useCallback(
    (path, entry) => {
      onReport(path, entry)
      post('report', { pages: { [path]: entry } }).catch(() => {})
    },
    [onReport],
  )
  const closeToast = useCallback(() => setToast(null), [])

  const navigate = (path) => {
    if (dirty.current && !window.confirm('Tienes cambios sin guardar en esta página. ¿Salir sin guardarlos?')) return
    dirty.current = false
    setParams(path ? { p: path } : {})
    window.scrollTo(0, 0)
  }

  const exportJson = () => {
    const blob = new Blob([`${JSON.stringify(store, null, 2)}\n`], { type: 'application/json' })
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'seo.json' })
    a.click()
    URL.revokeObjectURL(a.href)
    setToast({ message: 'Se descargó seo.json. Guárdalo en la carpeta seo/ del proyecto para incluirlo en el próximo build.' })
  }

  const importJson = async (file) => {
    try {
      const data = JSON.parse(await file.text())
      const total = Object.keys(data.pages ?? {}).length
      if (!window.confirm(`¿Importar ${total} páginas? Sus valores actuales se reemplazarán por los del archivo.`)) return
      const { imported } = await post('import', { pages: data.pages })
      setStore(await getStore())
      setToast({ message: `Se importaron ${imported} páginas.` })
    } catch (error) {
      setToast({ message: `No se pudo importar el archivo. ${error instanceof SyntaxError ? 'No es un JSON válido.' : error.message}`, error: true })
    }
  }

  const logout = async () => {
    if (dirty.current && !window.confirm('Tienes cambios sin guardar. ¿Salir sin guardarlos?')) return
    await post('logout').catch(() => {})
    setSession((s) => ({ ...s, status: 'out' }))
  }

  if (session.status === 'loading')
    return (
      <div className="grid min-h-screen place-items-center bg-canvas text-16 text-muted">
        <Head />
        Cargando el panel…
      </div>
    )

  if (session.status === 'error')
    return (
      <div className="grid min-h-screen place-items-center bg-canvas px-4">
        <Head />
        <div className="max-w-[520px] rounded-xl bg-white p-8 text-center ring-1 ring-line">
          <h1 className="mb-2 text-24 text-lagoon">No se pudo abrir el panel</h1>
          <p className="mb-6 text-16 text-muted">{session.error}</p>
          <Button variant="primary" onClick={refresh}>
            Reintentar
          </Button>
        </div>
      </div>
    )

  if (session.status === 'out')
    return (
      <>
        <Head />
        <Login configured={session.configured} onLogin={refresh} />
      </>
    )

  const sidebarAction = 'rounded-lg px-3 py-1 text-16 text-white/75 transition-colors hover:bg-white/10 hover:text-white'

  return (
    <div className="min-h-screen bg-canvas font-body text-ink lg:grid lg:grid-cols-[320px_minmax(0,1fr)]">
      <Head />
      <Sidebar
        store={store}
        report={report}
        selected={selected}
        filter={filter}
        setFilter={setFilter}
        query={query}
        setQuery={setQuery}
        onSelect={navigate}
        onOverview={() => navigate(null)}
        dev={session.dev}
        actions={
          <>
            <button type="button" onClick={exportJson} className={sidebarAction} title="Descarga todos los cambios de SEO como seo.json">
              Exportar
            </button>
            <button type="button" onClick={() => fileInput.current.click()} className={sidebarAction} title="Carga un seo.json exportado antes">
              Importar
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => {
                if (e.target.files[0]) importJson(e.target.files[0])
                e.target.value = ''
              }}
            />
            <a href={import.meta.env.BASE_URL} target="_blank" rel="noreferrer" className={`${sidebarAction} text-white/75`}>
              Ver sitio
            </a>
            <button type="button" onClick={logout} className={`${sidebarAction} ml-auto`}>
              Cerrar sesión
            </button>
          </>
        }
      />

      <main className={selected ? '' : 'hidden lg:block'}>
        {selected ? (
          <SeoEditor
            key={selected}
            path={selected}
            entry={store.pages[selected]}
            reportEntry={report[selected]}
            onSaved={onSaved}
            onReport={saveReport}
            onDirtyChange={onDirtyChange}
            onToast={setToast}
            onBack={() => navigate(null)}
          />
        ) : (
          <Overview store={store} report={report} onOpen={navigate} onFilter={setFilter} onReport={onReport} />
        )}
      </main>

      <Toast toast={toast} onClose={closeToast} />
    </div>
  )
}
