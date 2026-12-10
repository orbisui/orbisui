"use client"

import { Button } from "@ui-sdk/react/button"
import { type KeyboardEvent, useRef, useState, useSyncExternalStore } from "react"

export const PMS = {
  npm: "npm install orbisui",
  pnpm: "pnpm add orbisui",
  yarn: "yarn add orbisui",
  bun: "bun add orbisui",
} as const
export type Pm = keyof typeof PMS
const PM_NAMES = Object.keys(PMS) as Pm[]

// The package manager the visitor picked, shared by every install snippet and kept across visits.
const PM_KEY = "orbisui:pm"
const pmListeners = new Set<() => void>()
function readPm(): Pm {
  const saved = typeof localStorage === "undefined" ? null : localStorage.getItem(PM_KEY)
  return saved && saved in PMS ? (saved as Pm) : "npm"
}
export function usePm(): [Pm, (pm: Pm) => void] {
  const pm = useSyncExternalStore(
    (onChange) => {
      pmListeners.add(onChange)
      return () => pmListeners.delete(onChange)
    },
    readPm,
    () => "npm" as Pm,
  )
  const set = (next: Pm) => {
    localStorage.setItem(PM_KEY, next)
    for (const l of pmListeners) l()
  }
  return [pm, set]
}

export function CopyButton({
  text,
  label = "Copy",
  className = "",
}: {
  text: string
  label?: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)
  return (
    <Button
      aria-label={copied ? "Copied" : label}
      className={`btn-ghost btn-icon-sm ${className}`}
      onClick={async () => {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }}
    >
      {copied ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="9" y="9" width="12" height="12" rx="2" />
          <path d="M5 15V5a2 2 0 0 1 2-2h10" />
        </svg>
      )}
    </Button>
  )
}

/** The hero's install command: a small terminal with a tab per package manager. */
export function InstallCard() {
  const [pm, setPm] = usePm()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const cmd = PMS[pm]

  // Arrow keys move between package managers, as in any tab list.
  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = PM_NAMES[(PM_NAMES.indexOf(pm) + step + PM_NAMES.length) % PM_NAMES.length]
    setPm(next)
    tabs.current[PM_NAMES.indexOf(next)]?.focus()
  }

  return (
    <div className="w-full border bg-card/60 shadow-xs backdrop-blur">
      <div className="flex items-center border-b pe-1">
        <div role="tablist" aria-label="Package manager" className="flex" onKeyDown={onKeyDown}>
          {PM_NAMES.map((name, i) => (
            <button
              key={name}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`pm-tab-${name}`}
              aria-selected={pm === name}
              aria-controls="pm-command"
              tabIndex={pm === name ? 0 : -1}
              onClick={() => setPm(name)}
              className={`-mb-px h-9 border-b-2 px-3 font-mono text-xs transition-colors ${
                pm === name
                  ? "border-brand-lime text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        <CopyButton text={cmd} label={`Copy: ${cmd}`} className="ms-auto" />
      </div>
      <div
        id="pm-command"
        role="tabpanel"
        aria-labelledby={`pm-tab-${pm}`}
        className="flex h-14 items-center gap-3 overflow-x-auto px-4 font-mono text-[0.9375rem]"
      >
        <span aria-hidden className="text-brand-lime-ink select-none">
          $
        </span>
        <span className="whitespace-nowrap">{cmd}</span>
      </div>
    </div>
  )
}
