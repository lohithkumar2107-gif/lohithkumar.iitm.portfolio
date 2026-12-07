'use client'

import { useSyncExternalStore } from 'react'
import { useReducedMotion } from 'motion/react'

const emptySubscribe = () => () => {}

/**
 * Hydration-safe wrapper around Motion's useReducedMotion().
 * Returns false on SSR and the initial hydration pass so server/client markup match,
 * then immediately reflects the user's prefers-reduced-motion preference.
 */
export function useSafeReducedMotion(): boolean {
  const reduced = useReducedMotion()
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
  return hydrated ? Boolean(reduced) : false
}
