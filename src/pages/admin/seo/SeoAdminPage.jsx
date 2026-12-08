import { useActionState, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { attractionPaths, attractionSubPaths, landingPaths, prerenderPaths, projectPaths } from '@/app/routes'
import { catalogs } from '@/data/catalogs'
import logo from '@/assets/images/brand/logo-header.png'
import { scoreStatus } from './analysis'
import { getSession, getStore, post } from './api'
import SeoEditor from './SeoEditor'
import { StatusDot } from './StatusDot'

/** Every prerendered page, grouped like the site sections. New pages show up automatically. */
function groupPages() {
  const groups = [
    ['Atracciones', new Set([...attractionPaths, ...attractionSubPaths])],
    ['Proyectos', new Set(projectPaths)],
    ['Catálogos', new Set(catalogs.map((c) => c.path))],
    ['Landing pages', new Set(landingPaths)],
  ]
  const main = prerenderPaths.filter((path) => !groups.some(([, set]) => set.has(path)))
  return [['Páginas principales', main], ...groups.map(([name, set]) => [name, prerenderPaths.filter((path) => set.has(path))])]
}

const FILTERS = {
  all: ['Todas', () => true],
  bad: ['Con problemas', (e) => scoreStatus(e?.score) === 'bad'],
  none: ['Sin analizar', (e) => e?.score == null],
  edited: ['Editadas', (e) => Boolean(e && (e.title || e.description || e.ogTitle || e.ogDescription || e.ogImage || e.canonical))],
  noindex: ['noindex', (e) => Boolean(e?.noindex)],
}

const label = (path) => (path === '/' ? 'Inicio' : decodeURI(path).split('/').filter(Boolean).at(-1).replaceAll('-', ' '))

function Login({ onLogin, configured }) {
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
    <div className="grid min-h-screen place-items-center bg-mist px-4">
      <form action={action} className="w-full max-w-[400px] rounded-xl bg-white p-8 shadow-panel">
        <img src={logo} alt="Aquakita" className="mx-auto mb-6 h-12 w-auto" />
        <h1 className="mb-6 text-center text-24">Panel SEO</h1>
        {configured ? (
          <>
            <label htmlFor="password" className="mb-1 block text-16 font-semibold">
              Contraseña
            </label>
            <input id="password" name="password" type="password" required autoFocus autoComplete="current-password" className="mb-4 w-full rounded-lg border border-gray-ui px-3 py-2 text-16 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
            {error && (
              <p role="alert" className="mb-4 text-16 text-[#a12020]">
                {error}
              </p>
            )}
            <button disabled={pending} className="w-full rounded-lg bg-primary py-2 text-16 font-semibold text-white hover:bg-accent disabled:opacity-50">
              {pending ? 'Entrando…' : 'Entrar'}
            </button>
          </>
        ) : (
          <p className="text-16 text-ink/80">
            El panel todavía no tiene contraseña. En cPanel, edita <code className="rounded bg-mist px-1">public_html/api/seo-config.php</code> y sigue las instrucciones del archivo.
          </p>
        )}
      </form>
    </div>
  )
}

export default function SeoAdminPage() {
  const [session, setSession] = useState({ status: 'loading' })
  const [store, setStore] = useState({ pages: {} })
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [notice, setNotice] = useState('')
  const dirty = useRef(false)
  const fileInput = useRef(null)
  const groups = useMemo(() => groupPages(), [])
  const selected = prerenderPaths.includes(params.get('p')) ? params.get('p') : null

  const refresh = useCallback(async () => {
    try {
      const s = await getSession()
      setSession({ status: s.authenticated ? 'in' : 'out', configured: s.configured, dev: s.dev })
      if (s.authenticated) {
        setStore(await getStore())
        // After a new build is uploaded the HTML lost the overrides: re-apply them.
        post('sync')
          .then(({ synced }) => synced && setNotice(`Se reaplicó el SEO de ${synced} páginas tras la última publicación.`))
          .catch(() => {})
      }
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
  const onSaved = useCallback((path, page) => setStore((s) => ({ ...s, pages: { ...s.pages, [path]: page } })), [])

  const select = (path) => {
    if (dirty.current && !window.confirm('Hay cambios sin guardar. ¿Salir de esta página?')) return
    dirty.current = false
    setParams({ p: path })
  }

  const exportJson = () => {
    const blob = new Blob([`${JSON.stringify(store, null, 2)}\n`], { type: 'application/json' })
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'seo.json' })
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const importJson = async (file) => {
    try {
      const data = JSON.parse(await file.text())
      if (!window.confirm(`Se importarán ${Object.keys(data.pages ?? {}).length} páginas y se reemplazarán sus valores actuales. ¿Continuar?`)) return
      const { imported } = await post('import', { pages: data.pages })
      setStore(await getStore())
      setNotice(`Se importaron ${imported} páginas.`)
    } catch (error) {
      setNotice(`No se pudo importar: ${error.message}`)
    }
  }

  const logout = async () => {
    await post('logout').catch(() => {})
    setSession((s) => ({ ...s, status: 'out' }))
  }

  const head = (
    <>
      <title>Panel SEO | Aquakita</title>
      <meta name="robots" content="noindex, nofollow" />
    </>
  )

  if (session.status === 'loading') return <div className="grid min-h-screen place-items-center text-16 text-ink/60">{head}Cargando…</div>
  if (session.status === 'error')
    return (
      <div className="grid min-h-screen place-items-center px-4 text-center text-16">
        {head}
        <p className="max-w-[560px]">{session.error}</p>
      </div>
    )
  if (session.status === 'out')
    return (
      <>
        {head}
        <Login configured={session.configured} onLogin={refresh} />
      </>
    )

  const q = query.trim().toLowerCase()
  const visible = (path) => FILTERS[filter][1](store.pages[path]) && (!q || path.includes(q) || store.pages[path]?.title?.toLowerCase().includes(q))

  return (
    <div className="min-h-screen bg-mist/60 font-body text-ink">
      {head}
      <header className="sticky top-0 z-20 flex h-16 items-center gap-4 bg-accent px-6 text-white">
        <img src={logo} alt="Aquakita" className="h-8 w-auto brightness-0 invert" />
        <span className="text-16 font-semibold">Panel SEO</span>
        {session.dev && <span className="rounded bg-secondary px-2 text-16 text-ink">Desarrollo · guarda en seo/seo.json</span>}
        <div className="ml-auto flex items-center gap-2">
          <button type="button" onClick={exportJson} className="rounded-lg px-3 py-1 text-16 hover:bg-white/10">
            Exportar
          </button>
          <button type="button" onClick={() => fileInput.current.click()} className="rounded-lg px-3 py-1 text-16 hover:bg-white/10">
            Importar
          </button>
          <input ref={fileInput} type="file" accept="application/json,.json" hidden onChange={(e) => {
              if (e.target.files[0]) importJson(e.target.files[0])
              e.target.value = ''
            }}
          />
          <a href={import.meta.env.BASE_URL} className="rounded-lg px-3 py-1 text-16 text-white hover:bg-white/10">
            Ver sitio
          </a>
          <button type="button" onClick={logout} className="rounded-lg border border-white/40 px-3 py-1 text-16 hover:bg-white/10">
            Salir
          </button>
        </div>
      </header>

      {notice && (
        <div role="status" className="flex items-center justify-between gap-4 bg-secondary/20 px-6 py-2 text-16">
          {notice}
          <button type="button" onClick={() => setNotice('')} aria-label="Cerrar aviso" className="px-2">
            ✕
          </button>
        </div>
      )}

      <div className="lg:grid lg:grid-cols-[380px_1fr]">
        <aside className="border-r border-gray-ui bg-white lg:sticky lg:top-16 lg:h-[calc(100vh-64px)] lg:overflow-y-auto">
          <div className="sticky top-0 z-10 grid gap-2 border-b border-gray-ui bg-white p-4">
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Buscar entre ${prerenderPaths.length} páginas…`} aria-label="Buscar páginas" className="w-full rounded-lg border border-gray-ui px-3 py-2 text-16 outline-none focus:border-primary" />
            <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filtrar páginas" className="w-full rounded-lg border border-gray-ui bg-white px-3 py-2 text-16">
              {Object.entries(FILTERS).map(([key, [name]]) => (
                <option key={key} value={key}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <nav aria-label="Páginas del sitio" className="pb-6">
            {groups.map(([name, paths]) => {
              const shown = paths.filter(visible)
              if (!shown.length) return null
              return (
                <div key={name}>
                  <p className="bg-mist/60 px-4 py-1 text-16 font-semibold text-accent">
                    {name} <span className="font-normal text-ink/50">({shown.length})</span>
                  </p>
                  <ul>
                    {shown.map((path) => {
                      const entry = store.pages[path]
                      return (
                        <li key={path}>
                          <button
                            type="button"
                            onClick={() => select(path)}
                            aria-current={selected === path ? 'page' : undefined}
                            className={`flex w-full items-center gap-3 border-l-4 px-4 py-2 text-left transition ${selected === path ? 'border-primary bg-primary/10' : 'border-transparent hover:bg-mist/60'}`}
                          >
                            <StatusDot status={scoreStatus(entry?.score)} />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-16 capitalize">{label(path)}</span>
                              <span className="block truncate text-16 text-ink/50">{entry?.focusKeyword || decodeURI(path)}</span>
                            </span>
                            {entry?.noindex && <span className="rounded bg-[#dc3232]/10 px-1 text-16 text-[#a12020]">noindex</span>}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })}
          </nav>
        </aside>

        <main>
          {selected ? (
            <SeoEditor key={selected} path={selected} entry={store.pages[selected]} onSaved={onSaved} onDirtyChange={onDirtyChange} />
          ) : (
            <div className="grid min-h-[60vh] place-items-center px-6 text-center">
              <div className="max-w-[520px]">
                <h1 className="mb-4 text-32">Selecciona una página</h1>
                <p className="text-16 text-ink/70">Elige una página en la lista para editar su título, meta descripción, frase clave, vista para redes sociales e indexación. El semáforo muestra la última puntuación guardada.</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
