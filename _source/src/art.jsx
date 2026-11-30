import React from 'react'
import { motion } from 'framer-motion'

const H = '#D99A2B' // haldi
const L = '#F2ECE0' // lime-wash

/* A yantra drawn in fine line: bhupura gates, circles, petals, interlocking triangles */
export function Yantra({ size = 420, color = H, opacity = 0.55, spin = true, gates = false }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5)
  const inner = Array.from({ length: 8 }, (_, i) => i * 45)
  const body = (
    <g fill="none" stroke={color} strokeWidth="0.8" opacity={opacity}>
      {gates && <path d="M20 20 H90 V8 H110 V20 H180 V90 H192 V110 H180 V180 H110 V192 H90 V180 H20 V110 H8 V90 H20 Z" />}
      <circle cx="100" cy="100" r="92" strokeDasharray="1 5" />
      <circle cx="100" cy="100" r="84" />
      <circle cx="100" cy="100" r="70" />
      <circle cx="100" cy="100" r="66" />
      {petals.map(a => (
        <path key={a} transform={`rotate(${a} 100 100)`} d="M100 34 C108 44 108 52 100 58 C92 52 92 44 100 34 Z" />
      ))}
      <circle cx="100" cy="100" r="42" />
      {inner.map(a => (
        <path key={a} transform={`rotate(${a + 22.5} 100 100)`} d="M100 58 C105 64 105 69 100 72 C95 69 95 64 100 58 Z" />
      ))}
      <path d="M100 66 L129 116 L71 116 Z" />
      <path d="M100 134 L129 84 L71 84 Z" />
      <path d="M100 74 L121 110 L79 110 Z" />
      <path d="M100 126 L121 90 L79 90 Z" />
      <circle cx="100" cy="100" r="2.4" fill={color} />
    </g>
  )
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} aria-hidden="true">
      {spin ? (
        <motion.g style={{ originX: 0.5, originY: 0.5 }} animate={{ rotate: 360 }} transition={{ duration: 360, repeat: Infinity, ease: 'linear' }}>{body}</motion.g>
      ) : body}
    </svg>
  )
}

/* Pulli kolam tile, white rice-flour line on a dark ground */
export function KolamDefs({ id = "kolam", color = L, opacity = 0.075 }) {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <pattern id={id} width="64" height="64" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="1.1" opacity={opacity} strokeLinecap="round">
            <path d="M32 7 C50 7 57 14 57 32 C57 50 50 57 32 57 C14 57 7 50 7 32 C7 14 14 7 32 7 Z" />
            <path d="M0 0 m0 -7 a7 7 0 0 1 0 14 M64 0 m0 -7 a7 7 0 0 0 0 14 M0 64 m0 -7 a7 7 0 0 1 0 14 M64 64 m0 -7 a7 7 0 0 0 0 14" />
            <path d="M32 0 C38 4 38 10 32 14 C26 10 26 4 32 0 M32 64 C38 60 38 54 32 50 C26 54 26 60 32 64 M0 32 C4 26 10 26 14 32 C10 38 4 38 0 32 M64 32 C60 26 54 26 50 32 C54 38 60 38 64 32" />
          </g>
          <g fill={color} opacity={opacity}>
            <circle cx="32" cy="32" r="1.6" /><circle cx="0" cy="0" r="1.6" /><circle cx="64" cy="0" r="1.6" /><circle cx="0" cy="64" r="1.6" /><circle cx="64" cy="64" r="1.6" />
          </g>
        </pattern>
      </defs>
    </svg>
  )
}

export function Kolam({ id = 'kolam', className = '' }) {
  return (
    <svg className={`kolam ${className}`} aria-hidden="true"><rect width="100%" height="100%" fill={`url(#${id})`} /></svg>
  )
}

/* Three ash lines and a bindu: the section ornament */
export function Tilak({ color = L, dot = '#C8452B', w = 120 }) {
  return (
    <svg viewBox="0 0 120 22" width={w} height={w * 22 / 120} aria-hidden="true" className="tilak">
      <g stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.7">
        <path d="M8 5 Q60 1 112 5" /><path d="M4 11 Q60 7 116 11" /><path d="M8 17 Q60 13 112 17" />
      </g>
      <circle cx="60" cy="11" r="3.4" fill={dot} />
    </svg>
  )
}

function Gopuram({ x, base, top, y0, y1, fill }) {
  const tiers = 7
  let d = ''
  for (let i = 0; i < tiers; i++) {
    const t0 = i / tiers, t1 = (i + 1) / tiers
    const w0 = base + (top - base) * t0, w1 = base + (top - base) * t1
    const ya = y0 - (y0 - y1) * t0, yb = y0 - (y0 - y1) * t1
    const lip = 3
    d += `M${x - w0 / 2 - lip} ${ya} L${x + w0 / 2 + lip} ${ya} L${x + w0 / 2 + lip} ${ya - 3} L${x + w1 / 2} ${ya - 3} L${x + w1 / 2} ${yb} L${x - w1 / 2} ${yb} L${x - w1 / 2} ${ya - 3} L${x - w0 / 2 - lip} ${ya - 3} Z `
  }
  const vw = top + 10
  d += `M${x - vw / 2} ${y1} Q${x} ${y1 - 34} ${x + vw / 2} ${y1} Z`
  const kal = [-vw / 2 + 8, -vw / 4, 0, vw / 4, vw / 2 - 8]
  return (
    <g fill={fill}>
      <path d={d} />
      {kal.map((k, i) => <path key={i} d={`M${x + k - 2.5} ${y1 - (i === 2 ? 26 : 18)} q2.5 -9 5 0 v4 h-5 z`} />)}
      <rect x={x - base / 2 - 8} y={y0} width={base + 16} height="40" />
      <path d={`M${x - 11} ${y0 + 40} V${y0 + 12} Q${x} ${y0 - 2} ${x + 11} ${y0 + 12} V${y0 + 40} Z`} fill="#F2B24A" opacity="0.85" />
    </g>
  )
}

/* Hero picture: Arunachala at first light, a gopuram, lamps on the water */
export function DawnScene() {
  const lamps = [70, 130, 205, 270, 345, 420, 480, 545]
  return (
    <svg viewBox="0 0 600 700" className="scene" role="img" aria-label="Illustration of Arunachala hill at dawn, with a temple tower and oil lamps floating on water">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#140F0C" />
          <stop offset="0.45" stopColor="#3A1A12" />
          <stop offset="0.72" stopColor="#8E2F1C" />
          <stop offset="0.86" stopColor="#D17A2A" />
        </linearGradient>
        <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFE2A3" /><stop offset="0.55" stopColor="#F2B24A" /><stop offset="1" stopColor="#D99A2B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hill1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5A2416" /><stop offset="1" stopColor="#2A140E" /></linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A1A12" /><stop offset="1" stopColor="#120D0A" /></linearGradient>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.95  0 0 0 0 0.9  0 0 0 0 0.85  0 0 0 0.09 0" /></filter>
      </defs>
      <rect width="600" height="700" fill="url(#sky)" />
      <g transform="translate(300 360)">
        <g transform="translate(-210 -210)"><Yantra size={420} opacity={0.5} /></g>
      </g>
      <circle cx="300" cy="360" r="120" fill="url(#sun)" />
      <circle cx="300" cy="360" r="44" fill="#FFD98A" />
      <path d="M0 470 C70 450 130 420 190 380 C240 345 270 300 300 286 C332 300 356 340 400 372 C460 414 530 440 600 452 L600 560 L0 560 Z" fill="url(#hill1)" />
      <path d="M300 286 C320 300 334 318 352 340 C330 330 312 326 300 332 Z" fill="#7A3020" opacity="0.6" />
      <path d="M0 512 C90 488 160 470 240 476 C320 482 390 466 470 470 C530 473 570 480 600 486 L600 570 L0 570 Z" fill="#24120C" />
      <Gopuram x={128} base={118} top={44} y0={498} y1={352} fill="#160C08" />
      <path d="M0 560 H600 V700 H0 Z" fill="url(#water)" />
      <g stroke="#F2B24A" strokeWidth="1" opacity="0.35">
        <path d="M250 580 H350" /><path d="M268 600 H332" /><path d="M282 620 H318" /><path d="M292 640 H308" />
      </g>
      {lamps.map((x, i) => (
        <g key={x} transform={`translate(${x} ${612 + (i % 3) * 22})`}>
          <path d="M-9 0 Q0 7 9 0 Z" fill="#A86A3D" />
          <motion.ellipse cx="0" cy="-5" rx="2.6" ry="6" fill="#FFD98A"
            animate={{ scaleY: [1, 1.25, 0.9, 1.15, 1], opacity: [0.9, 1, 0.8, 1, 0.9] }}
            transition={{ duration: 2.4 + (i % 4) * 0.4, repeat: Infinity, ease: 'easeInOut' }} style={{ originY: 1 }} />
          <ellipse cx="0" cy="10" rx="10" ry="2" fill="#F2B24A" opacity="0.25" />
        </g>
      ))}
      <rect width="600" height="700" filter="url(#grain)" />
    </svg>
  )
}

/* Small emblems, one per place, drawn as temple line work */
const E = {
  river: <g><path d="M10 70 q15 -10 30 0 t30 0 t30 0" /><path d="M10 84 q15 -10 30 0 t30 0 t30 0" /><path d="M48 52 q12 8 24 0 z" /><path d="M60 50 c-4 -6 -2 -12 0 -16 c2 4 4 10 0 16" /></g>,
  fire: <g><path d="M60 92 c-22 0 -30 -18 -20 -34 c4 8 10 10 12 8 c-6 -14 2 -30 14 -38 c-2 12 10 20 14 30 c4 -4 4 -10 2 -14 c12 12 10 48 -22 48 z" /><path d="M30 98 H90" /></g>,
  hill: <g><path d="M8 92 C30 80 44 52 60 40 C76 52 90 80 112 92" /><circle cx="60" cy="28" r="9" /><path d="M8 100 H112" /></g>,
  lotus: <g><path d="M60 88 C44 76 44 54 60 38 C76 54 76 76 60 88 Z" /><path d="M60 88 C40 86 26 72 24 56 C40 58 52 70 60 88" /><path d="M60 88 C80 86 94 72 96 56 C80 58 68 70 60 88" /><path d="M30 96 H90" /></g>,
  sea: <g><circle cx="78" cy="34" r="10" /><path d="M8 66 q13 -9 26 0 t26 0 t26 0 t26 0" /><path d="M8 80 q13 -9 26 0 t26 0 t26 0 t26 0" /><path d="M48 58 l6 -10 l6 10" /></g>,
  peak: <g><path d="M6 92 L40 40 L56 62 L74 30 L114 92 Z" /><path d="M66 44 L74 30 L82 44 L76 40 L72 46 Z" /><path d="M34 50 L40 40 L46 50" /></g>,
  stupa: <g><path d="M36 92 H84" /><path d="M42 92 V80 H78 V92" /><path d="M44 80 C44 60 76 60 76 80" /><path d="M54 62 H66 V54 H54 Z" /><path d="M60 54 V30" /><path d="M54 46 H66 M56 40 H64 M57 34 H63" /></g>,
}
export function Emblem({ kind, color = H, size = 120 }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{E[kind]}</g>
    </svg>
  )
}
