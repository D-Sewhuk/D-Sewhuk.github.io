import { projects } from '../data/projects'

export const SECTIONS = [
  { key: 'challenge', title: 'The Challenge' },
  { key: 'process', title: 'Process' },
  { key: 'solution', title: 'Final Solution' },
]

export const completedProjects = projects.filter((p) => p.status === 'complete')
export const inProgressProjects = projects.filter((p) => p.status === 'in-progress')

export const getProject = (slug) => projects.find((p) => p.slug === slug)

export function getNextProject(slug) {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}

export const isPortrait = (image) => image.height > image.width

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** A standard section's heading — a project can rename it with `sectionTitles`. */
export const sectionTitle = (project, key) =>
  project.sectionTitles?.[key] ?? SECTIONS.find((s) => s.key === key).title

/**
 * A project's sections in page order: The Challenge, Process,
 * any extra `stages` (each with its own title), then Final Solution.
 * Missing sections are skipped.
 */
export function getSections(project) {
  const { stages = [], ...fixed } = project.sections
  const pick = (key) => (fixed[key] ? [{ id: key, title: sectionTitle(project, key), section: fixed[key] }] : [])
  return [
    ...pick('challenge'),
    ...pick('process'),
    ...stages.map((stage) => ({ id: slugify(stage.title), title: stage.title, section: stage })),
    ...pick('solution'),
  ]
}

/**
 * The individual images inside a media list — sliders and sketch grids opened
 * up, tables skipped. Documents are skipped too: their pages page through on
 * their own rather than mixing into the project's photos.
 */
export function flattenMedia(media = []) {
  return media.flatMap((item) => {
    if (item.type === 'table' || item.type === 'document') return []
    if (item.type === 'compare') return [item.before, item.after]
    if (['grid', 'slideshow', 'row', 'sequence'].includes(item.type)) return item.items ?? []
    return [item]
  })
}

/** A section's images, its subsections' included, in page order. */
export const sectionImages = (section) => [
  ...flattenMedia(section.media),
  ...(section.subsections ?? []).flatMap((subsection) => flattenMedia(subsection.media)),
]

/** Every image on a project page, in page order — the lightbox gallery. */
export function getProjectImages(project) {
  const hero = project.hero ?? project.cover
  const images = hero ? [hero] : []
  for (const { section } of getSections(project)) images.push(...sectionImages(section))
  return images
}

/** Groups media into rows: portraits/halves pair up, everything else runs full width. */
export function groupMedia(media = []) {
  const rows = []
  let pending = null
  for (const item of media) {
    const half = !item.type && (item.span === 'half' || (!item.span && isPortrait(item)))
    if (half) {
      if (pending) {
        rows.push({ kind: 'pair', items: [pending, item] })
        pending = null
      } else {
        pending = item
      }
      continue
    }
    if (pending) {
      rows.push({ kind: 'single-half', items: [pending] })
      pending = null
    }
    rows.push({ kind: 'full', items: [item] })
  }
  if (pending) rows.push({ kind: 'single-half', items: [pending] })
  return rows
}

export const pad = (n) => String(n).padStart(2, '0')
