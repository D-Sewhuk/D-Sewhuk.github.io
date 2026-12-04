import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { useParams } from 'react-router'
import Page from '../components/layout/Page'
import Figure from '../components/media/Figure'
import { useLightbox } from '../components/media/LightboxProvider'
import CaseSection, { SectionIntro } from '../components/sections/CaseSection'
import { BackLink, NextLink } from '../components/sections/PageLinks'
import ProgressMeter from '../components/ui/ProgressMeter'
import StatusBadge from '../components/ui/StatusBadge'
import { getNextProject, getProject, getProjectImages, getSections, pad, sectionTitle } from '../lib/projects'
import { EASE } from '../lib/motion'
import NotFound from './NotFound'

function SolutionPending({ number, title, progress }) {
  return (
    <section aria-labelledby="solution-heading" className="shell mt-24 md:mt-40">
      <SectionIntro number={number} title={title} id="solution-heading">
        <div className="border border-dashed border-ink/25 bg-paper-2/60 p-6 md:p-10">
          <StatusBadge tone="light" />
          <p className="text-lead mt-5 font-medium">The {title.toLowerCase()} is still in development.</p>
          {progress?.next && (
            <p className="mt-3 text-steel">
              Next up: {progress.next.toLowerCase()}. Last updated {progress.updated}.
            </p>
          )}
        </div>
      </SectionIntro>
    </section>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)
  const { open } = useLightbox()
  const images = useMemo(() => (project ? getProjectImages(project) : []), [project])

  if (!project) return <NotFound />

  const { title, tagline, year, discipline, tools, progress } = project
  const wip = project.status === 'in-progress'
  const hero = project.hero ?? project.cover
  const next = getNextProject(slug)
  const sections = getSections(project)
  const openImage = (image) => open(images, Math.max(0, images.findIndex((i) => i.src === image.src)))

  // A project without `tools` skips that row.
  const meta = [tools?.length ? ['Tools', tools.join(', ')] : null, ['Year', year]].filter(Boolean)

  return (
    <Page>
      <article>
        <header className="shell pt-28 md:pt-40">
          <BackLink to={wip ? '/#in-progress' : '/#work'}>All work</BackLink>

          <div className="eyebrow mt-8 flex flex-wrap items-center gap-3 text-graphite md:mt-12">
            <span>{discipline}</span>
            <span aria-hidden="true">/</span>
            <span>{year}</span>
            {wip && <StatusBadge tone="light" className="ml-1" />}
          </div>

          <h1 className="title text-title mt-5 max-w-[22ch] font-semibold">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            >
              {title}
            </motion.span>
          </h1>
          {tagline && <p className="text-lead mt-6 max-w-[40ch] text-steel md:mt-8">{tagline}</p>}

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 md:mt-16 md:grid-cols-4">
            {meta.map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="eyebrow text-graphite">{label}</dt>
                <dd className="mt-1.5 text-sm leading-snug md:text-base">{value}</dd>
              </div>
            ))}
          </dl>

          {wip && (
            <div className="mt-10 max-w-xl">
              <ProgressMeter progress={progress} tone="light" />
              <p className="mt-2 text-sm text-graphite">
                {progress?.note ?? 'On the bench right now and documented as it develops. Expect rough edges.'}
              </p>
            </div>
          )}
        </header>

        {hero && (
          <div className="shell mt-12 md:mt-20">
            <Figure image={hero} priority sizes="100vw" onOpen={() => openImage(hero)} />
          </div>
        )}

        {sections.map(({ id, title: sectionTitle, section }, i) => (
          <CaseSection
            key={id}
            id={id}
            number={pad(i + 1)}
            title={sectionTitle}
            section={section}
            onOpen={openImage}
          />
        ))}

        {wip && !project.sections.solution && (
          <SolutionPending
            number={pad(sections.length + 1)}
            title={sectionTitle(project, 'solution')}
            progress={progress}
          />
        )}

        {next.slug !== slug && (
          <NextLink to={`/work/${next.slug}`} eyebrow="Next project" title={next.title} description={next.tagline} />
        )}
      </article>
    </Page>
  )
}
