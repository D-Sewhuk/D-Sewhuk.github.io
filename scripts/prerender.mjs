// Runs after `vite build` (see "build" in package.json).
//
// The site is one page that draws every route in the browser, so without this
// a shared link to /work/vela would answer "404 not found" and show no preview.
// For every page in src/lib/meta.js this writes its own copy of index.html, with
// that page's title, description and a 1200 × 630 share picture made from its
// cover, so LinkedIn, texts and Google show a proper preview.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import sharp from 'sharp'
import { runnerImport } from 'vite'

const DIST = 'dist'
const SHARE = { width: 1200, height: 630 }

const { module: meta } = await runnerImport('/src/lib/meta.js', { configFile: false, logLevel: 'error' })
const { module: siteData } = await runnerImport('/src/data/site.js', { configFile: false, logLevel: 'error' })
const { site } = siteData

const escape = (text) =>
  String(text).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

const template = await readFile(join(DIST, 'index.html'), 'utf8')

async function write(file, contents) {
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, contents)
}

/** The average colour of an image's outer edge, and whether that edge is one plain colour. */
async function edge(file) {
  const size = 48
  const { data } = await sharp(file).rotate().flatten({ background: '#ffffff' }).resize(size, size, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true })
  const sides = { top: [], bottom: [], left: [], right: [] }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 3
      const pixel = [data[i], data[i + 1], data[i + 2]]
      if (y < 2) sides.top.push(pixel)
      if (y >= size - 2) sides.bottom.push(pixel)
      if (x < 2) sides.left.push(pixel)
      if (x >= size - 2) sides.right.push(pixel)
    }
  }
  const average = (pixels) => [0, 1, 2].map((c) => pixels.reduce((sum, p) => sum + p[c], 0) / pixels.length)
  // How much the colour varies along one side; a soft gradient (Morph's grey) is not plain.
  const spread = (pixels) => {
    const mean = average(pixels)
    return Math.max(...[0, 1, 2].map((c) => Math.sqrt(pixels.reduce((sum, p) => sum + (p[c] - mean[c]) ** 2, 0) / pixels.length)))
  }
  const [r, g, b] = average(Object.values(sides).flat()).map(Math.round)
  return { colour: { r, g, b }, plain: Object.values(sides).every((pixels) => spread(pixels) < 3) }
}

/**
 * One picture cut to `width` × `height`. A product on a plain background is
 * trimmed to the product and centred with a margin of that background; a
 * photo is cropped to fill the frame, around `image.sharePosition` ("50% 20%",
 * like CSS object-position) or else around its most eye-catching part.
 */
async function frame(image, width, height) {
  const file = join('public', image.src)
  const { colour, plain } = await edge(file)
  if (plain) {
    const margin = Math.round(Math.min(width, height) * 0.08)
    const product = await sharp(file).rotate().flatten({ background: colour }).trim({ background: colour, threshold: 12 }).toBuffer()
    return sharp(product)
      .resize({ width: width - margin * 2, height: height - margin * 2, fit: 'contain', background: colour })
      .extend({ top: margin, bottom: margin, left: margin, right: margin, background: colour })
      .toBuffer()
  }
  if (!image.sharePosition) {
    return sharp(file).rotate().flatten({ background: '#ffffff' }).resize({ width, height, fit: 'cover', position: sharp.strategy.attention }).toBuffer()
  }
  const { width: w, height: h } = await sharp(file).rotate().metadata()
  const scale = Math.max(width / w, height / h)
  const [x, y] = image.sharePosition.split(/\s+/).map((v) => parseFloat(v) / 100)
  const scaledW = Math.round(w * scale)
  const scaledH = Math.round(h * scale)
  return sharp(file)
    .rotate()
    .flatten({ background: '#ffffff' })
    .resize(scaledW, scaledH)
    .extract({ left: Math.round((scaledW - width) * x), top: Math.round((scaledH - height) * y), width, height })
    .toBuffer()
}

/** The share picture: one image, or several side by side in equal panels. */
async function sharePicture(image, file) {
  const images = Array.isArray(image) ? image : [image]
  const panel = Math.floor(SHARE.width / images.length)
  const panels = await Promise.all(
    images.map(async (img, i) => ({ input: await frame(img, i === images.length - 1 ? SHARE.width - panel * i : panel, SHARE.height), left: panel * i, top: 0 })),
  )
  await sharp({ create: { ...SHARE, channels: 3, background: '#ffffff' } })
    .composite(panels)
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(file)
}

await mkdir(join(DIST, 'share'), { recursive: true })

for (const page of meta.sharedPages()) {
  // "/" → home, "/work/vela" → work-vela
  const name = page.path === '/' ? 'home' : page.path.slice(1).replaceAll('/', '-')
  const imagePath = `share/${name}.jpg`
  await sharePicture(page.image, join(DIST, imagePath))
  const alt = [page.image].flat().map((img) => img.alt).join(' · ')

  const tags = [
    ['property', 'og:type', 'website'],
    ['property', 'og:site_name', site.name],
    ['property', 'og:title', page.title],
    ['property', 'og:description', page.description],
    ['property', 'og:image', `${site.url}/${imagePath}`],
    ['property', 'og:image:width', SHARE.width],
    ['property', 'og:image:height', SHARE.height],
    ['property', 'og:image:alt', alt],
    ['name', 'twitter:card', 'summary_large_image'],
  ]
    .map(([attr, key, value]) => `    <meta ${attr}="${key}" content="${escape(value)}" />`)
    .join('\n')

  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(page.description)}$2`)
    .replace('</head>', `${tags}\n  </head>`)

  if (page.path === '/') {
    await write(join(DIST, 'index.html'), html)
  } else {
    // GitHub Pages answers /work/vela with work/vela.html, or redirects to
    // /work/vela/ and answers with work/vela/index.html when a folder of that
    // name exists (as about/ does). Writing both covers either case.
    await write(join(DIST, `${page.path.slice(1)}.html`), html)
    await write(join(DIST, page.path.slice(1), 'index.html'), html)
  }
  console.log(`${page.path.padEnd(26)} ${page.title}`)
}
