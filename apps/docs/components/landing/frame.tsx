import type { ReactNode } from "react"

/**
 * The landing page is one drawing: a centered column with hairline rails, cut into rows by
 * full-width rules, with a crosshair tick where each rule meets a rail.
 */
export function Row({
  id,
  children,
  className = "",
}: {
  id?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div id={id} className="scroll-mt-14 overflow-x-clip border-t">
      <div className={`frame ticks ${className}`}>{children}</div>
    </div>
  )
}

/** A short hatched band between sections. */
export function Gap() {
  return (
    <div className="overflow-x-clip border-t">
      <div className="frame ticks hatch h-10 sm:h-14" />
    </div>
  )
}

/**
 * Two-tone heading, as in efferd's: the plain words muted, the point in the foreground.
 * Pass the strong part as `children` and the lead-in as `lead`.
 */
export function Title({
  lead,
  children,
  as: Tag = "h2",
  className = "",
}: {
  lead?: ReactNode
  children: ReactNode
  as?: "h1" | "h2"
  className?: string
}) {
  return (
    <Tag className={`font-medium tracking-[-0.035em] text-balance ${className}`}>
      {lead ? <span className="text-muted-foreground">{lead} </span> : null}
      {children}
    </Tag>
  )
}

/** The heading block at the top of a section row. */
export function Head({
  label,
  lead,
  title,
  description,
  aside,
}: {
  label: string
  lead?: ReactNode
  title: ReactNode
  description?: ReactNode
  aside?: ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-10">
      <div className="flex max-w-2xl flex-col gap-3">
        <p className="font-mono text-muted-foreground text-xs uppercase tracking-[0.08em]">
          {label}
        </p>
        <Title lead={lead} className="text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.08]">
          {title}
        </Title>
        {description ? (
          <p className="text-muted-foreground leading-relaxed text-pretty">{description}</p>
        ) : null}
      </div>
      {aside}
    </div>
  )
}
