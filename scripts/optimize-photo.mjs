// Turns a camera/phone photo into a web-ready WebP: fixes rotation, shrinks it
// to fit within <maxEdge> pixels (never enlarges), compresses it, and drops
// hidden metadata such as GPS location. Prints the width/height to use in
// src/data/*.js.
//
//   npm run photo -- <input.jpg> <public/…/output.webp> [maxEdge=2000]

import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import sharp from 'sharp'

const [input, output, maxEdge = '2000'] = process.argv.slice(2)
if (!input || !output) {
  console.error('Usage: npm run photo -- <input> <output.webp> [maxEdge]')
  process.exit(1)
}

mkdirSync(dirname(output), { recursive: true })
const edge = Number(maxEdge)
const info = await sharp(input)
  .rotate()
  .resize({ width: edge, height: edge, fit: 'inside', withoutEnlargement: true })
  .webp({ quality: 80 })
  .toFile(output)

console.log(`${output}  ${info.width} × ${info.height}  ${Math.round(info.size / 1024)} KB`)
