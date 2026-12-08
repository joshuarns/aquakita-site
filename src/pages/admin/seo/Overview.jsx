import { useRef, useState } from 'react'
import { SITE_URL } from '@/data/site'
import { analyze, scoreStatus, summarize } from './analysis'
import { post } from './api'
import PageProbe from './PageProbe'
import { ALL_PAGES, groupOf, pageName } from './pages'
import ScoreGauge from './ScoreGauge'
import { Button, STATUS, StatusDot } from './ui'

const absolute = (url) => (!url || url.startsWith('http') ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`)
const ORDER = ['bad', 'ok', 'good', 'none']

const dateFormat = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

/** Renders every page in turn (hidden) and stores its analysis in the report. */
function useSiteAnalysis(store, onReport) {
  const [run, setRun] = useState(null) // { queue, index }
  const pending = useRef({})

  const flush = async () => {
    const pages = pending.current
    pending.current = {}
    if (Object.keys(pages).length) await post('report', { pages }).catch(() => {})
  }

  const next = async (result, path) => {
    if (result) {
      pending.current[path] = result
      onReport(path, result)
    }
    if (Object.keys(pending.current).length >= 10) await flush()
    setRun((r) => {
      if (!r) return r
      if (r.index + 1 >= r.queue.length) {
        flush()
        return null
      }
      return { ...r, index: r.index + 1 }
    })
  }

  const probe = run && (
    <PageProbe
      key={run.queue[run.index]}
      path={run.queue[run.index]}
      onReady={({ defaults, content }) => {
        const path = run.queue[run.index]
        const o = store.pages[path] ?? {}
        const title = o.title || defaults.title || ''
        const result = analyze({
          keyword: o.focusKeyword ?? '',
          title,
          description: o.description || defaults.description || '',
          path,
          noindex: Boolean(o.noindex),
          image: absolute(o.ogImage) || defaults.image || '',
          content,
        })
        next(summarize(result, defaults.title ?? ''), path)
      }}
      onError={() => next(null, run.queue[run.index])}
    />
  )

  return {
    probe,
    running: Boolean(run),
    progress: run ? { done: run.index, total: run.queue.length, current: run.queue[run.index] } : null,
    start: (queue) => setRun({ queue, index: 0 }),
    stop: () => {
      flush()
      setRun(null)
    },
  }
}

export default function Overview({ store, report, onOpen, onFilter, onReport }) {
  const analysis = useSiteAnalysis(store, onReport)
  const counts = { good: 0, ok: 0, bad: 0, none: 0 }
  for (const path of ALL_PAGES) counts[scoreStatus(report[path]?.score)]++

  const analyzed = ALL_PAGES.filter((path) => report[path]?.score != null)
  const average = analyzed.length ? Math.round(analyzed.reduce((sum, path) => sum + report[path].score, 0) / analyzed.length) : null
  const lastCheck = analyzed.map((path) => report[path].checkedAt).filter(Boolean).sort().at(-1)
  const priorities = [...analyzed].sort((a, b) => report[a].score - report[b].score).slice(0, 12)
  const missing = ALL_PAGES.filter((path) => report[path]?.score == null)

  return (
    <div className="mx-auto w-full max-w-[1120px] px-6 py-10">
      {analysis.probe}

      <header className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="mb-2 text-32 text-lagoon">Resumen del sitio</h1>
          <p className="text-16 text-muted">
            {ALL_PAGES.length} páginas publicadas. {lastCheck ? `Último análisis: ${dateFormat.format(new Date(lastCheck))}.` : 'Todavía no se ha analizado ninguna.'}
          </p>
        </div>
        {analysis.running ? (
          <Button onClick={analysis.stop}>Detener análisis</Button>
        ) : analyzed.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {missing.length > 0 && missing.length < ALL_PAGES.length && <Button onClick={() => analysis.start(missing)}>Analizar las {missing.length} pendientes</Button>}
            <Button variant="primary" onClick={() => analysis.start(ALL_PAGES)}>
              Analizar todas las páginas
            </Button>
          </div>
        )}
      </header>

      {analysis.progress && (
        <div role="status" className="mb-8 rounded-xl bg-white p-6 ring-1 ring-line">
          <div className="mb-3 flex justify-between gap-4 text-16">
            <span className="truncate text-ink">
              Analizando <span className="text-muted">{analysis.progress.current}</span>
            </span>
            <span className="shrink-0 text-muted tabular-nums">
              {analysis.progress.done} de {analysis.progress.total}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-canvas">
            <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${(analysis.progress.done / analysis.progress.total) * 100}%` }} />
          </div>
          <p className="mt-3 text-16 text-muted">Cada página se abre en segundo plano para leer su contenido. Puedes seguir en esta pantalla mientras termina.</p>
        </div>
      )}

      <section aria-labelledby="health" className="mb-10 grid items-center gap-8 rounded-xl bg-white p-6 ring-1 ring-line sm:p-8 md:grid-cols-[auto_1fr]">
        <ScoreGauge score={average} size={160} caption={analyzed.length ? `Promedio de ${analyzed.length} páginas` : 'Analiza el sitio para ver el promedio'} />
        <div>
          <h2 id="health" className="mb-4 text-24 text-lagoon">
            Estado de las páginas
          </h2>
          <div className="mb-5 flex h-3 overflow-hidden rounded-full bg-canvas" aria-hidden="true">
            {ORDER.map((status) => counts[status] > 0 && <div key={status} className={`${STATUS[status].bar} border-r-2 border-white last:border-0`} style={{ width: `${(counts[status] / ALL_PAGES.length) * 100}%` }} />)}
          </div>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ORDER.map((status) => (
              <li key={status}>
                <button type="button" onClick={() => onFilter(status)} className="w-full rounded-lg px-3 py-2 text-left transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-primary">
                  <span className="block font-heading text-24 font-bold text-ink tabular-nums">{counts[status]}</span>
                  <span className="flex items-center gap-2 text-16 text-muted">
                    <StatusDot status={status} />
                    {STATUS[status].label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="priorities">
        <h2 id="priorities" className="mb-1 text-24 text-lagoon">
          Por dónde empezar
        </h2>
        <p className="mb-4 text-16 text-muted">Las páginas con la puntuación más baja.</p>

        {priorities.length ? (
          <div className="overflow-x-auto rounded-xl bg-white ring-1 ring-line">
            <table className="w-full min-w-[720px] text-left text-16">
              <thead className="border-b border-line text-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-medium">Página</th>
                  <th scope="col" className="px-4 py-3 font-medium">Problema principal</th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">Problemas</th>
                  <th scope="col" className="px-6 py-3 text-right font-medium">Puntuación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {priorities.map((path) => {
                  const r = report[path]
                  return (
                    <tr key={path} className="cursor-pointer transition-colors hover:bg-canvas" onClick={() => onOpen(path)}>
                      <td className="px-6 py-3">
                        <button type="button" onClick={() => onOpen(path)} className="text-left font-medium text-ink hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
                          {pageName(path, r)}
                        </button>
                        <span className="block text-muted">{groupOf(path)}</span>
                      </td>
                      <td className="px-4 py-3 text-ink">{r.top || <span className="text-muted">Ninguno</span>}</td>
                      <td className="px-4 py-3 text-right text-ink tabular-nums">{r.bad}</td>
                      <td className="px-6 py-3 text-right">
                        <span className={`inline-flex items-center gap-2 font-semibold tabular-nums ${STATUS[scoreStatus(r.score)].text}`}>
                          <StatusDot status={scoreStatus(r.score)} />
                          {r.score}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-line bg-white px-6 py-12 text-center">
            <p className="mb-1 text-16 font-semibold text-ink">Aún no hay páginas analizadas</p>
            <p className="mx-auto mb-5 max-w-[480px] text-16 text-muted">Analiza el sitio completo para saber qué páginas necesitan trabajo primero. Tarda unos minutos.</p>
            <Button variant="primary" onClick={() => analysis.start(ALL_PAGES)} disabled={analysis.running}>
              Analizar todas las páginas
            </Button>
          </div>
        )}
      </section>
    </div>
  )
}
