import { motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { reveal } from '../../lib/motion'
import { ChevronLeft, ChevronRight, Expand } from '../ui/Icons'
import Img from './Img'

/**
 * A row of photos you flip through: swipe or scroll sideways, or use the
 * arrow buttons. One and a bit photos show on phones, two on tablets and
 * three on desktop. Each photo opens full size in the lightbox.
 */
export default function Slideshow({ items = [], caption, onOpen }) {
  const track = useRef(null)
  const reduceMotion = useReducedMotion()
  const [edges, setEdges] = useState({ start: true, end: false })

  // Every slide takes the narrowest photo's shape so the row lines up.
  const ratio = Math.min(...items.map((item) => item.width / item.height))

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 4,
    })
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const step = (direction) => {
    const el = track.current
    const slide = el?.firstElementChild
    if (!slide) return
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: direction * (slide.offsetWidth + gap), behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  if (!items.length) return null

  return (
    <motion.figure {...reveal()} aria-roledescription="carousel" aria-label={caption ?? 'Photo slideshow'}>
      <ul
        ref={track}
        onScroll={update}
        className="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain md:gap-6"
      >
        {items.map((item, i) => (
          <li
            key={item.src}
            className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
          >
            <button
              type="button"
              onClick={() => onOpen(item)}
              className="group/slide relative block w-full cursor-zoom-in overflow-hidden bg-mist"
              style={{ aspectRatio: String(ratio) }}
              aria-label={`Enlarge image: ${item.alt}`}
            >
              <Img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 82vw"
                style={item.position ? { objectPosition: item.position } : undefined}
                className="h-full w-full object-cover duration-[1.2s] ease-out-expo group-hover/slide:scale-[1.02]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-paper/85 text-ink opacity-0 backdrop-blur transition-opacity duration-300 group-hover/slide:opacity-100 group-focus-visible/slide:opacity-100 touch:opacity-100"
              >
                <Expand size={15} />
              </span>
            </button>
            {item.caption && <p className="mt-3 text-sm text-graphite">{item.caption}</p>}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between gap-6">
        <figcaption className="text-sm text-graphite">
          {caption && <span>{caption} · </span>}
          {items.length} {items.length === 1 ? 'photo' : 'photos'}
        </figcaption>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={edges.start}
            aria-label="Previous photos"
            className="flex size-11 items-center justify-center rounded-full border border-ink transition-colors duration-300 hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-25"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={edges.end}
            aria-label="Next photos"
            className="flex size-11 items-center justify-center rounded-full border border-ink transition-colors duration-300 hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-25"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </motion.figure>
  )
}
