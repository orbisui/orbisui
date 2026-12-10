"use client"

import { Button } from "@ui-sdk/react/button"
import { Checkbox, CheckboxIndicator } from "@ui-sdk/react/checkbox"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { InfoIcon } from "./icons"

export function CardDemo() {
  return (
    <div className="card w-full max-w-sm">
      <div className="card-header">
        <h3 className="card-title">Upgrade to Pro</h3>
        <p className="card-description">Unlimited projects and priority support.</p>
        <div className="card-action">
          <span className="badge badge-secondary">Yearly</span>
        </div>
      </div>
      <div className="card-content">
        <p>Billed yearly. Cancel any time from your settings.</p>
      </div>
      <div className="card-footer justify-end gap-2">
        <Button className="btn-ghost">Not now</Button>
        <Button>Upgrade</Button>
      </div>
    </div>
  )
}

export function CardSmallDemo() {
  return (
    <div className="card w-full max-w-xs" data-size="sm">
      <div className="card-header">
        <h3 className="card-title">Small card</h3>
        <p className="card-description">shadcn/ui's size="sm": tighter spacing.</p>
      </div>
      <div className="card-content">
        <p>Set data-size="sm" on the card.</p>
      </div>
    </div>
  )
}

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="badge">Default</span>
      <span className="badge badge-secondary">Secondary</span>
      <span className="badge badge-destructive">Destructive</span>
      <span className="badge badge-outline">Outline</span>
      <span className="badge badge-ghost">Ghost</span>
      <a className="badge badge-link" href="#badge">
        Link badge
      </a>
    </div>
  )
}

export function AlertDemo() {
  return (
    <div className="grid w-full max-w-lg gap-3">
      <div className="alert" role="status">
        <InfoIcon />
        <p className="alert-title">Heads up</p>
        <p className="alert-description">You can add components with no classes at all.</p>
      </div>
      <div className="alert alert-destructive" role="alert">
        <InfoIcon />
        <p className="alert-title">Couldn't save your changes</p>
        <p className="alert-description">Check your connection and try again.</p>
      </div>
    </div>
  )
}

const INVOICES = [
  ["INV-001", "Paid", "Card", "$250.00"],
  ["INV-002", "Pending", "Bank transfer", "$150.00"],
  ["INV-003", "Unpaid", "Card", "$350.00"],
  ["INV-004", "Paid", "Card", "$450.00"],
] as const

const STATUS = { Paid: "badge-secondary", Pending: "badge-outline", Unpaid: "badge-destructive" }

export function TableDemo() {
  return (
    <div className="table-container">
      <table className="table">
        <caption className="table-caption">Your recent invoices.</caption>
        <thead className="table-header">
          <tr className="table-row">
            <th className="table-head">Invoice</th>
            <th className="table-head">Status</th>
            <th className="table-head">Method</th>
            <th className="table-head text-end">Amount</th>
          </tr>
        </thead>
        <tbody className="table-body">
          {INVOICES.map(([id, status, method, amount]) => (
            <tr key={id} className="table-row">
              <td className="table-cell font-medium">{id}</td>
              <td className="table-cell">
                <span className={`badge ${STATUS[status]}`}>{status}</span>
              </td>
              <td className="table-cell">{method}</td>
              <td className="table-cell text-end tabular-nums">{amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function KbdDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
      <span className="kbd-group">
        <kbd className="kbd">⌘</kbd>
        <kbd className="kbd">K</kbd>
      </span>
      <span>
        Save with <kbd className="kbd">Ctrl</kbd> + <kbd className="kbd">S</kbd>
      </span>
    </div>
  )
}

export function SkeletonDemo() {
  return (
    <div className="flex w-full max-w-sm items-center gap-4">
      <div className="skeleton size-12 shrink-0 rounded-full" />
      <div className="grid flex-1 gap-2">
        <div className="skeleton h-4 w-3/4" />
        <div className="skeleton h-4 w-1/2" />
      </div>
    </div>
  )
}

export function SkeletonCardDemo() {
  return (
    <div className="card w-full max-w-sm">
      <div className="card-content grid gap-2">
        <div className="skeleton h-32 w-full" />
        <div className="skeleton h-4 w-2/3" />
        <div className="skeleton h-4 w-1/3" />
      </div>
    </div>
  )
}

export function SpinnerDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <span className="spinner" role="status" aria-label="Loading" />
      <span className="spinner size-6" role="status" aria-label="Loading" />
      <span className="spinner size-8 text-muted-foreground" role="status" aria-label="Loading" />
      <Button disabled>
        <span className="spinner" aria-hidden="true" />
        Saving…
      </Button>
    </div>
  )
}

/** A tiny screen that shows a theme: primary button, checked controls, a badge. */
function ThemeTile({ theme }: { theme: string }) {
  return (
    <div
      data-theme={theme}
      className="flex flex-col gap-3 rounded-xl border bg-background p-4 text-foreground"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs">{theme}</span>
        <span className="badge badge-secondary">New</span>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox defaultChecked aria-label={`${theme} checkbox`}>
          <CheckboxIndicator />
        </Checkbox>
        <Switch defaultChecked aria-label={`${theme} switch`}>
          <SwitchThumb />
        </Switch>
        <Button className="btn-sm ms-auto">Save</Button>
      </div>
    </div>
  )
}

export const BASE_THEMES = [
  "neutral",
  "neutral-dark",
  "zinc",
  "zinc-dark",
  "stone",
  "stone-dark",
  "mauve",
  "mauve-dark",
  "olive",
  "olive-dark",
  "mist",
  "mist-dark",
  "taupe",
  "taupe-dark",
]
export const ACCENT_THEMES = [
  "amber",
  "blue",
  "cyan",
  "emerald",
  "fuchsia",
  "green",
  "indigo",
  "lime",
  "orange",
  "pink",
  "purple",
  "red",
  "rose",
  "sky",
  "teal",
  "violet",
  "yellow",
]

export function ThemeGalleryDemo() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {[...ACCENT_THEMES.flatMap((t) => [t, `${t}-dark`]), ...BASE_THEMES].map((t) => (
        <ThemeTile key={t} theme={t} />
      ))}
    </div>
  )
}
