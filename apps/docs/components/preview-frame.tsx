"use client"

import { type ReactNode, useId, useState } from "react"
import { type DemoName, demos } from "./demos"
import { CopyButton } from "./landing/copy"

type View = "preview" | "code"

/** The frame around a docs demo: Preview and Code tabs, a reset for the demo, a copy for the code. */
export function PreviewFrame({
  name,
  className,
  file,
  source,
  code,
}: {
  name: DemoName
  className: string
  file: string
  source?: string
  code: ReactNode
}) {
  const [view, setView] = useState<View>("preview")
  const [run, setRun] = useState(0)
  const id = useId()
  const Demo = demos[name]
  const views: View[] = code ? ["preview", "code"] : ["preview"]

  return (
    <div className="nest not-prose my-6 overflow-hidden border bg-background">
      <div className="flex h-11 items-center gap-1 border-b px-2">
        <div role="tablist" aria-label="Example" className="flex items-center gap-1">
          {views.map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              id={`${id}-${v}-tab`}
              aria-selected={view === v}
              aria-controls={`${id}-${v}`}
              onClick={() => setView(v)}
              className="inline-flex h-7 items-center border border-transparent px-2.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground transition-colors hover:text-foreground aria-selected:border-border aria-selected:text-foreground"
            >
              {v}
            </button>
          ))}
        </div>
        <div className="ms-auto flex items-center gap-1 text-muted-foreground">
          {view === "code" ? (
            <>
              <span className="inline-flex items-center gap-1.5 px-1 font-mono text-xs">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="size-3.5"
                  aria-hidden="true"
                >
                  <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                  <path d="M14 3v5h5" />
                </svg>
                {file}
              </span>
              {source ? <CopyButton text={source} label="Copy code" /> : null}
            </>
          ) : (
            <button
              type="button"
              aria-label="Reset example"
              title="Reset example"
              onClick={() => setRun((n) => n + 1)}
              className="inline-flex size-8 items-center justify-center transition-colors hover:text-foreground"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-3.5"
                aria-hidden="true"
              >
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`${id}-preview`}
        aria-labelledby={`${id}-preview-tab`}
        hidden={view !== "preview"}
        className={`relative flex min-h-52 flex-wrap items-center justify-center gap-2 bg-background px-6 py-12 text-foreground ${className}`}
      >
        <div key={run} className="relative flex w-full flex-wrap items-center justify-center gap-2">
          <Demo />
        </div>
      </div>

      {code ? (
        <div
          role="tabpanel"
          id={`${id}-code`}
          aria-labelledby={`${id}-code-tab`}
          hidden={view !== "code"}
          className="preview-code"
        >
          {code}
        </div>
      ) : null}
    </div>
  )
}
