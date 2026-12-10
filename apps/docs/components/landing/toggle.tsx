"use client"

import { Button } from "@ui-sdk/react/button"

/** A segmented control built from UI SDK Buttons and OrbisUI variant classes. */
export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  size = "btn-sm",
  hint,
}: {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
  size?: string
  /** Pulses this option until the user picks something. */
  hint?: T
}) {
  return (
    <fieldset className="m-0 inline-flex items-center gap-0.5 border bg-muted/60 p-0.5">
      <legend className="sr-only">{label}</legend>
      {options.map((o) => (
        <Button
          key={o.value}
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`${size} ${value === o.value ? "btn-outline shadow-sm" : "btn-ghost text-muted-foreground"} ${
            hint === o.value ? "animate-pulse-ring" : ""
          }`}
        >
          {o.label}
        </Button>
      ))}
    </fieldset>
  )
}
