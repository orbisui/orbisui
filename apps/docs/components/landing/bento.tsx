"use client"

import Link from "next/link"
import type { ReactNode } from "react"
import { demos } from "@/components/demos"

type Tile = {
  slug: string
  name: string
  demo: keyof typeof demos
  span?: string
}

/** Real UI SDK components, rendered live with OrbisUI, as efferd shows its block categories. */
const TILES: Tile[] = [
  { slug: "button", name: "Button", demo: "ButtonVariantsDemo", span: "lg:col-span-2" },
  { slug: "switch", name: "Switch", demo: "SwitchDemo" },
  { slug: "segmented-control", name: "Segmented Control", demo: "SegmentedControlDemo" },
  { slug: "select", name: "Select", demo: "SelectDemo" },
  { slug: "slider", name: "Slider", demo: "SliderDemo" },
  { slug: "progress", name: "Progress", demo: "ProgressDemo", span: "lg:col-span-2" },
  { slug: "checkbox", name: "Checkbox", demo: "CheckboxDemo" },
  { slug: "avatar", name: "Avatar", demo: "AvatarDemo" },
  { slug: "dialog", name: "Dialog", demo: "DialogDemo" },
]

export function Bento({
  classes,
  styled,
  total,
}: {
  /** Variant classes per component, from the package's metadata.json. */
  classes: Record<string, number>
  styled: number
  total: number
}) {
  return (
    <ul className="grid gap-px border-t bg-border sm:grid-cols-2 lg:grid-cols-4">
      {TILES.map((t) => {
        const Demo = demos[t.demo]
        return (
          <Cell
            key={t.slug}
            span={t.span}
            href={`/docs/components/${t.slug}`}
            name={t.name}
            meta={classes[t.slug] ? `${classes[t.slug]} variant classes` : "Zero classes"}
          >
            <Demo />
          </Cell>
        )
      })}
      <li className="hatch relative flex min-h-60 bg-background">
        <Link
          href="/docs/components"
          className="group m-auto flex flex-col items-center gap-1 rounded-lg border bg-background px-6 py-4 text-center transition-colors hover:bg-accent"
        >
          <span className="font-medium tabular-nums">
            {styled} of {total}
          </span>
          <span className="text-muted-foreground text-sm">
            UI SDK components styled
            <span
              aria-hidden
              className="ml-1 inline-block transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </span>
        </Link>
      </li>
    </ul>
  )
}

function Cell({
  href,
  name,
  meta,
  span = "",
  children,
}: {
  href: string
  name: string
  meta: string
  span?: string
  children: ReactNode
}) {
  return (
    <li className={`group relative flex min-h-60 flex-col bg-background ${span}`}>
      <div className="flex items-baseline justify-between gap-3 px-5 pt-4">
        <Link
          href={href}
          className="font-medium text-sm after:absolute after:inset-0 hover:underline"
        >
          {name}
        </Link>
        <span className="font-mono text-[11px] text-muted-foreground">{meta}</span>
      </div>
      {/* Above the card-wide link, so the live component stays usable. */}
      <div className="relative z-10 flex flex-1 flex-wrap items-center justify-center gap-2 px-5 py-6 text-sm">
        {children}
      </div>
    </li>
  )
}
