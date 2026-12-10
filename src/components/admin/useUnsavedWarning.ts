import { useEffect } from 'react'

export const LEAVE_PROMPT = 'You have unsaved changes. Leave without saving?'

function isInternalNavigation(event: MouseEvent): HTMLAnchorElement | null {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return null
  }
  const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null
  if (!(anchor instanceof HTMLAnchorElement) || (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) {
    return null
  }
  const url = new URL(anchor.href, window.location.href)
  const samePage = url.origin === window.location.origin && url.pathname === window.location.pathname
  return url.origin === window.location.origin && !samePage ? anchor : null
}

/**
 * While `dirty`, asks before the tab closes or reloads and before any in-app link
 * leaves the page. The click check runs in the capture phase so it beats Next's Link handler.
 */
export default function useUnsavedWarning(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return
    const beforeUnload = (event: BeforeUnloadEvent) => event.preventDefault()
    const click = (event: MouseEvent) => {
      if (isInternalNavigation(event) && !window.confirm(LEAVE_PROMPT)) {
        event.preventDefault()
        event.stopPropagation()
      }
    }
    window.addEventListener('beforeunload', beforeUnload)
    document.addEventListener('click', click, true)
    return () => {
      window.removeEventListener('beforeunload', beforeUnload)
      document.removeEventListener('click', click, true)
    }
  }, [dirty])
}
