import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SITE_URL } from '@/data/site'
import { SEO_FIELDS } from '@/lib/seoOverrides'
import { DESCRIPTION_MAX, DESCRIPTION_MIN, TITLE_MAX_PX, analyze, summarize, titleWidth } from './analysis'
import { post } from './api'
import PageProbe from './PageProbe'
import { groupOf, pageName } from './pages'
import { GooglePreview, SocialPreview } from './Previews'
import ScoreGauge from './ScoreGauge'
import { Button, ExternalIcon, Field, Meter, StatusDot, Tabs, Toggle, inputClass } from './ui'

const EMPTY = Object.fromEntries(SEO_FIELDS.map((field) => [field, field === 'noindex' || field === 'nofollow' ? false : '']))
const pickFields = (entry) => Object.fromEntries(SEO_FIELDS.map((field) => [field, entry?.[field] ?? EMPTY[field]]))
const absolute = (url) => (!url || url.startsWith('http') ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`)

/** Effective metadata (override or the page's default) + its analysis. */
function evaluate(fields, path, probe) {
  const d = probe.defaults ?? {}
  const title = fields.title || d.title || ''
  const description = fields.description || d.description || ''
  const image = absolute(fields.ogImage) || d.image || ''
  const result = analyze({ keyword: fields.focusKeyword, title, description, path, noindex: fields.noindex, image, content: probe.content ?? null })
  return { title, description, image, ...result }
}

const GROUPS = [
  ['bad', 'Problemas', true],
  ['ok', 'Mejoras', true],
  ['good', 'Bien hecho', false],
]

function AnalysisRail({ checks, score, loading, error, dirty, keyword, onReanalyze }) {
  return (
    <div className="rounded-xl bg-white p-6 ring-1 ring-line">
      <div className="mb-6 flex justify-center">
        <ScoreGauge score={loading ? null : score} caption={loading ? 'Analizando la página…' : dirty ? 'Incluye cambios sin guardar' : keyword ? `Frase clave: ${keyword}` : 'Sin frase clave'} />
      </div>

      {error && <p className="mb-4 rounded-lg bg-bad/10 px-4 py-3 text-16 text-bad">No se pudo leer el contenido de la página, así que solo se evalúan los metadatos.</p>}

      <div className="divide-y divide-line border-y border-line">
        {GROUPS.map(([status, label, open]) => {
          const items = checks.filter((c) => c.status === status)
          if (!items.length) return null
          return (
            <details key={status} open={open} className="group py-3">
              <summary className="flex cursor-pointer list-none items-center gap-3 rounded text-16 font-semibold text-ink focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                <StatusDot status={status} />
                {label}
                <span className="font-normal text-muted tabular-nums">{items.length}</span>
                <svg aria-hidden="true" viewBox="0 0 16 16" className="ml-auto size-4 text-muted transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="m4 6 4 4 4-4" />
                </svg>
              </summary>
              <ul className="mt-3 grid gap-3 pl-6">
                {items.map((c) => (
                  <li key={c.id} className="text-16">
                    <span className="block font-medium text-ink">{c.label}</span>
                    <span className="block text-muted">{c.message}</span>
                  </li>
                ))}
              </ul>
            </details>
          )
        })}
      </div>

      <Button variant="ghost" onClick={onReanalyze} disabled={loading} className="mt-4 w-full">
        Volver a analizar
      </Button>
    </div>
  )
}

/**
 * Editor of one page: search appearance (keyphrase, title, description), social card and
 * indexing, with the live analysis beside it.
 */
export default function SeoEditor({ path, entry, reportEntry, onSaved, onReport, onDirtyChange, onToast, onBack }) {
  const saved = useMemo(() => pickFields(entry), [entry])
  const [form, setForm] = useState(saved)
  const [probe, setProbe] = useState({ status: 'loading' })
  const [probeKey, setProbeKey] = useState(0)
  const [tab, setTab] = useState('search')
  const [saving, setSaving] = useState(false)

  const dirty = JSON.stringify(form) !== JSON.stringify(saved)
  useEffect(() => {
    onDirtyChange(dirty)
  }, [dirty, onDirtyChange])

  const set = (field) => (value) => setForm((f) => ({ ...f, [field]: value }))
  const reset = (field) => () => set(field)(EMPTY[field])

  const defaults = probe.defaults ?? {}
  const current = useMemo(() => evaluate(form, path, probe), [form, path, probe])
  const { title, description, image, checks, score } = current
  const name = pageName(path, reportEntry ?? (defaults.title ? { title: defaults.title } : null))

  // Keep the report (overview + page list) in step with the saved state.
  const reported = useRef(false)
  useEffect(() => {
    if (probe.status !== 'ready' || reported.current) return
    reported.current = true
    onReport(path, summarize(evaluate(saved, path, probe), probe.defaults?.title ?? ''))
  }, [probe, saved, path, onReport])

  const save = useCallback(async () => {
    if (!dirty || saving) return
    setSaving(true)
    try {
      const report = probe.content ? summarize(current, defaults.title ?? '') : undefined
      const { page } = await post('save', { path, seo: form, defaults: probe.defaults ?? {}, report })
      onSaved(path, page, report)
      setForm(pickFields(page))
      onToast({ message: 'Cambios guardados. La página ya muestra los nuevos datos.' })
    } catch (error) {
      onToast({ message: `No se guardaron los cambios. ${error.message}`, error: true })
    } finally {
      setSaving(false)
    }
  }, [dirty, saving, probe, current, defaults.title, path, form, onSaved, onToast])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault()
        save()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [save])

  const reanalyze = () => {
    reported.current = false
    setProbe({ status: 'loading' })
    setProbeKey((k) => k + 1)
  }

  const width = titleWidth(title)
  const titleStatus = !title || width > TITLE_MAX_PX ? 'bad' : title.length < 30 ? 'ok' : 'good'
  const descStatus = !description || description.length > DESCRIPTION_MAX ? 'bad' : description.length < DESCRIPTION_MIN ? 'ok' : 'good'
  const pageUrl = `${SITE_URL}${path}`

  return (
    <div className="flex min-h-screen flex-col">
      <PageProbe
        key={`${path}-${probeKey}`}
        path={path}
        onReady={({ defaults: d, content }) => setProbe({ status: 'ready', defaults: d, content })}
        onError={(error) => setProbe({ status: 'error', error: error.message })}
      />

      <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
        <div className="flex h-16 items-center gap-4 px-6">
          <button type="button" onClick={onBack} className="-ml-2 rounded-lg px-2 py-1 text-16 whitespace-nowrap text-muted hover:bg-canvas hover:text-ink lg:hidden">
            ‹ Páginas
          </button>
          <nav aria-label="Ruta" className="hidden min-w-0 items-center gap-2 text-16 text-muted sm:flex">
            <span className="shrink-0">{groupOf(path)}</span>
            <span aria-hidden="true">/</span>
            <span className="truncate text-ink">{name}</span>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            {dirty && (
              <span className="mr-2 hidden items-center gap-2 text-16 text-warn-ink md:flex">
                <span className="size-2 rounded-full bg-warn" aria-hidden="true" />
                Cambios sin guardar
              </span>
            )}
            <Button variant="ghost" onClick={() => setForm(saved)} disabled={!dirty || saving} className="max-sm:hidden">
              Descartar
            </Button>
            <Button variant="primary" onClick={save} disabled={!dirty || saving} title="Guardar cambios (⌘S / Ctrl+S)">
              {saving ? 'Guardando…' : 'Guardar cambios'}
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-[minmax(0,1fr)] gap-8 px-4 py-6 sm:px-6 sm:py-8 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <div className="mb-6">
            <h1 className="mb-2 text-24 text-lagoon sm:text-32">{name}</h1>
            <a href={`${import.meta.env.BASE_URL}${path.slice(1)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-16 break-all text-muted hover:text-primary">
              {pageUrl.replace('https://', '')}
              <ExternalIcon />
              <span className="sr-only">(abre en una pestaña nueva)</span>
            </a>
          </div>

          <Tabs
            value={tab}
            onChange={setTab}
            tabs={[
              { value: 'search', label: 'Buscadores' },
              { value: 'social', label: 'Redes sociales' },
              {
                value: 'advanced',
                label: 'Indexación',
                badge: (form.noindex || form.nofollow || form.canonical) && <span className="rounded bg-bad/10 px-2 text-16 text-bad">{form.noindex ? 'noindex' : 'Modificado'}</span>,
              },
            ]}
          />

          <div className="mt-6 rounded-xl bg-white p-4 ring-1 ring-line sm:p-8">
            {tab === 'search' && (
              <div id="panel-search" role="tabpanel" aria-labelledby="tab-search" className="grid grid-cols-[minmax(0,1fr)] gap-8">
                <Field id="kw" label="Frase clave objetivo" hint="La búsqueda principal por la que quieres que encuentren esta página. Solo se usa para el análisis.">
                  <input id="kw" className={inputClass} value={form.focusKeyword} onChange={(e) => set('focusKeyword')(e.target.value)} placeholder="Ej. toboganes acuáticos para hoteles" />
                </Field>

                <GooglePreview title={title} description={description} url={absolute(form.canonical) || pageUrl} />

                <Field id="title" label="Título SEO" overridden={Boolean(form.title)} onReset={reset('title')} hint="Lo que aparece como enlace azul en Google y en la pestaña del navegador.">
                  <input id="title" className={inputClass} value={form.title} onChange={(e) => set('title')(e.target.value)} placeholder={defaults.title ?? 'Cargando el título de la página…'} />
                  <Meter value={width} max={TITLE_MAX_PX} status={titleStatus} label={`${title.length} caracteres`} />
                </Field>

                <Field id="desc" label="Meta descripción" overridden={Boolean(form.description)} onReset={reset('description')} hint={`El texto bajo el título en Google. Entre ${DESCRIPTION_MIN} y ${DESCRIPTION_MAX} caracteres funciona mejor.`}>
                  <textarea id="desc" rows={3} className={`${inputClass} resize-y`} value={form.description} onChange={(e) => set('description')(e.target.value)} placeholder={defaults.description ?? 'Cargando la descripción de la página…'} />
                  <Meter value={description.length} max={DESCRIPTION_MAX} status={descStatus} label={`${description.length} de ${DESCRIPTION_MAX}`} />
                </Field>
              </div>
            )}

            {tab === 'social' && (
              <div id="panel-social" role="tabpanel" aria-labelledby="tab-social" className="grid grid-cols-[minmax(0,1fr)] gap-8 2xl:grid-cols-2">
                <div className="grid content-start gap-6">
                  <Field id="og-title" label="Título al compartir" overridden={Boolean(form.ogTitle)} onReset={reset('ogTitle')}>
                    <input id="og-title" className={inputClass} value={form.ogTitle} onChange={(e) => set('ogTitle')(e.target.value)} placeholder={title} />
                  </Field>
                  <Field id="og-desc" label="Descripción al compartir" overridden={Boolean(form.ogDescription)} onReset={reset('ogDescription')}>
                    <textarea id="og-desc" rows={3} className={`${inputClass} resize-y`} value={form.ogDescription} onChange={(e) => set('ogDescription')(e.target.value)} placeholder={description} />
                  </Field>
                  <Field id="og-image" label="Imagen" overridden={Boolean(form.ogImage)} onReset={reset('ogImage')} hint="1200 × 630 px. Una ruta del sitio, como /og/toboganes.webp, o una URL completa.">
                    <input id="og-image" className={inputClass} value={form.ogImage} onChange={(e) => set('ogImage')(e.target.value)} placeholder={defaults.image ?? ''} />
                  </Field>
                </div>
                <SocialPreview title={form.ogTitle || title} description={form.ogDescription || description} image={form.ogImage ? absolute(form.ogImage) : image} />
              </div>
            )}

            {tab === 'advanced' && (
              <div id="panel-advanced" role="tabpanel" aria-labelledby="tab-advanced" className="grid grid-cols-[minmax(0,1fr)] gap-8">
                <Toggle checked={form.noindex} onChange={set('noindex')} label="Ocultar de Google (noindex)" hint="La página deja de aparecer en los resultados de búsqueda y sale del sitemap." />
                <Toggle checked={form.nofollow} onChange={set('nofollow')} label="No seguir enlaces (nofollow)" hint="Google no seguirá los enlaces que salen de esta página." />
                <Field id="canonical" label="URL canónica" overridden={Boolean(form.canonical)} onReset={reset('canonical')} hint="Úsala solo si este contenido está duplicado en otra URL y quieres que Google indexe aquella.">
                  <input id="canonical" className={inputClass} value={form.canonical} onChange={(e) => set('canonical')(e.target.value)} placeholder={pageUrl} />
                </Field>
                <div className="border-t border-line pt-6">
                  <Button variant="danger" onClick={() => setForm({ ...EMPTY, focusKeyword: form.focusKeyword })}>
                    Restablecer todos los campos
                  </Button>
                  <p className="mt-2 text-16 text-muted">La página vuelve a usar sus valores originales. No se aplica hasta que guardes.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <aside aria-label="Análisis SEO" className="xl:sticky xl:top-24 xl:self-start">
          <AnalysisRail checks={checks} score={score} loading={probe.status === 'loading'} error={probe.status === 'error'} dirty={dirty} keyword={form.focusKeyword} onReanalyze={reanalyze} />
        </aside>
      </div>
    </div>
  )
}
