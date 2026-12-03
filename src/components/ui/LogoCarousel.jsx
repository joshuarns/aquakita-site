import { useCallback, useEffect, useState } from 'react'
import useBreakpointValue from '@/hooks/useBreakpointValue'

/**
 * Infinite, auto-playing logo carousel with bullet pagination (replaces Swiper):
 * N visible slides, one-slide steps, pauses on hover/focus and when the tab is hidden.
 * `perView` is an object of { base, md, lg } slide counts.
 */
export default function LogoCarousel({ items, perView = { base: 2, md: 3, lg: 4 }, interval = 3000, speed = 500, label }) {
  const count = items.length
  const visible = useBreakpointValue(perView)
  // Clone the first `visible` items at the end so the loop can wrap seamlessly.
  const slides = [...items, ...items.slice(0, visible)]

  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => {
    setAnimate(true)
    setIndex((i) => i + 1)
  }, [])

  useEffect(() => {
    if (paused || count <= visible) return
    const timer = setInterval(() => {
      if (!document.hidden) next()
    }, interval)
    return () => clearInterval(timer)
  }, [paused, interval, next, count, visible])

  // After sliding onto the cloned tail, jump back to the real first slide without animation.
  const handleTransitionEnd = () => {
    if (index >= count) {
      setAnimate(false)
      setIndex(0)
    }
  }

  const goTo = (i) => {
    setAnimate(true)
    setIndex(i)
  }

  const active = index % count

  return (
    <section
      className="w-full"
      aria-roledescription="carrusel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <ul
          className="flex"
          style={{
            transform: `translateX(-${(index * 100) / visible}%)`,
            transition: animate ? `transform ${speed}ms ease` : 'none',
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((item, i) => (
            <li
              key={`${item.name}-${i}`}
              className="shrink-0"
              style={{ width: `${100 / visible}%` }}
              aria-hidden={i >= count || undefined}
            >
              <img src={item.logo} alt={i >= count ? '' : `Logotipo de ${item.name}, cliente de Aquakita`} width="273" height="184" loading="lazy" decoding="async" className="mx-auto w-full" />
            </li>
          ))}
        </ul>
      </div>

      <div className="flex h-[30px] items-center justify-center gap-[14px] pb-[4px]">
        {items.map((item, i) => (
          <button
            key={item.name}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Ir al logo ${i + 1}`}
            aria-current={i === active || undefined}
            className={`size-[7px] rounded-full bg-black transition-opacity ${i === active ? 'opacity-100' : 'opacity-20 hover:opacity-50'}`}
          />
        ))}
      </div>
    </section>
  )
}
