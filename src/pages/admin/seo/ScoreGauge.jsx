import { scoreStatus } from './analysis'
import { STATUS } from './ui'

const RING = { good: 'stroke-good', ok: 'stroke-warn', bad: 'stroke-bad', none: 'stroke-line' }

/**
 * The SEO score as the water level of a pool: the fuller, the better. The ring takes the
 * traffic-light color, so the state reads at a glance even without the number.
 */
export default function ScoreGauge({ score, size = 128, caption }) {
  const status = scoreStatus(score)
  const level = score ?? 0
  const amp = size * 0.04
  const w = size
  const surface = size * (1 - level / 100) - amp
  const wave = (offset) => `M0 ${amp + offset} Q ${w / 4} ${offset - amp} ${w / 2} ${amp + offset} T ${w} ${amp + offset} T ${w * 1.5} ${amp + offset} T ${w * 2} ${amp + offset} V ${size * 2} H 0 Z`
  const clip = `gauge-${size}`

  return (
    <figure className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox={`0 0 ${size} ${size}`} className="size-full" aria-hidden="true">
          <defs>
            <clipPath id={clip}>
              <circle cx={size / 2} cy={size / 2} r={size / 2 - 6} />
            </clipPath>
          </defs>
          <circle cx={size / 2} cy={size / 2} r={size / 2 - 6} className="fill-canvas" />
          <g clipPath={`url(#${clip})`}>
            <g className="transition-transform duration-700 ease-out motion-reduce:transition-none" style={{ transform: `translateY(${score == null ? size : surface}px)` }}>
              <path d={wave(amp)} className="fill-primary/35 [transform-box:fill-box] motion-safe:animate-wave [animation-duration:11s]" />
              <path d={wave(0)} className="fill-primary [transform-box:fill-box] motion-safe:animate-wave" />
            </g>
          </g>
          <circle cx={size / 2} cy={size / 2} r={size / 2 - 2} fill="none" strokeWidth="3" className={`${RING[status]} transition-colors`} />
        </svg>
        <span className={`absolute inset-0 grid place-items-center font-heading text-32 font-bold tabular-nums ${level > 58 ? 'text-white' : 'text-lagoon'}`}>{score ?? '–'}</span>
      </div>
      <figcaption className="text-center">
        <span className={`block text-16 font-semibold ${STATUS[status].text}`}>{STATUS[status].label}</span>
        {caption && <span className="block text-16 text-muted">{caption}</span>}
      </figcaption>
    </figure>
  )
}
