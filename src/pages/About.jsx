import { motion } from 'framer-motion'
import BeyondSection from '../components/beyond/BeyondSection'
import Page from '../components/layout/Page'
import Figure from '../components/media/Figure'
import { useLightbox } from '../components/media/LightboxProvider'
import { ArrowUpRight, Download } from '../components/ui/Icons'
import Magnetic from '../components/ui/Magnetic'
import { site } from '../data/site'
import { useHashScroll } from '../hooks/useHashScroll'
import { EASE, reveal } from '../lib/motion'

function ListBlock({ title, children }) {
  return (
    <motion.div className="border-t border-line pt-5 md:col-span-6 lg:col-span-3" {...reveal()}>
      <h2 className="eyebrow text-graphite">{title}</h2>
      {children}
    </motion.div>
  )
}

function Timeline({ items }) {
  return (
    <ul className="mt-5 space-y-5">
      {items.map((item) => (
        <li key={`${item.role}-${item.org}`}>
          <p className="font-medium">{item.role}</p>
          <p className="mt-0.5 text-sm text-graphite">{[item.org, item.note, item.years].filter(Boolean).join(' · ')}</p>
        </li>
      ))}
    </ul>
  )
}

export default function About() {
  const { about, resume } = site
  const { open } = useLightbox()
  useHashScroll()
  const socials = site.socials.filter((s) => s.href)

  return (
    <Page title="About">
      <section className="shell pt-28 md:pt-40">
        <p className="eyebrow text-graphite">About</p>
        <motion.h1
          className="title text-title mt-5 max-w-[20ch] font-semibold"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        >
          {about.statement}
        </motion.h1>
      </section>

      <section className="shell mt-14 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5 lg:col-span-4">
          <Figure image={about.portrait} priority sizes="(min-width: 768px) 33vw, 100vw" onOpen={() => open([about.portrait])} />
        </div>

        <div className="md:col-span-7 lg:col-span-6 lg:col-start-6">
          <motion.div {...reveal()}>
            {about.bio.map((paragraph, i) => (
              <p
                key={paragraph.slice(0, 32)}
                className={i === 0 ? 'text-lead font-medium' : 'mt-6 max-w-[62ch] leading-relaxed text-steel md:text-lg'}
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Resume */}
          <motion.div
            className="mt-12 flex flex-col gap-5 border border-line bg-paper-2/60 p-5 sm:flex-row sm:items-center sm:justify-between md:mt-16 md:p-6"
            {...reveal(0.1)}
          >
            <div>
              <p className="font-medium">Resume</p>
              <p className="eyebrow mt-1 text-graphite">PDF · Updated {resume.updated}</p>
            </div>
            <Magnetic>
              <a href={resume.href} download={resume.fileName} className="btn btn-solid">
                Download <Download size={16} />
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </section>

      <section className="shell mt-24 grid gap-12 md:mt-36 md:grid-cols-12 md:gap-8">
        <ListBlock title="Capabilities">
          <ul className="mt-5 space-y-2">
            {about.capabilities.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </ListBlock>
        <ListBlock title="Tools">
          <ul className="mt-5 flex flex-wrap gap-2">
            {about.tools.map((t) => (
              <li key={t} className="rounded-full border border-line px-3 py-1 text-sm">
                {t}
              </li>
            ))}
          </ul>
        </ListBlock>
        <ListBlock title="Experience">
          <Timeline items={about.experience} />
        </ListBlock>
        <ListBlock title="Education">
          <Timeline items={about.education} />
          {socials.length > 0 && (
            <ul className="mt-8 space-y-1">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 hover:underline"
                  >
                    {s.label} <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </ListBlock>
      </section>

      {/* Sits last so visitors pass it on the way to the contact footer. */}
      <BeyondSection />
    </Page>
  )
}
