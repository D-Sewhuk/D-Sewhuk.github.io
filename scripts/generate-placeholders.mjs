// Generates neutral placeholder artwork (renders, sketches, CAD sheets, foam
// models) into public/ so every layout has something to show.
//
// Swap these for your own work: drop real files (.jpg / .webp / .png / .avif)
// into public/projects/<slug>/ and point src/data/projects.js at them.
//
//   npm run placeholders

import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const PUBLIC_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'

// Simple product silhouettes in a 200×200 design space.
// rect / circle / bar (thick segment) / poly — tone 0 (light) → 1 (dark).
const SHAPES = {
  lamp: {
    parts: [
      { t: 'rect', x: 55, y: 176, w: 90, h: 14, r: 5, tone: 0.82 },
      { t: 'bar', x1: 100, y1: 178, x2: 72, y2: 104, w: 8, tone: 0.5 },
      { t: 'bar', x1: 72, y1: 104, x2: 128, y2: 58, w: 7, tone: 0.5 },
      { t: 'poly', points: [[124, 48], [140, 44], [172, 86], [146, 98]], tone: 0.26 },
      { t: 'circle', cx: 72, cy: 104, r: 7.5, tone: 0.86 },
      { t: 'circle', cx: 128, cy: 58, r: 6.5, tone: 0.86 },
    ],
    notes: [
      [72, 104, 'friction pivot, tool-free'],
      [158, 80, 'diffuser Ø64'],
      [100, 183, 'cast base 1.1 kg'],
    ],
  },
  stool: {
    parts: [
      { t: 'bar', x1: 100, y1: 86, x2: 100, y2: 178, w: 8, tone: 0.78 },
      { t: 'bar', x1: 60, y1: 86, x2: 48, y2: 186, w: 8, tone: 0.55 },
      { t: 'bar', x1: 140, y1: 86, x2: 152, y2: 186, w: 8, tone: 0.55 },
      { t: 'bar', x1: 55, y1: 142, x2: 145, y2: 142, w: 4, tone: 0.68 },
      { t: 'rect', x: 40, y: 70, w: 120, h: 16, r: 8, tone: 0.32 },
    ],
    notes: [
      [100, 72, 'CNC seat, 18 mm birch ply'],
      [52, 160, 'kerf-bent leg'],
      [130, 142, 'stretcher / wedge key'],
    ],
  },
  bottle: {
    parts: [
      { t: 'rect', x: 72, y: 50, w: 56, h: 140, r: 22, tone: 0.3 },
      { t: 'rect', x: 72, y: 112, w: 56, h: 22, r: 2, tone: 0.55 },
      { t: 'rect', x: 80, y: 26, w: 40, h: 28, r: 8, tone: 0.8 },
      { t: 'circle', cx: 100, cy: 20, r: 9, tone: 0.8, ring: 3 },
    ],
    notes: [
      [100, 14, 'carry loop'],
      [126, 122, 'TPE grip band'],
      [100, 176, 'double-wall 304 SS'],
    ],
  },
  backpack: {
    parts: [
      { t: 'circle', cx: 100, cy: 30, r: 13, tone: 0.8, ring: 3 },
      { t: 'rect', x: 52, y: 36, w: 96, h: 152, r: 30, tone: 0.28 },
      { t: 'rect', x: 60, y: 72, w: 80, h: 4, r: 2, tone: 0.82 },
      { t: 'rect', x: 66, y: 118, w: 68, h: 58, r: 14, tone: 0.44 },
      { t: 'rect', x: 66, y: 130, w: 68, h: 3, r: 1.5, tone: 0.82 },
    ],
    notes: [
      [100, 20, 'grab handle'],
      [136, 74, 'laptop compartment, 18 in.'],
      [72, 150, 'front pocket'],
    ],
  },
  earpiece: {
    parts: [
      { t: 'bar', x1: 112, y1: 62, x2: 84, y2: 40, w: 8, tone: 0.5 },
      { t: 'bar', x1: 84, y1: 40, x2: 62, y2: 56, w: 8, tone: 0.5 },
      { t: 'bar', x1: 62, y1: 56, x2: 62, y2: 84, w: 7, tone: 0.5 },
      { t: 'poly', points: [[106, 58], [142, 70], [134, 172], [98, 160]], tone: 0.28 },
      { t: 'circle', cx: 120, cy: 108, r: 10, tone: 0.84 },
      { t: 'circle', cx: 117, cy: 146, r: 4, tone: 0.9 },
    ],
    notes: [
      [62, 80, 'ear hook'],
      [120, 108, 'sensor'],
      [117, 150, 'main housing'],
    ],
  },
  headphones: {
    parts: [
      { t: 'bar', x1: 50, y1: 118, x2: 54, y2: 70, w: 7, tone: 0.5 },
      { t: 'bar', x1: 54, y1: 70, x2: 78, y2: 40, w: 7, tone: 0.5 },
      { t: 'bar', x1: 78, y1: 40, x2: 122, y2: 40, w: 7, tone: 0.5 },
      { t: 'bar', x1: 122, y1: 40, x2: 146, y2: 70, w: 7, tone: 0.5 },
      { t: 'bar', x1: 146, y1: 70, x2: 150, y2: 118, w: 7, tone: 0.5 },
      { t: 'rect', x: 32, y: 110, w: 34, h: 62, r: 14, tone: 0.28 },
      { t: 'rect', x: 134, y: 110, w: 34, h: 62, r: 14, tone: 0.28 },
      { t: 'rect', x: 62, y: 118, w: 8, h: 46, r: 4, tone: 0.78 },
      { t: 'rect', x: 130, y: 118, w: 8, h: 46, r: 4, tone: 0.78 },
      { t: 'circle', cx: 50, cy: 112, r: 6, tone: 0.86 },
      { t: 'circle', cx: 150, cy: 112, r: 6, tone: 0.86 },
    ],
    notes: [
      [100, 40, 'headband'],
      [50, 112, 'modular joint'],
      [150, 150, 'replaceable ear cup'],
    ],
  },
  person: {
    parts: [
      { t: 'rect', x: 40, y: 118, w: 120, h: 110, r: 54, tone: 0.55 },
      { t: 'circle', cx: 100, cy: 78, r: 32, tone: 0.42 },
    ],
    notes: [],
    noShadow: true,
  },
}

const STYLES = {
  render: { dark: false },
  'render-dark': { dark: true },
  sketch: { dark: false },
  cad: { dark: true },
  proto: { dark: false },
}

const SIZE = {
  landscape: [2400, 1600],
  wide: [2400, 1350],
  fourThree: [2400, 1800],
  portrait: [1600, 2000],
  tall: [1500, 2250],
  cover: [2400, 1500],
}

// [output path, shape, style, size, label, options]
const JOBS = [


  ['projects/vela/cover.svg', 'backpack', 'cad', 'fourThree', 'Pattern layout'],
  ['projects/vela/sketch-01.svg', 'backpack', 'sketch', 'landscape', 'Concept sketch'],
  ['projects/vela/prototype-01.svg', 'backpack', 'proto', 'portrait', 'Muslin prototype'],


  // Beyond Design — photo stand-ins (no product shape)
  ['beyond/snowboarding.svg', null, 'photo', 'portrait', 'Snowboarding'],
  ['beyond/weightlifting.svg', null, 'photo', 'portrait', 'Weightlifting'],

  ['projects/posture-guard/hero.svg', 'earpiece', 'render-dark', 'wide', 'Studio render'],
]

const gray = (v) => {
  const c = Math.max(0, Math.min(255, Math.round(v)))
  return `rgb(${c},${c},${c})`
}

function toneColor(style, tone) {
  if (style === 'render') return gray(240 - tone * 212)
  if (style === 'render-dark') return gray(214 - tone * 170)
  if (style === 'proto') return gray(238 - tone * 34)
  return 'none'
}

function bounds(parts) {
  const xs = []
  const ys = []
  for (const p of parts) {
    if (p.t === 'rect') xs.push(p.x, p.x + p.w), ys.push(p.y, p.y + p.h)
    if (p.t === 'circle') xs.push(p.cx - p.r, p.cx + p.r), ys.push(p.cy - p.r, p.cy + p.r)
    if (p.t === 'bar') xs.push(p.x1 - p.w / 2, p.x2 + p.w / 2, p.x1 + p.w / 2, p.x2 - p.w / 2), ys.push(p.y1, p.y2)
    if (p.t === 'poly') p.points.forEach(([x, y]) => (xs.push(x), ys.push(y)))
  }
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) }
}

const f = (n) => Number(n.toFixed(1))

function svgFor(shapeKey, style, [W, H], label, index, opts = {}) {
  const shape = SHAPES[shapeKey]
  const { dark } = STYLES[style]
  const b = bounds(shape.parts)
  const cx = (b.minX + b.maxX) / 2
  const cy = (b.minY + b.maxY) / 2
  const extent = Math.max(b.maxX - b.minX, b.maxY - b.minY)
  const fill = shapeKey === 'person' ? 0.78 : 0.56
  const s = (Math.min(W, H) * fill) / extent
  const mx = opts.mirror ? -1 : 1
  const T = ([x, y]) => [f(W / 2 + (x - cx) * s * mx), f(H / 2 + (y - cy) * s + (shapeKey === 'person' ? H * 0.08 : 0))]
  const unit = Math.max(W, H) / 1000
  const out = []

  // Background
  const bg = {
    render: ['#f2f2f0', '#d6d6d2'],
    'render-dark': ['#2c2c2b', '#0d0d0d'],
    sketch: ['#f7f6f2', '#f1efe9'],
    cad: ['#1c1d1f', '#151618'],
    proto: ['#cfceca', '#a9a8a3'],
  }[style]
  out.push(
    `<defs>`,
    `<radialGradient id="bg" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient>`,
    `<linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${dark ? 0.22 : 0.4}"/><stop offset="0.55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${dark ? 0.35 : 0.14}"/></linearGradient>`,
    `<filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${f(unit * 9)}"/></filter>`,
    `<pattern id="hatch" width="${f(unit * 7)}" height="${f(unit * 7)}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${f(unit * 7)}" stroke="#262626" stroke-width="${f(unit * 0.9)}" stroke-opacity="0.45"/></pattern>`,
    `</defs>`,
    `<rect width="${W}" height="${H}" fill="url(#bg)"/>`,
  )

  // Paper grid / CAD grid
  if (style === 'sketch' || style === 'cad') {
    const step = style === 'cad' ? unit * 24 : unit * 40
    const color = style === 'cad' ? '#26282b' : '#e6e4dd'
    const lines = []
    for (let x = step; x < W; x += step) lines.push(`M${f(x)} 0V${H}`)
    for (let y = step; y < H; y += step) lines.push(`M0 ${f(y)}H${W}`)
    out.push(`<path d="${lines.join('')}" stroke="${color}" stroke-width="${f(unit)}" fill="none"/>`)
    if (style === 'cad') {
      const major = []
      for (let x = step * 5; x < W; x += step * 5) major.push(`M${f(x)} 0V${H}`)
      for (let y = step * 5; y < H; y += step * 5) major.push(`M0 ${f(y)}H${W}`)
      out.push(`<path d="${major.join('')}" stroke="#2e3034" stroke-width="${f(unit)}" fill="none"/>`)
    }
  }

  const [gx1, gy] = T([b.minX, b.maxY])
  const [gx2] = T([b.maxX, b.maxY])
  const [ccx, ccy] = T([cx, cy])
  const left = Math.min(gx1, gx2)
  const right = Math.max(gx1, gx2)
  const width = right - left

  // Floor shadow
  if ((style === 'render' || style === 'render-dark' || style === 'proto') && !shape.noShadow) {
    out.push(
      `<ellipse cx="${f((left + right) / 2)}" cy="${f(gy + unit * 4)}" rx="${f(width * 0.55)}" ry="${f(unit * 14)}" fill="#000" opacity="${dark ? 0.55 : 0.22}" filter="url(#blur)"/>`,
    )
  }

  // Construction lines (sketch) / centre lines (cad)
  if (style === 'sketch') {
    const r = (extent * s) / 1.65
    out.push(
      `<line x1="${f(left - width * 0.35)}" y1="${gy}" x2="${f(right + width * 0.35)}" y2="${gy}" stroke="#9a9893" stroke-width="${f(unit * 1.1)}"/>`,
      `<line x1="${ccx}" y1="${f(ccy - r * 1.1)}" x2="${ccx}" y2="${f(ccy + r * 1.1)}" stroke="#b5b2aa" stroke-width="${f(unit)}" stroke-dasharray="${f(unit * 14)} ${f(unit * 6)} ${f(unit * 2)} ${f(unit * 6)}"/>`,
      `<circle cx="${ccx}" cy="${ccy}" r="${f(r)}" fill="none" stroke="#c4c1b9" stroke-width="${f(unit)}" stroke-dasharray="${f(unit * 3)} ${f(unit * 5)}"/>`,
    )
  }
  if (style === 'cad') {
    const ext = (extent * s) / 1.5
    out.push(
      `<path d="M${f(ccx - ext)} ${ccy}H${f(ccx + ext)}M${ccx} ${f(ccy - ext)}V${f(ccy + ext)}" stroke="#4b4e53" stroke-width="${f(unit)}" stroke-dasharray="${f(unit * 18)} ${f(unit * 5)} ${f(unit * 3)} ${f(unit * 5)}"/>`,
    )
  }

  // Product geometry
  const strokeStyle = {
    sketch: `fill="none" stroke="#262626" stroke-width="${f(unit * 2)}" stroke-linejoin="round"`,
    cad: `fill="none" stroke="#d2d2ce" stroke-width="${f(unit * 1.4)}" stroke-linejoin="round"`,
  }[style]

  for (const p of shape.parts) {
    const geo = []
    if (p.t === 'rect') {
      const [x1, y1] = T([p.x, p.y])
      const [x2, y2] = T([p.x + p.w, p.y + p.h])
      geo.push(
        `<rect x="${Math.min(x1, x2)}" y="${y1}" width="${f(Math.abs(x2 - x1))}" height="${f(y2 - y1)}" rx="${f(p.r * s)}"`,
      )
    } else if (p.t === 'circle') {
      const [x, y] = T([p.cx, p.cy])
      geo.push(`<circle cx="${x}" cy="${y}" r="${f(p.r * s)}"`)
    } else if (p.t === 'bar' || p.t === 'poly') {
      let pts = p.points
      if (p.t === 'bar') {
        const dx = p.x2 - p.x1
        const dy = p.y2 - p.y1
        const len = Math.hypot(dx, dy)
        const nx = (-dy / len) * (p.w / 2)
        const ny = (dx / len) * (p.w / 2)
        pts = [
          [p.x1 + nx, p.y1 + ny],
          [p.x2 + nx, p.y2 + ny],
          [p.x2 - nx, p.y2 - ny],
          [p.x1 - nx, p.y1 - ny],
        ]
      }
      geo.push(`<polygon points="${pts.map(T).map((q) => q.join(',')).join(' ')}"`)
    }
    const g = geo[0]
    if (style === 'sketch' || style === 'cad') {
      out.push(`${g} ${strokeStyle}/>`)
      if (style === 'sketch') {
        out.push(
          `<g transform="translate(${f(unit * 1.6)} ${f(-unit * 1.1)})" opacity="0.35">${g} fill="none" stroke="#262626" stroke-width="${f(unit * 1.2)}"/></g>`,
        )
        if (p.tone > 0.6) out.push(`${g} fill="url(#hatch)" stroke="none"/>`)
      }
    } else if (p.ring) {
      out.push(`${g} fill="none" stroke="${toneColor(style, p.tone)}" stroke-width="${f(p.ring * s)}"/>`)
    } else {
      out.push(`${g} fill="${toneColor(style, p.tone)}"/>`, `${g} fill="url(#sheen)"/>`)
    }
  }

  // Sketch annotations
  if (style === 'sketch') {
    const fs = f(unit * 15)
    shape.notes.forEach(([x, y, text], i) => {
      const [ax, ay] = T([x, y])
      const side = ax < ccx || (ax === ccx && i % 2 === 0) ? -1 : 1
      const ex = f(ax + side * width * 0.32)
      const ey = f(ay - unit * (30 + i * 8))
      const tx = f(ex + side * unit * 70)
      out.push(
        `<circle cx="${ax}" cy="${ay}" r="${f(unit * 3)}" fill="#262626"/>`,
        `<polyline points="${ax},${ay} ${ex},${ey} ${tx},${ey}" fill="none" stroke="#5a5955" stroke-width="${f(unit * 1.1)}"/>`,
        `<text x="${f(tx + side * unit * 8)}" y="${f(ey + unit * 5)}" font-family="${MONO}" font-size="${fs}" fill="#3d3c39" text-anchor="${side < 0 ? 'end' : 'start'}">${text}</text>`,
      )
    })
  }

  // CAD dimensions + title block
  if (style === 'cad') {
    const [, topY] = T([cx, b.minY])
    const dimY = f(gy + unit * 44)
    const dimX = f(right + unit * 44)
    const tick = unit * 8
    const fs = f(unit * 13)
    const mmW = Math.round((b.maxX - b.minX) * 1.8)
    const mmH = Math.round((b.maxY - b.minY) * 1.8)
    out.push(
      `<g stroke="#8d9096" stroke-width="${f(unit)}" fill="none">`,
      `<path d="M${left} ${f(gy + unit * 10)}V${f(dimY + tick)}M${right} ${f(gy + unit * 10)}V${f(dimY + tick)}M${left} ${dimY}H${right}"/>`,
      `<path d="M${f(right + unit * 10)} ${topY}H${f(dimX + tick)}M${f(right + unit * 10)} ${gy}H${f(dimX + tick)}M${dimX} ${topY}V${gy}"/>`,
      `<path d="M${f(left - tick)} ${f(dimY + tick)}L${f(left + tick)} ${f(dimY - tick)}M${f(right - tick)} ${f(dimY + tick)}L${f(right + tick)} ${f(dimY - tick)}M${f(dimX - tick)} ${f(topY + tick)}L${f(dimX + tick)} ${f(topY - tick)}M${f(dimX - tick)} ${f(gy + tick)}L${f(dimX + tick)} ${f(gy - tick)}"/>`,
      `</g>`,
      `<text x="${f((left + right) / 2)}" y="${f(dimY - unit * 10)}" font-family="${MONO}" font-size="${fs}" fill="#b4b6ba" text-anchor="middle">${mmW}</text>`,
      `<text x="${f(dimX + unit * 14)}" y="${f((topY + gy) / 2)}" font-family="${MONO}" font-size="${fs}" fill="#b4b6ba">${mmH}</text>`,
    )
    const bw = unit * 300
    const bh = unit * 96
    const bx = W - bw - unit * 36
    const by = H - bh - unit * 36
    out.push(
      `<g stroke="#4b4e53" stroke-width="${f(unit)}" fill="none"><rect x="${f(bx)}" y="${f(by)}" width="${f(bw)}" height="${f(bh)}"/><path d="M${f(bx)} ${f(by + bh / 2)}H${f(bx + bw)}M${f(bx + bw * 0.6)} ${f(by)}V${f(by + bh)}"/></g>`,
      `<g font-family="${MONO}" font-size="${f(unit * 11)}" fill="#8d9096">`,
      `<text x="${f(bx + unit * 12)}" y="${f(by + unit * 30)}">${label.toUpperCase()}</text>`,
      `<text x="${f(bx + bw * 0.6 + unit * 12)}" y="${f(by + unit * 30)}">SCALE 1:2</text>`,
      `<text x="${f(bx + unit * 12)}" y="${f(by + bh / 2 + unit * 30)}">DWG ${String(index).padStart(3, '0')} · REV B</text>`,
      `<text x="${f(bx + bw * 0.6 + unit * 12)}" y="${f(by + bh / 2 + unit * 30)}">mm</text>`,
      `</g>`,
    )
  }

  // Corner labels — make it obvious these are stand-ins
  const pad = unit * 36
  const lc = dark ? '#8a8a86' : '#76756f'
  const lfs = f(Math.max(14, unit * 12))
  out.push(
    `<g font-family="${MONO}" font-size="${lfs}" fill="${lc}" letter-spacing="${f(unit * 1.5)}">`,
    `<text x="${f(pad)}" y="${f(pad + lfs)}">FIG. ${String(index).padStart(2, '0')} — ${label.toUpperCase()}</text>`,
    `<text x="${f(pad)}" y="${f(H - pad)}">PLACEHOLDER · ${W}×${H}</text>`,
    `</g>`,
  )

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${out.join('')}</svg>\n`
}

function cornerLabels(W, H, label, index, color) {
  const unit = Math.max(W, H) / 1000
  const pad = unit * 36
  const fs = f(Math.max(14, unit * 12))
  return [
    `<g font-family="${MONO}" font-size="${fs}" fill="${color}" letter-spacing="${f(unit * 1.5)}">`,
    `<text x="${f(pad)}" y="${f(pad + fs)}">FIG. ${String(index).padStart(2, '0')} — ${label.toUpperCase()}</text>`,
    `<text x="${f(pad)}" y="${f(H - pad)}">PLACEHOLDER · ${W}×${H}</text>`,
    `</g>`,
  ].join('')
}

// Neutral photo stand-in: crossed frame with the subject named in the middle.
function photoSvg([W, H], label, index) {
  const unit = Math.max(W, H) / 1000
  const inset = unit * 60
  const fs = unit * 24
  const boxW = label.length * fs * 0.66 + unit * 80
  const boxH = unit * 110
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`,
    `<defs><radialGradient id="bg" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="#ebeae6"/><stop offset="1" stop-color="#cdccc7"/></radialGradient></defs>`,
    `<rect width="${W}" height="${H}" fill="url(#bg)"/>`,
    `<g stroke="#b9b8b2" stroke-width="${f(unit * 1.2)}" fill="none">`,
    `<rect x="${f(inset)}" y="${f(inset)}" width="${f(W - inset * 2)}" height="${f(H - inset * 2)}"/>`,
    `<path d="M${f(inset)} ${f(inset)}L${f(W - inset)} ${f(H - inset)}M${f(W - inset)} ${f(inset)}L${f(inset)} ${f(H - inset)}"/>`,
    `</g>`,
    `<rect x="${f(W / 2 - boxW / 2)}" y="${f(H / 2 - boxH / 2)}" width="${f(boxW)}" height="${f(boxH)}" fill="#efeeea"/>`,
    `<text x="${f(W / 2)}" y="${f(H / 2 - unit * 2)}" font-family="${MONO}" font-size="${f(fs)}" fill="#4d4c48" text-anchor="middle" letter-spacing="${f(unit * 2)}">${label.toUpperCase()}</text>`,
    `<text x="${f(W / 2)}" y="${f(H / 2 + unit * 30)}" font-family="${MONO}" font-size="${f(unit * 12)}" fill="#86857f" text-anchor="middle" letter-spacing="${f(unit * 1.5)}">YOUR PHOTO HERE</text>`,
    cornerLabels(W, H, label, index, '#76756f'),
    `</svg>\n`,
  ].join('')
}

// Minimal one-page PDF so the résumé download works out of the box.
function placeholderPdf() {
  const content = [
    'BT /F1 28 Tf 72 700 Td (Resume placeholder) Tj ET',
    'BT /F1 12 Tf 72 668 Td (Replace public/resume.pdf with your own resume PDF.) Tj ET',
  ].join('\n')
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>',
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ]
  let pdf = '%PDF-1.4\n'
  const offsets = objects.map((obj, i) => {
    const at = pdf.length
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`
    return at
  })
  const xref = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  pdf += offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`
  return pdf
}

function write(relPath, data) {
  const file = join(PUBLIC_DIR, relPath)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, data)
}

JOBS.forEach(([path, shape, style, size, label, opts], i) => {
  if (style === 'photo') write(path, photoSvg(SIZE[size], label, i + 1))
  else write(path, svgFor(shape, style, SIZE[size], label, i + 1, opts))
})
write('resume.pdf', placeholderPdf())
write(
  'favicon.svg',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#111"/><rect x="9" y="9" width="14" height="14" rx="2" fill="none" stroke="#f4f4f2" stroke-width="2.5"/><circle cx="16" cy="16" r="2.5" fill="#f4f4f2"/></svg>\n',
)

console.log(`Wrote ${JOBS.length} placeholder images, resume.pdf and favicon.svg to public/`)
