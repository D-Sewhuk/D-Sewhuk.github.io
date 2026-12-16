import { motion } from 'framer-motion'
import { reveal } from '../../lib/motion'
import MediaGrid from '../media/MediaGrid'
import StatusBadge from '../ui/StatusBadge'

/** Dashed "still in development" note for a section with nothing in it yet. */
export function PendingNote({ title, children }) {
  return (
    <div className="border border-dashed border-ink/25 bg-paper-2/60 p-6 md:p-10">
      <StatusBadge tone="light" />
      <p className="text-lead mt-5 font-medium">The {title.toLowerCase()} is still in development.</p>
      {children}
    </div>
  )
}

/** Numbered label on the left, content on the right — the case-study rhythm. */
export function SectionIntro({ number, title, id, children }) {
  return (
    <div className="grid gap-6 border-t border-line pt-6 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-4 lg:col-span-3">
        <p className="eyebrow text-graphite">{number}</p>
        <h2 id={id} className="title mt-2 text-xl font-semibold md:text-2xl">
          {title}
        </h2>
      </div>
      <div className="md:col-span-8 lg:col-span-7 lg:col-start-5">{children}</div>
    </div>
  )
}

/** A section's lead line and paragraphs. */
function Text({ lead, body = [] }) {
  return (
    <>
      {lead && <p className="text-lead font-medium">{lead}</p>}
      {body.map((paragraph, i) => (
        <p
          key={paragraph.slice(0, 32)}
          className={`max-w-[62ch] leading-relaxed text-steel md:text-lg ${lead || i > 0 ? 'mt-6' : ''}`}
        >
          {paragraph}
        </p>
      ))}
    </>
  )
}

/**
 * A titled part inside a section (one of several concepts, say): a smaller
 * numbered heading in the text column, its text, then its media full width.
 * One with nothing in it yet shows a small "work in progress" note.
 */
function Subsection({ id, number, subsection, onOpen, first = false }) {
  const { title, lead, body = [], media = [] } = subsection
  const empty = !lead && !body.length && !media.length

  return (
    <section aria-labelledby={id} className={first ? 'mt-8 md:mt-10' : 'mt-16 md:mt-24'}>
      <motion.div {...reveal()} className="grid md:grid-cols-12 md:gap-8">
        <div className="border-t border-line pt-5 md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-5">
          <p className="eyebrow text-graphite">{number}</p>
          <h3 id={id} className="title mt-2 text-lg font-semibold md:text-xl">
            {title}
          </h3>
          {empty ? (
            <div className="mt-6 border border-dashed border-ink/25 bg-paper-2/60 p-5 md:p-6">
              <StatusBadge tone="light" />
              <p className="mt-3 text-steel">Details to come as the work develops.</p>
            </div>
          ) : (
            (lead || body.length > 0) && (
              <div className="mt-6">
                <Text lead={lead} body={body} />
              </div>
            )
          )}
        </div>
      </motion.div>
      <MediaGrid media={media} onOpen={onOpen} className="mt-10 md:mt-14" />
    </section>
  )
}

/**
 * One story section: optional lead, paragraphs, stats or specs, then media,
 * then any `subsections`. A section with none of those yet shows a "still in
 * development" note. Used by project pages and the Beyond Design trip page.
 */
export default function CaseSection({ id, number, title, section, onOpen }) {
  const { lead, body = [], stats, specs, media = [], subsections = [] } = section
  const headingId = `${id}-heading`
  const bare = !lead && !body.length && !stats && !specs && !media.length
  const empty = bare && !subsections.length

  return (
    <section aria-labelledby={headingId} className="shell mt-24 md:mt-40">
      <SectionIntro number={number} title={title} id={headingId}>
        {empty && (
          <motion.div {...reveal()}>
            <PendingNote title={title} />
          </motion.div>
        )}
        <motion.div {...reveal()}>
          <Text lead={lead} body={body} />
        </motion.div>

        {stats && (
          <dl className="mt-12 grid gap-8 border-t border-line pt-6 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-heading font-medium">{stat.value}</dd>
                <dd className="mt-2 max-w-[24ch] text-sm text-graphite">{stat.label}</dd>
              </div>
            ))}
          </dl>
        )}

        {specs && (
          <dl className="mt-12 divide-y divide-line border-y border-line">
            {specs.map((spec) => (
              <div key={spec.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-3.5">
                <dt className="eyebrow pt-0.5 text-graphite">{spec.label}</dt>
                <dd className="text-ink">{spec.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </SectionIntro>

      <MediaGrid media={media} onOpen={onOpen} className="mt-12 md:mt-20" />

      {subsections.map((subsection, i) => (
        <Subsection
          key={subsection.title}
          id={`${id}-${i + 1}-heading`}
          number={`${number}.${i + 1}`}
          subsection={subsection}
          onOpen={onOpen}
          // With nothing of the section's own above it, the first sits close under its title.
          first={bare && i === 0}
        />
      ))}
    </section>
  )
}
