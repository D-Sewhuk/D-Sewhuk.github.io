import { useLayoutEffect, useRef, useState } from 'react'

/** <img> that fades in once loaded and lazy-loads by default. */
export default function Img({ className = '', loading = 'lazy', onLoad, ...props }) {
  const ref = useRef(null)
  const [loaded, setLoaded] = useState(false)

  // Cached images can finish before React attaches onLoad.
  useLayoutEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setLoaded(true)
  }, [props.src])

  return (
    <img
      ref={ref}
      loading={loading}
      decoding="async"
      draggable={false}
      onLoad={(e) => {
        setLoaded(true)
        onLoad?.(e)
      }}
      className={`transition-[opacity,transform,translate,scale,filter] ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      {...props}
    />
  )
}
