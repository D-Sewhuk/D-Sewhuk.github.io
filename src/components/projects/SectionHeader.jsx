import { pad } from '../../lib/projects'

/** Rule + title, with an optional description and (count). */
export default function SectionHeader({ id, title, count, children, tone = 'light' }) {
  const rule = tone === 'light' ? 'border-line' : 'border-white/10'
  const muted = tone === 'light' ? 'text-graphite' : 'text-ash'
  const hasCount = count !== undefined

  return (
    <div className={`mb-10 grid gap-4 border-t pt-5 md:mb-16 md:grid-cols-12 md:gap-8 ${rule}`}>
      <div className="flex items-baseline justify-between md:col-span-5 md:block">
        <h2 id={id} className="title text-heading font-semibold">
          {title}
        </h2>
        {hasCount && <span className={`eyebrow md:hidden ${muted}`}>({pad(count)})</span>}
      </div>
      {children && <div className={`max-w-[46ch] md:col-span-5 md:col-start-7 ${muted}`}>{children}</div>}
      {hasCount && (
        <span className={`eyebrow hidden text-right md:col-span-1 md:col-start-12 md:block ${muted}`}>({pad(count)})</span>
      )}
    </div>
  )
}
