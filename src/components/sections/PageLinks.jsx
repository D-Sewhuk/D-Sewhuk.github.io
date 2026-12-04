import { Link } from 'react-router'
import { ArrowLeft, ArrowRight } from '../ui/Icons'

/** Small "← Back" link at the top of detail pages. */
export function BackLink({ to, children }) {
  return (
    <Link to={to} className="eyebrow group inline-flex min-h-11 items-center gap-2 text-graphite hover:text-ink">
      <ArrowLeft size={14} className="transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" />
      {children}
    </Link>
  )
}

/** Large full-width link that closes a detail page ("Next project", "Back to About"). */
export function NextLink({ to, eyebrow, title, description }) {
  return (
    <section className="mt-32 border-t border-line md:mt-48">
      <Link to={to} className="shell group block py-16 md:py-24">
        <p className="eyebrow text-graphite">{eyebrow}</p>
        <div className="mt-5 flex items-end justify-between gap-6">
          <h2 className="title text-title font-semibold transition-transform duration-700 ease-out-expo group-hover:translate-x-2">
            {title}
          </h2>
          <span
            aria-hidden="true"
            className="flex size-14 shrink-0 items-center justify-center rounded-full border border-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-paper md:size-20"
          >
            <ArrowRight size={22} />
          </span>
        </div>
        {description && <p className="mt-5 max-w-[52ch] text-graphite">{description}</p>}
      </Link>
    </section>
  )
}
