import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Page from '../components/layout/Page'
import ProjectCard from '../components/projects/ProjectCard'
import SectionHeader from '../components/projects/SectionHeader'
import WipCard from '../components/projects/WipCard'
import { ArrowDown } from '../components/ui/Icons'
import { site } from '../data/site'
import { useHashScroll } from '../hooks/useHashScroll'
import { completedProjects, inProgressProjects, pad } from '../lib/projects'
import { EASE } from '../lib/motion'

// How long each headline shows before rolling to the next.
const HEADLINE_INTERVAL = 2600
// Remembers (for this browser tab) that the sequence has played, so coming
// back to the homepage shows the final headline straight away.
const PLAYED_KEY = 'hero-headline-played'

function hasPlayed() {
  try {
    return sessionStorage.getItem(PLAYED_KEY) === '1'
  } catch {
    return false
  }
}

function markPlayed() {
  try {
    sessionStorage.setItem(PLAYED_KEY, '1')
  } catch {
    // Storage blocked — the sequence simply plays again next time.
  }
}

// Each line rises into view from behind its own mask, then rises out of it.
const lineMotion = {
  hidden: { y: '105%' },
  shown: (i) => ({ y: 0, transition: { duration: 1, ease: EASE, delay: 0.15 + i * 0.09 } }),
  gone: (i) => ({ y: '-105%', transition: { duration: 0.8, ease: EASE, delay: i * 0.06 } }),
}

const HeadlineLines = ({ lines, animated }) =>
  lines.map((line, i) => (
    <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
      {animated ? (
        <motion.span className="block" custom={i} variants={lineMotion}>
          {line}
        </motion.span>
      ) : (
        <span className="block">{line}</span>
      )}
    </span>
  ))

/**
 * The hero headline. Given several, it rolls through them once and stays on
 * the last. Return visits in the same tab, and visitors who prefer reduced
 * motion, see the last headline straight away.
 */
function Headline({ headlines }) {
  const count = headlines.length
  const last = count - 1
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(() => (reduceMotion || hasPlayed() ? last : 0))

  useEffect(() => {
    if (index >= last) {
      markPlayed()
      return
    }
    const id = setTimeout(() => setIndex((i) => i + 1), HEADLINE_INTERVAL)
    return () => clearTimeout(id)
  }, [index, last])

  return (
    <h1 className="title text-display mt-6 grid font-semibold">
      {/* Invisible copies of every headline hold the height of the tallest, so nothing below jumps. */}
      {count > 1 &&
        headlines.map((lines) => (
          <span key={lines.join(' ')} aria-hidden="true" className="invisible col-start-1 row-start-1">
            <HeadlineLines lines={lines} />
          </span>
        ))}
      <AnimatePresence>
        <motion.span
          key={index}
          className="col-start-1 row-start-1"
          initial="hidden"
          animate="shown"
          exit="gone"
        >
          <HeadlineLines lines={headlines[index]} animated />
        </motion.span>
      </AnimatePresence>
    </h1>
  )
}

function Hero() {
  return (
    <section className="shell flex min-h-[88svh] flex-col justify-end pb-16 pt-32 md:min-h-[92svh] md:pb-24">
      <motion.p
        className="eyebrow-mono flex flex-wrap gap-x-5 gap-y-1 text-graphite"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <span>{site.role}</span>
        <span aria-hidden="true">/</span>
        <span>{site.location}</span>
      </motion.p>

      <Headline headlines={site.headlines} />

      <motion.div
        className="mt-10 grid items-end gap-8 md:mt-16 md:grid-cols-12"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
      >
        <p className="text-lead max-w-[34ch] text-balance text-steel md:col-span-7 lg:col-span-5">{site.intro}</p>
        <div className="md:col-span-5 md:flex md:justify-end lg:col-span-7">
          <Link to="/#work" className="eyebrow group inline-flex min-h-11 items-center gap-3 text-graphite hover:text-ink">
            <span className="flex size-9 items-center justify-center rounded-full border border-current">
              <ArrowDown size={14} className="transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5" />
            </span>
            Selected work ({pad(completedProjects.length)})
          </Link>
        </div>
      </motion.div>
    </section>
  )
}

export default function Home() {
  useHashScroll()

  return (
    <Page>
      <Hero />

      <section id="work" aria-labelledby="work-heading" className="shell scroll-mt-16 pb-24 md:scroll-mt-20 md:pb-40">
        {/* Pictures only — each project's words live on its own page. */}
        <SectionHeader id="work-heading" title="Selected Work" />
        <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2 md:gap-y-24 lg:gap-x-12">
          {completedProjects.map((project, i) => (
            <li key={project.slug} className={i % 2 === 1 ? 'md:mt-32' : ''}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      {inProgressProjects.length > 0 && (
        <section id="in-progress" aria-labelledby="wip-heading" className="scroll-mt-16 bg-ink-2 text-paper md:scroll-mt-20">
          <div className="shell py-20 md:py-32">
            <SectionHeader id="wip-heading" title="In Progress" tone="dark" />
            <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2 md:gap-y-12 lg:gap-x-12">
              {inProgressProjects.map((project, i) => (
                <li key={project.slug}>
                  <WipCard project={project} index={i} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </Page>
  )
}
