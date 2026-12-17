import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { useParams } from 'react-router'
import Page from '../components/layout/Page'
import Figure from '../components/media/Figure'
import { useLightbox } from '../components/media/LightboxProvider'
import CaseSection from '../components/sections/CaseSection'
import { BackLink, NextLink } from '../components/sections/PageLinks'
import { beyond } from '../data/beyond'
import { getStory, getStoryImages } from '../lib/beyond'
import { pad } from '../lib/projects'
import { EASE } from '../lib/motion'
import NotFound from './NotFound'

/** The featured Beyond Design story (the coast-to-coast ride). */
export default function StoryPage() {
  const { slug } = useParams()
  const story = getStory(slug)
  const { open } = useLightbox()
  const images = useMemo(() => (story ? getStoryImages(story) : []), [story])

  if (!story) return <NotFound />

  const { when, headline, summary, stats, map, sections, gallery } = story
  const hero = story.hero ?? story.cover
  const openImage = (image) => open(images, Math.max(0, images.findIndex((i) => i.src === image.src)))

  const facts = [
    ['Miles', stats.miles],
    ['Days', stats.days],
    ['Start', stats.from],
    ['Finish', stats.to],
  ]

  // Route map first, then the story, then the photo gallery — numbered in order.
  const blocks = [
    { id: 'route', title: 'The Route', section: { media: [map] } },
    ...sections.map((section, i) => ({ id: `story-${i}`, title: section.title, section })),
    { id: 'gallery', title: 'From the Road', section: { media: gallery } },
  ]

  return (
    <Page title={headline}>
      <article>
        <header className="shell pt-28 md:pt-40">
          <BackLink to="/about#beyond">{beyond.title}</BackLink>

          <p className="eyebrow mt-8 text-graphite md:mt-12">{when}</p>
          <h1 className="title text-title mt-5 max-w-[22ch] font-semibold">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            >
              {headline}
            </motion.span>
          </h1>
          <p className="text-lead mt-6 max-w-[40ch] text-steel md:mt-8">{summary}</p>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-6 md:mt-16 md:grid-cols-4">
            {facts.map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="eyebrow text-graphite">{label}</dt>
                <dd className="text-heading mt-2 font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="shell mt-12 md:mt-20">
          <Figure image={hero} priority sizes="100vw" onOpen={() => openImage(hero)} />
        </div>

        {blocks.map((block, i) => (
          <CaseSection
            key={block.id}
            id={block.id}
            number={pad(i + 1)}
            title={block.title}
            section={block.section}
            onOpen={openImage}
          />
        ))}

        <NextLink to="/about#beyond" eyebrow={beyond.title} title="Back to About" />
      </article>
    </Page>
  )
}
