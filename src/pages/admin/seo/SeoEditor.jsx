import { useEffect, useMemo, useState } from 'react'
import { SITE_URL } from '@/data/site'
import { SEO_FIELDS } from '@/lib/seoOverrides'
import { DESCRIPTION_MAX, DESCRIPTION_MIN, TITLE_MAX_PX, analyze, scoreStatus, titleWidth } from './analysis'
import { post } from './api'
import PageProbe from './PageProbe'
import { GooglePreview, SocialPreview } from './Previews'
import { StatusDot } from './StatusDot'

const EMPTY = Object.fromEntries(SEO_FIELDS.map((field) => [field, field === 'noindex' || field === 'nofollow' ? false : '']))
const pickFields = (entry) => Object.fromEntries(SEO_FIELDS.map((field) => [field, entry?.[field] ?? EMPTY[field]]))
const absolute = (url) => (!url || url.startsWith('http') ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`)

const BAR = { good: 'bg-[#7ad03a]', ok: 'bg-[#ee7c1b]', bad: 'bg-[#dc3232]' }

function Meter({ value, max, status, label }) {
  return (
    <div className="mt-2 flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-mist" role="meter" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={label}>
        <div className={`h-full rounded-full transition-all ${BAR[status]}`} style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
      </div>
      <span className="w-[150px] shrink-0 text-right text-16 text-ink/60">{label}</span>
    </div>
  )
}

function Field({ label, hint, children, id }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-16 font-semibold text-ink">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-16 text-ink/60">{hint}</p>}
    </div>
  )
}

const inputClass = 'w-full rounded-lg border border-gray-ui bg-white px-3 py-2 text-16 text-ink outline-none transition placeholder:text-ink/40 focus:border-primary focus:ring-2 focus:ring-primary/20'

function Card({ title, children, aside }) {
  return (
    <section className="rounded-xl border border-gray-ui/70 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-24 text-accent">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  )
}

function Toggle({ checked, onChange, label, hint }) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span className="relative mt-1 h-6 w-11 shrink-0 rounded-full bg-gray-ui transition peer-checked:bg-[#dc3232] peer-focus-visible:ring-2 peer-focus-visible:ring-primary after:absolute after:top-1 after:left-1 after:size-4 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
      <span>
        <span className="block text-16 font-semibold text-ink">{label}</span>
        <span className="block text-16 text-ink/60">{hint}</span>
      </span>
    </label>
  )
}

/**
 * Editor of one page: focus keyphrase, SEO title and description with Google preview,
 * live analysis, social card and advanced options (canonical, noindex, nofollow).
 */
export default function SeoEditor({ path, entry, onSaved, onDirtyChange }) {
  const saved = useMemo(() => pickFields(entry), [entry])
  const [form, setForm] = useState(saved)
  const [probe, setProbe] = useState({ status: 'loading' })
  const [probeKey, setProbeKey] = useState(0)
  const [state, setState] = useState({ saving: false, message: '', error: false })

  useEffect(() => {
    setForm(saved)
  }, [saved])

  const dirty = JSON.stringify(form) !== JSON.stringify(saved)
  useEffect(() => {
    onDirtyChange(dirty)
  }, [dirty, onDirtyChange])

  const set = (field) => (value) => {
    setForm((f) => ({ ...f, [field]: value }))
    setState((s) => ({ ...s, message: '' }))
  }

  const defaults = probe.defaults ?? {}
  const title = form.title || defaults.title || ''
  const description = form.description || defaults.description || ''
  const image = absolute(form.ogImage) || defaults.image || ''
  const url = absolute(form.canonical) || `${SITE_URL}${path}`

  const { checks, score } = useMemo(
    () => analyze({ keyword: form.focusKeyword, title, description, path, noindex: form.noindex, image, content: probe.content ?? null }),
    [form.focusKeyword, title, description, path, form.noindex, image, probe.content],
  )

  const width = titleWidth(title)
  const titleStatus = !title || width > TITLE_MAX_PX ? 'bad' : title.length < 30 ? 'ok' : 'good'
  const descStatus = !description.length ? 'bad' : description.length > DESCRIPTION_MAX ? 'bad' : description.length < DESCRIPTION_MIN ? 'ok' : 'good'

  async function save() {
    setState({ saving: true, message: '', error: false })
    try {
      const { page } = await post('save', { path, seo: form, defaults: probe.defaults ?? {}, score: probe.content ? score : undefined })
      onSaved(path, page)
      setState({ saving: false, message: 'Cambios guardados y publicados.', error: false })
    } catch (error) {
      setState({ saving: false, message: error.message, error: true })
    }
  }

  const reanalyze = () => {
    setProbe({ status: 'loading' })
    setProbeKey((k) => k + 1)
  }

  return (
    <div className="mx-auto max-w-[960px] px-6 pt-6 pb-32">
      <PageProbe
        key={`${path}-${probeKey}`}
        path={path}
        onReady={({ defaults: d, content }) => setProbe({ status: 'ready', defaults: d, content })}
        onError={(error) => setProbe({ status: 'error', error: error.message })}
      />

      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-16 text-ink/60">Editando</p>
          <h1 className="text-32 break-all">{decodeURI(path)}</h1>
        </div>
        <div className="flex items-center gap-3">
          <a href={`${import.meta.env.BASE_URL}${path.slice(1)}`} target="_blank" rel="noreferrer" className="rounded-lg border border-gray-ui bg-white px-4 py-2 text-16 text-ink hover:border-accent hover:text-accent">
            Ver página ↗
          </a>
        </div>
      </header>

      <div className="grid gap-6">
        <Card
          title="SEO"
          aside={
            <span className="flex items-center gap-2 text-16 text-ink/70">
              <StatusDot status={probe.status === 'loading' ? 'none' : scoreStatus(score)} />
              {probe.status === 'loading' ? 'Analizando…' : `Puntuación ${score}/100`}
            </span>
          }
        >
          <div className="grid gap-6">
            <Field id="kw" label="Frase clave objetivo" hint="La búsqueda principal por la que quieres que aparezca esta página.">
              <input id="kw" className={inputClass} value={form.focusKeyword} onChange={(e) => set('focusKeyword')(e.target.value)} placeholder="p. ej. fabricante de toboganes acuáticos" />
            </Field>

            <div>
              <p className="mb-2 text-16 font-semibold text-ink">Vista previa en Google</p>
              <GooglePreview title={title} description={description} url={url} />
            </div>

            <Field id="title" label="Título SEO" hint={form.title ? 'Déjalo vacío para usar el título definido en el código.' : 'Se está usando el título por defecto de la página.'}>
              <input id="title" className={inputClass} value={form.title} onChange={(e) => set('title')(e.target.value)} placeholder={defaults.title ?? 'Cargando título por defecto…'} />
              <Meter value={width} max={TITLE_MAX_PX} status={titleStatus} label={`${title.length} car. · ${width}px`} />
            </Field>

            <Field id="desc" label="Meta descripción" hint={`Ideal entre ${DESCRIPTION_MIN} y ${DESCRIPTION_MAX} caracteres.`}>
              <textarea id="desc" rows={3} className={inputClass} value={form.description} onChange={(e) => set('description')(e.target.value)} placeholder={defaults.description ?? 'Cargando descripción por defecto…'} />
              <Meter value={description.length} max={DESCRIPTION_MAX} status={descStatus} label={`${description.length} / ${DESCRIPTION_MAX} car.`} />
            </Field>
          </div>
        </Card>

        <Card
          title="Análisis"
          aside={
            <button type="button" onClick={reanalyze} className="text-16 text-primary hover:underline" disabled={probe.status === 'loading'}>
              Volver a analizar
            </button>
          }
        >
          {probe.status === 'error' && <p className="mb-4 rounded-lg bg-[#dc3232]/10 px-4 py-3 text-16 text-[#a12020]">No se pudo leer el contenido de la página ({probe.error}). Solo se analizan los metadatos.</p>}
          {probe.status === 'loading' && <p className="mb-4 text-16 text-ink/60">Cargando la página para analizar su contenido…</p>}
          <ul className="grid gap-3">
            {checks.map((c) => (
              <li key={c.id} className="flex gap-3 text-16">
                <StatusDot status={c.status} className="mt-1.5" />
                <span>
                  <strong className="font-semibold">{c.label}:</strong> {c.message}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Redes sociales">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="grid content-start gap-5">
              <Field id="og-title" label="Título para redes" hint="Vacío = usa el título SEO.">
                <input id="og-title" className={inputClass} value={form.ogTitle} onChange={(e) => set('ogTitle')(e.target.value)} placeholder={title} />
              </Field>
              <Field id="og-desc" label="Descripción para redes" hint="Vacío = usa la meta descripción.">
                <textarea id="og-desc" rows={3} className={inputClass} value={form.ogDescription} onChange={(e) => set('ogDescription')(e.target.value)} placeholder={description} />
              </Field>
              <Field id="og-image" label="Imagen (URL)" hint="1200 × 630 px. Ruta del sitio (/og/imagen.webp) o URL completa.">
                <input id="og-image" className={inputClass} value={form.ogImage} onChange={(e) => set('ogImage')(e.target.value)} placeholder={defaults.image ?? ''} />
              </Field>
            </div>
            <div>
              <p className="mb-2 text-16 font-semibold text-ink">Vista previa (Facebook, WhatsApp, LinkedIn)</p>
              <SocialPreview title={form.ogTitle || title} description={form.ogDescription || description} image={form.ogImage || defaults.image} />
            </div>
          </div>
        </Card>

        <Card title="Avanzado">
          <div className="grid gap-6">
            <Field id="canonical" label="URL canónica" hint="Vacío = la propia URL de la página. Úsala solo si el contenido está duplicado en otra URL.">
              <input id="canonical" className={inputClass} value={form.canonical} onChange={(e) => set('canonical')(e.target.value)} placeholder={`${SITE_URL}${path}`} />
            </Field>
            <Toggle checked={form.noindex} onChange={set('noindex')} label="No indexar (noindex)" hint="La página no aparecerá en Google y se quitará del sitemap.xml." />
            <Toggle checked={form.nofollow} onChange={set('nofollow')} label="No seguir enlaces (nofollow)" hint="Google no seguirá los enlaces de esta página." />
          </div>
        </Card>
      </div>

      <div className="fixed right-0 bottom-0 left-0 z-10 border-t border-gray-ui bg-white/95 backdrop-blur lg:left-[380px]">
        <div className="mx-auto flex max-w-[960px] flex-wrap items-center gap-3 px-6 py-4">
          <button
            type="button"
            onClick={save}
            disabled={!dirty || state.saving}
            className="rounded-lg bg-primary px-6 py-2 text-16 font-semibold text-white transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
          >
            {state.saving ? 'Guardando…' : 'Guardar cambios'}
          </button>
          <button type="button" onClick={() => setForm(saved)} disabled={!dirty || state.saving} className="rounded-lg px-4 py-2 text-16 text-ink hover:bg-mist disabled:opacity-40">
            Descartar
          </button>
          <button
            type="button"
            onClick={() => setForm({ ...EMPTY, focusKeyword: form.focusKeyword })}
            className="rounded-lg px-4 py-2 text-16 text-ink/70 hover:bg-mist"
            title="Vacía los campos para volver a los valores definidos en el código"
          >
            Restaurar valores originales
          </button>
          {state.message && (
            <p role="status" className={`ml-auto text-16 ${state.error ? 'text-[#a12020]' : 'text-[#3d7a12]'}`}>
              {state.message}
            </p>
          )}
          {!state.message && dirty && <p className="ml-auto text-16 text-ink/60">Hay cambios sin guardar</p>}
        </div>
      </div>
    </div>
  )
}
