import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** `false` while prerendering and during hydration, `true` afterwards. */
export default function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
