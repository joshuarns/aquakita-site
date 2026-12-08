const COLORS = { good: 'bg-[#7ad03a]', ok: 'bg-[#ee7c1b]', bad: 'bg-[#dc3232]', none: 'bg-gray-ui' }
const LABELS = { good: 'Bien', ok: 'Mejorable', bad: 'Problema', none: 'Sin analizar' }

/** Yoast-style traffic light. */
export function StatusDot({ status, className = '' }) {
  return <span role="img" aria-label={LABELS[status]} title={LABELS[status]} className={`inline-block size-3 shrink-0 rounded-full ${COLORS[status]} ${className}`} />
}
