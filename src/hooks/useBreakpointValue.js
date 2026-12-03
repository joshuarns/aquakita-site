import { useSyncExternalStore } from 'react'

const subscribe = (callback) => {
  window.addEventListener('resize', callback)
  return () => window.removeEventListener('resize', callback)
}

/**
 * Picks a value per breakpoint ({ base, md, lg }) and re-renders on resize.
 * The server snapshot (prerender + hydration) always uses `lg`, so the first
 * client render matches the static HTML.
 */
export default function useBreakpointValue({ base, md = base, lg = md }) {
  return useSyncExternalStore(
    subscribe,
    () => (window.innerWidth >= 1025 ? lg : window.innerWidth >= 768 ? md : base),
    () => lg,
  )
}
