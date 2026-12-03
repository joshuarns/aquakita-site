/**
 * Elementor "waves" shape divider, reproduced 1:1 (same path and geometry) so the
 * section edges match the original site.
 *
 * - position: 'top' | 'bottom'
 * - height:   CSS height of the wave (e.g. 'h-[80px] max-md:h-[50px]')
 * - flip:     mirror horizontally
 * - className: fill colour via `fill-*` utilities (defaults to white)
 */
const WAVE_PATH =
  'M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z'

export default function WaveShape({ position = 'bottom', height = 'h-[80px]', flip = false, className = 'fill-white' }) {
  const isBottom = position === 'bottom'

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 z-[1] w-full overflow-hidden leading-none ${
        isBottom ? '-bottom-px rotate-180' : '-top-px'
      }`}
    >
      <svg
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        className={`relative left-1/2 block w-[calc(100%+1.3px)] -translate-x-1/2 ${height} ${
          flip ? '-scale-x-100' : ''
        } ${className}`}
      >
        <path d={WAVE_PATH} />
      </svg>
    </div>
  )
}
