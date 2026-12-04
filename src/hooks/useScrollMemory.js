import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

/**
 * Remembers the scroll position of each history entry. Returns a callback to
 * run once the outgoing page has finished its exit animation: back/forward
 * restores the saved position, any other navigation starts at the top
 * (pages with a #hash scroll themselves).
 */
export function useScrollMemory() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const positions = useRef(new Map())
  const latest = useRef({ location, navigationType })

  useLayoutEffect(() => {
    latest.current = { location, navigationType }
  })

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  useEffect(() => {
    const save = () => positions.current.set(location.key, window.scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [location.key])

  return useCallback(() => {
    const { location, navigationType } = latest.current
    if (location.hash) return
    const saved = navigationType === 'POP' ? positions.current.get(location.key) : undefined
    window.scrollTo(0, 0)
    // Wait for the incoming page to lay out before restoring a saved offset.
    if (saved) requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, saved)))
  }, [])
}
