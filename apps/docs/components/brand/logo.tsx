"use client"

import { useId } from "react"

/**
 * The Peel mark, from the OrbisUI logo artifact ("Final: Peel"). A solid disc whose corner peels
 * back as a lime flap, showing UI SDK's structure underneath: a dashed edge and a dot grid.
 * Drawn on a 96 box. Colors come from the --brand-* tokens, so it flips with the theme; the flap
 * is lime in both.
 */
const EDGE = "M87.39 41.05 A40 40 0 0 1 41.05 87.39"
const DISC = "M87.39 41.05 A40 40 0 1 0 41.05 87.39 Z"
const FLAP = "M87.39 41.05 A40 40 0 0 0 41.05 87.39 Z"

/** Full detail for large sizes; compact is the heavier favicon geometry, for 32px and under. */
const GEOMETRY = {
  full: {
    stroke: 2.5,
    dash: "6 4",
    r: 2.2,
    dots: [
      [61, 75],
      [68, 68],
      [68, 75],
      [75, 61],
      [75, 68],
    ],
  },
  compact: {
    stroke: 4.5,
    dash: "8 6",
    r: 4.5,
    dots: [
      [63, 75],
      [75, 63],
    ],
  },
} as const

export function OrbisMark({
  className = "size-6",
  title,
  geometry = "compact",
}: {
  className?: string
  title?: string
  geometry?: keyof typeof GEOMETRY
}) {
  const id = `peel-${useId().replace(/:/g, "")}`
  const g = GEOMETRY[geometry]
  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          x1="64.22"
          y1="64.22"
          x2="52.18"
          y2="52.18"
        >
          <stop offset="0" stopColor="#84CC16" />
          <stop offset="1" stopColor="#BEF264" />
        </linearGradient>
      </defs>
      <path
        d={EDGE}
        fill="none"
        stroke="var(--brand-structure)"
        strokeWidth={g.stroke}
        strokeDasharray={g.dash}
      />
      <g fill="var(--brand-structure)">
        {g.dots.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={g.r} />
        ))}
      </g>
      <path d={DISC} fill="var(--brand-graphite)" />
      <path d={FLAP} fill={`url(#${id})`} />
    </svg>
  )
}

/** Mark + wordmark. The wordmark is Geist SemiBold tracked -5%, as in the brand book. */
export function OrbisLockup({
  markClassName = "size-6",
  className = "",
}: {
  markClassName?: string
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-semibold tracking-[-0.05em] ${className}`}
    >
      <OrbisMark className={markClassName} />
      OrbisUI
    </span>
  )
}
