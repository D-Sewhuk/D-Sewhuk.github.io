import { motion } from 'framer-motion'
import { EASE } from '../../lib/motion'

const SEGMENTS = 10

/** Segmented gauge for in-progress projects. `tone` is the surface it sits on. */
export default function ProgressMeter({ progress, tone = 'dark', className = '' }) {
  if (!progress) return null
  const { phase, percent, next, updated } = progress
  const filled = Math.round((percent / 100) * SEGMENTS)
  const muted = tone === 'dark' ? 'text-ash' : 'text-graphite'
  const strong = tone === 'dark' ? 'text-paper' : 'text-ink'
  const on = tone === 'dark' ? 'bg-paper' : 'bg-ink'
  const off = tone === 'dark' ? 'bg-white/12' : 'bg-ink/10'

  return (
    <div className={className}>
      <div className={`eyebrow flex items-center justify-between ${muted}`}>
        <span>
          Phase — <span className={strong}>{phase}</span>
        </span>
        <span>{percent}%</span>
      </div>
      <div
        className="mt-2.5 grid gap-1"
        style={{ gridTemplateColumns: `repeat(${SEGMENTS}, minmax(0, 1fr))` }}
        role="progressbar"
        aria-label={`${phase}: ${percent}% complete`}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {Array.from({ length: SEGMENTS }, (_, i) => (
          <motion.span
            key={i}
            className={`h-1 origin-left ${i < filled ? on : off}`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.15 + i * 0.05 }}
          />
        ))}
      </div>
      {(next || updated) && (
        <p className={`mt-3 text-sm ${muted}`}>
          {next && (
            <>
              Next: <span className={strong}>{next}</span>
            </>
          )}
          {next && updated && ' · '}
          {updated && `Updated ${updated}`}
        </p>
      )}
    </div>
  )
}
