import { useEffect, useId, useRef } from 'react'

/* Shared building blocks of the SEO panel. Colors come from the admin tokens in
   src/styles/index.css (lagoon, canvas, line, muted, good, warn, bad). */

export const STATUS = {
  good: { label: 'Bien', dot: 'bg-good', text: 'text-good', bar: 'bg-good' },
  ok: { label: 'Mejorable', dot: 'bg-warn', text: 'text-warn-ink', bar: 'bg-warn' },
  bad: { label: 'Necesita trabajo', dot: 'bg-bad', text: 'text-bad', bar: 'bg-bad' },
  none: { label: 'Sin analizar', dot: 'bg-line', text: 'text-muted', bar: 'bg-line' },
}

export function StatusDot({ status, className = '' }) {
  return <span role="img" aria-label={STATUS[status].label} title={STATUS[status].label} className={`inline-block size-2.5 shrink-0 rounded-full ${STATUS[status].dot} ${className}`} />
}

const BUTTON = {
  primary: 'bg-primary text-white hover:bg-accent disabled:bg-primary/40',
  secondary: 'border border-line bg-white text-ink hover:border-muted disabled:text-muted/60',
  ghost: 'text-ink hover:bg-canvas disabled:text-muted/60',
  danger: 'border border-bad/40 bg-white text-bad hover:bg-bad/5',
}

export function Button({ variant = 'secondary', className = '', ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-16 font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed ${BUTTON[variant]} ${className}`}
      {...props}
    />
  )
}

export const inputClass =
  'w-full rounded-lg border border-line bg-white px-3 py-2 text-16 text-ink outline-none transition placeholder:text-muted/70 hover:border-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15'

/**
 * Form field. `overridden` shows whether the value replaces the page's default (and offers
 * to go back to it), so it is always clear where the value on the page comes from.
 */
export function Field({ label, hint, overridden, onReset, children, id }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-16 font-semibold text-ink">
          {label}
        </label>
        {overridden !== undefined &&
          (overridden ? (
            <span className="flex items-baseline gap-3 text-16">
              <span className="text-primary">Personalizado</span>
              <button type="button" onClick={onReset} className="text-muted underline decoration-line underline-offset-4 hover:text-ink">
                Restablecer
              </button>
            </span>
          ) : (
            <span className="text-16 text-muted">Valor de la página</span>
          ))}
      </div>
      {children}
      {hint && <p className="mt-2 text-16 text-muted">{hint}</p>}
    </div>
  )
}

/** Length meter under the title and description fields. */
export function Meter({ value, max, status, label }) {
  return (
    <div className="mt-2 flex items-center gap-4">
      <meter min={0} max={max} value={Math.min(value, max)} aria-label={label} className="sr-only" />
      <div aria-hidden="true" className="h-1.5 flex-1 overflow-hidden rounded-full bg-canvas">
        <div className={`h-full rounded-full transition-[width] duration-300 ${STATUS[status].bar}`} style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
      </div>
      <span className={`shrink-0 text-16 tabular-nums ${STATUS[status].text}`}>{label}</span>
    </div>
  )
}

export function Toggle({ checked, onChange, label, hint }) {
  const id = useId()
  return (
    <div className="flex items-start justify-between gap-6">
      <label htmlFor={id} className="cursor-pointer">
        <span className="block text-16 font-semibold text-ink">{label}</span>
        <span className="block text-16 text-muted">{hint}</span>
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative mt-1 h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${checked ? 'bg-bad' : 'bg-line'}`}
      >
        <span className={`absolute top-1 left-1 size-4 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`} />
      </button>
    </div>
  )
}

/** Segmented control (radio group). */
export function Segmented({ options, value, onChange, label, tone = 'light' }) {
  const dark = tone === 'dark'
  return (
    <div role="radiogroup" aria-label={label} className={`inline-flex rounded-lg p-1 ${dark ? 'bg-white/10' : 'bg-canvas'}`}>
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={`rounded-md px-3 py-1 text-16 transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
              active ? (dark ? 'bg-white text-lagoon' : 'bg-white text-ink shadow-sm') : dark ? 'text-white/75 hover:text-white' : 'text-muted hover:text-ink'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

/** Accessible tabs (arrow keys move between them). */
export function Tabs({ tabs, value, onChange }) {
  const refs = useRef({})
  const keys = tabs.map((t) => t.value)
  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    const next = keys[(keys.indexOf(value) + step + keys.length) % keys.length]
    onChange(next)
    refs.current[next]?.focus()
  }
  return (
    <div role="tablist" className="flex gap-6 overflow-x-auto border-b border-line" onKeyDown={onKeyDown}>
      {tabs.map((tab) => {
        const active = tab.value === value
        return (
          <button
            key={tab.value}
            ref={(el) => (refs.current[tab.value] = el)}
            id={`tab-${tab.value}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={`panel-${tab.value}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(tab.value)}
            className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 pb-3 text-16 whitespace-nowrap font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
              active ? 'border-primary text-ink' : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {tab.label}
            {tab.badge}
          </button>
        )
      })}
    </div>
  )
}

/** Transient confirmation at the bottom of the screen. */
export function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast || toast.error) return
    const timer = setTimeout(onClose, 4000)
    return () => clearTimeout(timer)
  }, [toast, onClose])

  if (!toast) return null
  return (
    <div role={toast.error ? 'alert' : 'status'} className="fixed bottom-6 left-1/2 z-50 flex max-w-[calc(100vw-32px)] -translate-x-1/2 items-start gap-4 rounded-xl bg-lagoon px-5 py-3 text-16 text-white shadow-panel">
      <span className={`mt-2 size-2.5 shrink-0 rounded-full ${toast.error ? 'bg-bad' : 'bg-good'}`} aria-hidden="true" />
      <span>{toast.message}</span>
      <button type="button" onClick={onClose} className="-mr-2 px-2 text-white/70 hover:text-white" aria-label="Cerrar aviso">
        ✕
      </button>
    </div>
  )
}

export const ExternalIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M9 3h4v4M13 3 7 9M11 9.5V13H3V5h3.5" />
  </svg>
)
