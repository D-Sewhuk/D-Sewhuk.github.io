import { site } from '../../data/site'
import { ArrowUp, ArrowUpRight } from '../ui/Icons'
import Magnetic from '../ui/Magnetic'

export default function Footer() {
  const socials = site.socials.filter((s) => s.href)
  const toTop = () => {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })
  }

  return (
    <footer className="border-t border-white/10 bg-ink text-paper">
      <div className="shell pb-8 pt-20 md:pb-10 md:pt-32">
        <p className="eyebrow text-ash">Contact</p>
        <div className="mt-6 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          {/* Sentence case in the body font — an invitation rather than a headline. */}
          <h2 className="text-heading max-w-[20ch] font-light tracking-tight">{site.contactHeading}</h2>
          <Magnetic strength={0.25}>
            <a href={`mailto:${site.email}`} className="btn btn-light h-14 px-6 text-base">
              {site.email}
              <ArrowUpRight size={18} />
            </a>
          </Magnetic>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-white/10 pt-6 md:mt-32 md:flex-row md:items-center md:justify-between">
          <p className="eyebrow text-ash">
            © {new Date().getFullYear()} {site.name} · {site.location}
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="eyebrow inline-flex min-h-11 items-center text-ash transition-colors hover:text-paper"
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={toTop}
                className="eyebrow inline-flex min-h-11 items-center gap-2 text-ash transition-colors hover:text-paper"
              >
                Back to top <ArrowUp size={14} />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
