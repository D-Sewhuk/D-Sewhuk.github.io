import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../../lib/motion'
import { Expand, Grip } from '../ui/Icons'

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

// Browsers throw if the pointer was already released (e.g. a very fast tap).
const capture = (el, pointerId) => {
  try {
    el.setPointerCapture(pointerId)
  } catch {
    /* pointer already gone — nothing to capture */
  }
}

/**
 * Drag between two aligned images (e.g. concept sketch → final render).
 * Mouse: press and drag anywhere. Touch: swipe sideways (vertical swipes
 * still scroll the page) or tap to jump. Keyboard: arrow keys, Home / End.
 *
 * Opens half and half, `before` on the left. With `startOnBefore` it opens on
 * `before` alone, handle at the left edge; dragging right uncovers `after`.
 */
export default function BeforeAfterSlider({
  before,
  after,
  beforeLabel = 'Before',
  afterLabel = 'After',
  caption,
  startOnBefore = false,
  hideLabels = false,
  onExpand,
}) {
  const start = startOnBefore ? 7 : 50
  // The left image is clipped at the handle; the right one sits underneath.
  const [left, right] = startOnBefore ? [after, before] : [before, after]
  const [leftLabel, rightLabel] = startOnBefore ? [afterLabel, beforeLabel] : [beforeLabel, afterLabel]
  const frameRef = useRef(null)
  const handleRef = useRef(null)
  const drag = useRef(null)
  const [dragging, setDragging] = useState(false)
  const reduceMotion = useReducedMotion()
  const inView = useInView(frameRef, { once: true, amount: 0.6 })

  const position = useMotionValue(start)
  const clipPath = useTransform(position, (p) => `inset(0 ${100 - p}% 0 0)`)
  const handleLeft = useTransform(position, (p) => `${p}%`)
  const leftLabelOpacity = useTransform(position, [10, 24], [0, 1])
  const rightLabelOpacity = useTransform(position, [80, 94], [1, 0])

  // Keep the slider's accessible value in sync without re-rendering on every frame.
  useMotionValueEvent(position, 'change', (p) => {
    const value = Math.round(p)
    handleRef.current?.setAttribute('aria-valuenow', String(value))
    handleRef.current?.setAttribute('aria-valuetext', `${value}% ${leftLabel}`)
  })

  // A small nudge the first time it scrolls into view, hinting that it moves.
  useEffect(() => {
    if (!inView || reduceMotion) return
    const controls = animate(position, startOnBefore ? [start, 24, start] : [50, 40, 60, 50], { duration: 1.6, ease: 'easeInOut', delay: 0.3 })
    return () => controls.stop()
  }, [inView, reduceMotion, position, start, startOnBefore])

  const positionFor = (clientX) => {
    const r = frameRef.current.getBoundingClientRect()
    return clamp(((clientX - r.left) / r.width) * 100, 0, 100)
  }

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    position.stop()
    const mouse = e.pointerType === 'mouse'
    drag.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, active: mouse }
    if (mouse) {
      e.preventDefault()
      capture(frameRef.current, e.pointerId)
      position.set(positionFor(e.clientX))
      setDragging(true)
    }
  }

  const onPointerMove = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    if (!d.active) {
      const dx = Math.abs(e.clientX - d.startX)
      const dy = Math.abs(e.clientY - d.startY)
      if (dx < 4 && dy < 4) return
      if (dy > dx) {
        drag.current = null // vertical swipe — let the page scroll
        return
      }
      d.active = true
      capture(frameRef.current, e.pointerId)
      setDragging(true)
    }
    position.set(positionFor(e.clientX))
  }

  const onPointerEnd = (e) => {
    const d = drag.current
    if (d && d.id === e.pointerId && !d.active && e.type === 'pointerup') {
      animate(position, positionFor(e.clientX), { duration: 0.45, ease: EASE }) // tap to jump
    }
    drag.current = null
    setDragging(false)
  }

  const onKeyDown = (e) => {
    const step = e.shiftKey ? 10 : 2
    const target = {
      ArrowLeft: position.get() - step,
      ArrowDown: position.get() - step,
      ArrowRight: position.get() + step,
      ArrowUp: position.get() + step,
      Home: 0,
      End: 100,
    }[e.key]
    if (target === undefined) return
    e.preventDefault()
    position.stop()
    animate(position, clamp(target, 0, 100), { duration: 0.2, ease: EASE })
  }

  return (
    <figure>
      <div
        ref={frameRef}
        className={`relative select-none overflow-hidden bg-mist ${dragging ? 'cursor-grabbing' : 'cursor-ew-resize'}`}
        style={{ aspectRatio: `${after.width} / ${after.height}`, touchAction: 'pan-y' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        <img
          src={right.src}
          alt={right.alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <motion.img
          src={left.src}
          alt={left.alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath }}
        />

        {!hideLabels && (<>
        <motion.span
          className="eyebrow pointer-events-none absolute left-3 top-3 bg-paper/85 px-2 py-1 text-ink backdrop-blur md:left-4 md:top-4"
          style={{ opacity: leftLabelOpacity }}
        >
          {leftLabel}
        </motion.span>
        <motion.span
          className="eyebrow pointer-events-none absolute right-3 top-3 bg-ink/80 px-2 py-1 text-paper backdrop-blur md:right-4 md:top-4"
          style={{ opacity: rightLabelOpacity }}
        >
          {rightLabel}
        </motion.span>
        </>)}

        <motion.div className="pointer-events-none absolute inset-y-0 w-0" style={{ left: handleLeft }}>
          <div className="absolute inset-y-0 w-px -translate-x-1/2 bg-paper shadow-[0_0_0_0.5px_rgb(0_0_0/0.35)]" />
          <div
            ref={handleRef}
            role="slider"
            tabIndex={0}
            aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={start}
            aria-valuetext={`${start}% ${leftLabel}`}
            onKeyDown={onKeyDown}
            className={`pointer-events-auto absolute left-0 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper text-ink shadow-[0_8px_24px_-8px_rgb(0_0_0/0.45)] outline-offset-4 transition-[scale] duration-300 ease-out-expo md:size-14 ${
              dragging ? 'scale-90' : 'hover:scale-110'
            }`}
          >
            <Grip size={20} />
          </div>
        </motion.div>

        {onExpand && (
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onExpand}
            className="absolute bottom-3 right-3 flex size-11 items-center justify-center rounded-full bg-paper/85 text-ink backdrop-blur transition-colors hover:bg-paper md:bottom-4 md:right-4"
            aria-label="View both images full screen"
          >
            <Expand size={16} />
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex items-start justify-between gap-6">
        <span className="text-sm text-graphite">{caption}</span>
        <span className="eyebrow hidden shrink-0 text-graphite sm:inline">← Drag →</span>
      </figcaption>
    </figure>
  )
}
