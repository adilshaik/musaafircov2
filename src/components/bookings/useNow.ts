import { useSyncExternalStore } from 'react'

const TICK_MS = 1000

function subscribe(onTick: () => void): () => void {
  const timer = setInterval(onTick, TICK_MS)
  return () => clearInterval(timer)
}

// Whole seconds so the snapshot is stable between ticks.
function getSnapshot(): number {
  return Math.floor(Date.now() / TICK_MS) * TICK_MS
}

function getServerSnapshot(): null {
  return null
}

/** Current time in ms, refreshed every second; null during server render and hydration. */
export function useNow(): number | null {
  return useSyncExternalStore<number | null>(subscribe, getSnapshot, getServerSnapshot)
}
