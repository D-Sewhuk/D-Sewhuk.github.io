import { beyond } from '../data/beyond'
import { sectionImages } from './projects'

export const getStory = (slug) => (beyond.featured?.slug === slug ? beyond.featured : undefined)

/** "[miles] miles · [days] days · [from] to [to]" */
export const statsLine = ({ miles, days, from, to }) => `${miles} miles · ${days} days · ${from} to ${to}`

/** Every image on the trip page, in page order — the lightbox gallery. */
export function getStoryImages(story) {
  const images = [story.hero ?? story.cover, story.map]
  for (const section of story.sections) images.push(...sectionImages(section))
  return [...images, ...story.gallery].filter(Boolean)
}
