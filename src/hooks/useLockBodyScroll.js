import { useEffect } from 'react'

/** Stops the page behind an overlay from scrolling while `active`. */
export function useLockBodyScroll(active) {
  useEffect(() => {
    if (!active) return
    const html = document.documentElement
    const body = document.body
    const scrollbar = window.innerWidth - html.clientWidth
    const previous = { overflow: html.style.overflow, paddingRight: body.style.paddingRight }
    html.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    return () => {
      html.style.overflow = previous.overflow
      body.style.paddingRight = previous.paddingRight
    }
  }, [active])
}
