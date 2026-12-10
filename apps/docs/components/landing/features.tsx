"use client"

import { Button } from "@ui-sdk/react/button"
import type { ReactNode } from "react"

const FRAMEWORKS = ["React", "Vue", "Svelte", "Solid", "Angular", "Web Components"]
const ACCENTS = ["neutral", "blue", "violet", "rose", "orange", "green", "amber", "zinc"]
/** Brotli kB of the plugin's output, tokens and light/dark themes included. Checked in CI. */
const SIZES: [string, number][] = [
  ["include: button", 4.1],
  ["include: dialog", 4.2],
  ["include: select", 3.9],
  ["everything", 18.8],
]

function Feature({
  title,
  body,
  children,
  className = "",
}: {
  title: string
  body: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <li className={`flex min-h-72 flex-col bg-background ${className}`}>
      <div className="flex flex-col gap-1.5 p-6 pb-0">
        <h3 className="font-medium">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{body}</p>
      </div>
      <div className="flex flex-1 items-center justify-center p-6">{children}</div>
    </li>
  )
}

const mono = "font-mono text-[12px]"

export function Features() {
  return (
    <ul className="grid gap-px border-t bg-border sm:grid-cols-2 lg:grid-cols-4">
      <Feature
        title="Six frameworks, one plugin"
        body="Every UI SDK adapter renders the same data-slot attributes, so one plugin covers all of them."
        className="sm:col-span-2"
      >
        <div className="grid w-full max-w-md grid-cols-[1fr_auto_1fr] items-center gap-4">
          <ul className="flex flex-col gap-1.5">
            {FRAMEWORKS.map((f) => (
              <li key={f} className={`rounded-md border px-2.5 py-1 ${mono}`}>
                {f}
              </li>
            ))}
          </ul>
          <span aria-hidden className="text-muted-foreground">
            →
          </span>
          <div className="flex flex-col items-start gap-2 rounded-lg border p-3">
            <code className={`${mono} text-muted-foreground`}>[data-slot="button"]</code>
            <Button>Save</Button>
          </div>
        </div>
      </Feature>

      <Feature
        title="No classes required"
        body="The default look needs none. Variant classes are opt-in and combine in any order."
      >
        <div className="flex flex-col items-center gap-3">
          <code className={`${mono} rounded-md border px-2.5 py-1`}>{"<Button>Save</Button>"}</code>
          <span aria-hidden className="text-muted-foreground">
            ↓
          </span>
          <Button>Save</Button>
        </div>
      </Feature>

      <Feature
        title="shadcn/ui tokens"
        body="Same variable names, so shadcn and tweakcn themes paste in unchanged."
      >
        <div className="grid grid-cols-4 gap-1.5">
          {ACCENTS.flatMap((t) => [t, `${t}-dark`]).map((t) => (
            <span
              key={t}
              data-theme={t}
              title={t}
              className="flex size-10 items-center justify-center rounded-md border bg-background"
            >
              <span className="size-5 rounded-sm bg-primary" />
            </span>
          ))}
        </div>
      </Feature>

      <Feature
        title="Light, dark and nested"
        body="Dark mode is the .dark class, as in shadcn/ui: on the page or on any element."
      >
        <div className="grid w-full max-w-60 grid-cols-2 overflow-hidden rounded-lg border">
          {["neutral", "neutral-dark"].map((t) => (
            <div
              key={t}
              data-theme={t}
              className="flex flex-col items-center gap-2 bg-background p-4 text-foreground"
            >
              <span className={`${mono} text-muted-foreground`}>{t}</span>
              <Button className="btn-sm">Save</Button>
              <Button className="btn-sm btn-outline">Cancel</Button>
            </div>
          ))}
        </div>
      </Feature>

      <Feature
        title="Ships only what you use"
        body="Tailwind drops the variant classes you don't use, and include drops whole components. No JavaScript."
      >
        <ul className="flex w-full max-w-60 flex-col gap-2.5">
          {SIZES.map(([name, kb]) => (
            <li key={name} className="flex flex-col gap-1">
              <span className={`flex justify-between ${mono}`}>
                <span className="text-muted-foreground">{name}</span>
                <span className="tabular-nums">{kb} kB</span>
              </span>
              <span className="h-1.5 rounded-full bg-muted">
                <span
                  className="block h-full rounded-full bg-foreground"
                  style={{ width: `${(kb / 19.5) * 100}%` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </Feature>

      <Feature
        title="Your utilities win"
        body="Every OrbisUI rule has zero specificity, so any Tailwind class beats it. No !important."
      >
        <div className="flex flex-col items-center gap-3">
          <code className={`${mono} rounded-md border px-2.5 py-1`}>
            className="rounded-full px-6"
          </code>
          <Button className="rounded-full px-6">Save</Button>
        </div>
      </Feature>

      <Feature
        title="Accessible by default"
        body="Visible focus rings, forced colors, reduced motion and RTL. CI runs axe on a sample page in every framework."
      >
        <div className="flex flex-col items-center gap-5">
          <Button
            className="btn-outline"
            style={{
              outline: "3px solid color-mix(in oklab, var(--ring) 50%, transparent)",
            }}
          >
            Focused
          </Button>
          <ul className={`grid grid-cols-2 gap-x-4 gap-y-1.5 ${mono}`}>
            {[":focus-visible", "forced-colors", "reduced-motion", "dir=rtl"].map((a) => (
              <li key={a} className="flex items-center gap-2">
                <span aria-hidden>✓</span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </Feature>
    </ul>
  )
}
