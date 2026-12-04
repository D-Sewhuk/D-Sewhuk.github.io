import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

/**
 * Scrolls to the element named by the URL #hash — instantly when the page
 * first loads, smoothly when the hash changes while already on the page.
 */
export function useHashScroll() {
  const location = useLocation()
  const mounted = useRef(false)

  useEffect(() => {
    const first = !mounted.current
    mounted.current = true
    if (!location.hash) return
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    // Layout offset, ignoring the page's own enter transform.
    let top = -parseFloat(getComputedStyle(target).scrollMarginTop)
    for (let node = target; node; node = node.offsetParent) top += node.offsetTop
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top, behavior: first || reduce ? 'auto' : 'smooth' })
  }, [location.key, location.hash])
}
