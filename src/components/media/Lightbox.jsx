import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { EASE, SPRING } from '../../lib/motion'
import { pad } from '../../lib/projects'
import { ChevronLeft, ChevronRight, Close } from '../ui/Icons'

const MAX_SCALE = 4
const TAP_ZOOM = 2.5
const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

/**
 * Full-screen image viewer.
 * Desktop: click image or scroll to zoom, drag to pan, click outside / Esc to close, ← → to browse.
 * Touch:   pinch or double-tap to zoom, drag to pan, swipe down to close, swipe sideways to browse.
 */
export default function Lightbox({ items, index, onIndexChange, onClose }) {
  const dialogRef = useRef(null)
  const stageRef = useRef(null)
  const imgRef = useRef(null)
  const pointers = useRef(new Map())
  const gesture = useRef(null)
  const lastTap = useRef({ time: 0, x: 0, y: 0 })
  const [zoomed, setZoomed] = useState(false)
  const [direction, setDirection] = useState(0)
  const [touchUI] = useState(() => window.matchMedia('(hover: none)').matches)

  // Zoom / pan of the image itself.
  const scale = useMotionValue(1)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  // Swipe offsets (dismiss + browse), kept separate so zoom maths stay simple.
  const swipeX = useMotionValue(0)
  const swipeY = useMotionValue(0)
  const backdropOpacity = useTransform(swipeY, [-360, 0, 360], [0.2, 1, 0.2])
  const chromeOpacity = useTransform(swipeY, [-140, 0, 140], [0, 1, 0])

  const item = items[index]
  const many = items.length > 1

  useLockBodyScroll(true)
  useFocusTrap(dialogRef, true, onClose)

  const setZoom = useCallback(
    (s, tx, ty, instant = false) => {
      if (instant) {
        scale.set(s)
        x.set(tx)
        y.set(ty)
      } else {
        animate(scale, s, SPRING)
        animate(x, tx, SPRING)
        animate(y, ty, SPRING)
      }
      setZoomed(s > 1.01)
    },
    [scale, x, y],
  )

  /** Keeps a zoomed image from being dragged off screen. */
  const clampPan = useCallback((s, tx, ty) => {
    const stage = stageRef.current
    const img = imgRef.current
    if (!stage || !img) return [0, 0]
    const maxX = Math.max(0, (img.offsetWidth * s - stage.clientWidth) / 2)
    const maxY = Math.max(0, (img.offsetHeight * s - stage.clientHeight) / 2)
    return [clamp(tx, -maxX, maxX), clamp(ty, -maxY, maxY)]
  }, [])

  /** Pointer position relative to the image's resting centre. */
  const focal = useCallback(
    (clientX, clientY) => {
      const r = imgRef.current.getBoundingClientRect()
      return {
        fx: clientX - (r.left + r.width / 2 - x.get() - swipeX.get()),
        fy: clientY - (r.top + r.height / 2 - y.get() - swipeY.get()),
      }
    },
    [x, y, swipeX, swipeY],
  )

  /** Zoom to `target` keeping the point under (clientX, clientY) fixed. */
  const zoomAround = useCallback(
    (target, clientX, clientY, instant) => {
      const s0 = scale.get()
      const s = clamp(target, 1, MAX_SCALE)
      if (s <= 1.001) return setZoom(1, 0, 0, instant)
      const { fx, fy } = focal(clientX, clientY)
      const [tx, ty] = clampPan(s, fx - (s / s0) * (fx - x.get()), fy - (s / s0) * (fy - y.get()))
      setZoom(s, tx, ty, instant)
    },
    [scale, x, y, focal, clampPan, setZoom],
  )

  const settle = useCallback(() => {
    const s = clamp(scale.get(), 1, MAX_SCALE)
    if (s <= 1.01) return setZoom(1, 0, 0)
    const [tx, ty] = clampPan(s, x.get(), y.get())
    setZoom(s, tx, ty)
  }, [scale, x, y, clampPan, setZoom])

  const go = useCallback(
    (step) => {
      if (!many) return
      setDirection(step)
      setZoom(1, 0, 0, true)
      swipeX.set(0)
      onIndexChange((index + step + items.length) % items.length)
    },
    [many, index, items.length, onIndexChange, setZoom, swipeX],
  )

  const dismiss = (dir) => {
    animate(swipeY, dir * window.innerHeight, { duration: 0.25, ease: 'easeIn' })
    onClose()
  }

  // Keyboard browsing (Escape is handled by the focus trap).
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [go])

  // Preload neighbours so browsing feels instant.
  useEffect(() => {
    if (!many) return
    for (const step of [1, -1]) {
      const next = items[(index + step + items.length) % items.length]
      new Image().src = next.full ?? next.src
    }
  }, [index, items, many])

  // Wheel / trackpad-pinch zoom. Non-passive so the page never scrolls behind.
  useEffect(() => {
    const stage = stageRef.current
    const onWheel = (e) => {
      e.preventDefault()
      if (!imgRef.current) return
      const factor = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.002))
      zoomAround(scale.get() * factor, e.clientX, e.clientY, true)
    }
    stage.addEventListener('wheel', onWheel, { passive: false })
    return () => stage.removeEventListener('wheel', onWheel)
  }, [zoomAround, scale])

  // Reset zoom if the viewport changes (rotation, resize).
  useEffect(() => {
    const onResize = () => setZoom(1, 0, 0, true)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [setZoom])

  // ---- Pointer gestures ---------------------------------------------------

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    try {
      stageRef.current.setPointerCapture(e.pointerId)
    } catch {
      /* pointer already released */
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const pts = [...pointers.current.values()]

    if (pts.length === 1) {
      gesture.current = {
        mode: scale.get() > 1.01 ? 'pan' : 'swipe',
        startX: e.clientX,
        startY: e.clientY,
        originX: x.get(),
        originY: y.get(),
        time: performance.now(),
        moved: false,
        axis: null,
        onImage: e.target === imgRef.current,
      }
    } else if (pts.length === 2) {
      const [a, b] = pts
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
      gesture.current = {
        mode: 'pinch',
        distance: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        startScale: scale.get(),
        originX: x.get(),
        originY: y.get(),
        mid,
        focal: focal(mid.x, mid.y),
        moved: true,
      }
      animate(swipeX, 0, SPRING)
      animate(swipeY, 0, SPRING)
    }
  }

  const onPointerMove = (e) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const g = gesture.current
    if (!g) return

    if (g.mode === 'pinch') {
      const pts = [...pointers.current.values()]
      if (pts.length < 2) return
      const [a, b] = pts
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
      const s = clamp((g.startScale * Math.hypot(a.x - b.x, a.y - b.y)) / g.distance, 0.8, MAX_SCALE * 1.2)
      const k = s / g.startScale
      scale.set(s)
      x.set(g.focal.fx - k * (g.focal.fx - g.originX) + (mid.x - g.mid.x))
      y.set(g.focal.fy - k * (g.focal.fy - g.originY) + (mid.y - g.mid.y))
      return
    }

    const dx = e.clientX - g.startX
    const dy = e.clientY - g.startY
    if (!g.moved) {
      if (Math.hypot(dx, dy) < 6) return
      g.moved = true
      g.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
    }

    if (g.mode === 'pan') {
      x.set(g.originX + dx)
      y.set(g.originY + dy)
    } else if (g.axis === 'y') {
      swipeY.set(dy)
    } else {
      swipeX.set(many ? dx : dx * 0.2)
    }
  }

  const onTap = (e, g) => {
    const now = performance.now()
    const last = lastTap.current
    const isDoubleTap = now - last.time < 300 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 30
    lastTap.current = { time: isDoubleTap ? 0 : now, x: e.clientX, y: e.clientY }

    if (!g.onImage) {
      if (zoomed) setZoom(1, 0, 0)
      else onClose()
      return
    }
    // Mouse: single click toggles zoom. Touch: double-tap toggles zoom.
    if (e.pointerType === 'mouse' || isDoubleTap) {
      if (scale.get() > 1.01) setZoom(1, 0, 0)
      else zoomAround(TAP_ZOOM, e.clientX, e.clientY)
    }
  }

  const onPointerUp = (e) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.delete(e.pointerId)
    const g = gesture.current
    if (!g) return
    const remaining = [...pointers.current.values()]

    if (g.mode === 'pinch') {
      if (remaining.length === 1) {
        // Lifted one finger: keep panning with the other.
        const [p] = remaining
        gesture.current = { mode: 'pan', startX: p.x, startY: p.y, originX: x.get(), originY: y.get(), moved: true }
      } else if (!remaining.length) {
        gesture.current = null
        settle()
      }
      return
    }
    if (remaining.length) return
    gesture.current = null

    if (e.type === 'pointercancel') {
      animate(swipeX, 0, SPRING)
      animate(swipeY, 0, SPRING)
      return settle()
    }
    if (!g.moved) return onTap(e, g)
    if (g.mode === 'pan') return settle()

    const elapsed = Math.max(1, performance.now() - g.time)
    if (g.axis === 'y') {
      const dy = e.clientY - g.startY
      if (Math.abs(dy) > 110 || Math.abs(dy / elapsed) > 0.6) return dismiss(Math.sign(dy) || 1)
      animate(swipeY, 0, SPRING)
    } else {
      const dx = e.clientX - g.startX
      if (many && (Math.abs(dx) > 80 || Math.abs(dx / elapsed) > 0.5)) return go(dx < 0 ? 1 : -1)
      animate(swipeX, 0, SPRING)
    }
  }

  const hint = touchUI
    ? 'Pinch or double-tap to zoom · Swipe down to close'
    : 'Click or scroll to zoom · Esc to close'

  const navButton =
    'pointer-events-auto flex size-12 items-center justify-center rounded-full bg-white/8 text-paper backdrop-blur transition-colors hover:bg-white/16'

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[60] select-none text-paper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <motion.div aria-hidden="true" className="absolute inset-0 bg-[#0b0b0b]/96" style={{ opacity: backdropOpacity }} />

      {/* Stage: receives every gesture */}
      <div
        ref={stageRef}
        className={`absolute inset-0 flex items-center justify-center overflow-hidden px-3 pb-28 pt-16 md:px-24 md:pb-24 md:pt-20 ${
          zoomed ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-out'
        }`}
        style={{ touchAction: 'none' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <motion.div className="flex h-full w-full items-center justify-center" style={{ x: swipeX, y: swipeY }}>
          <motion.div
            key={item.src}
            className="flex h-full w-full items-center justify-center"
            initial={{ opacity: 0, x: direction * 60, scale: direction ? 1 : 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <motion.img
              ref={imgRef}
              src={item.full ?? item.src}
              alt={item.alt}
              draggable={false}
              className={`max-h-full max-w-full object-contain will-change-transform ${zoomed ? '' : 'cursor-zoom-in'}`}
              style={{ x, y, scale }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Chrome */}
      <motion.div className="pointer-events-none absolute inset-0" style={{ opacity: chromeOpacity }}>
        <div className="flex items-center justify-between p-3 md:p-5">
          <span className="eyebrow pl-2 text-ash" aria-live="polite">
            {pad(index + 1)} / {pad(items.length)}
          </span>
          <button
            type="button"
            data-autofocus
            onClick={onClose}
            className={navButton}
            aria-label="Close image viewer"
          >
            <Close size={20} />
          </button>
        </div>

        {many && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className={`${navButton} absolute left-5 top-1/2 hidden -translate-y-1/2 md:flex`}
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className={`${navButton} absolute right-5 top-1/2 hidden -translate-y-1/2 md:flex`}
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:p-6">
          <div className="min-w-0">
            {item.caption && <p className="text-sm text-paper md:text-base">{item.caption}</p>}
            <p className="eyebrow mt-1.5 text-ash">{hint}</p>
          </div>
          {many && (
            <div className="flex shrink-0 gap-2 md:hidden">
              <button type="button" onClick={() => go(-1)} className={navButton} aria-label="Previous image">
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={() => go(1)} className={navButton} aria-label="Next image">
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
