"use client"

import { DynamicCodeBlock } from "@/components/code-block"
import { AgentPrompt } from "./agent-prompt"
import { CopyButton, PMS, type Pm, usePm } from "./copy"
import { SETUP_CSS } from "./hero"
import { Segmented } from "./toggle"

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center gap-2 text-sm font-medium">
        <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary font-mono text-[11px] text-primary-foreground">
          {n}
        </span>
        {title}
      </p>
      {children}
    </div>
  )
}

const flat = "[&_figure]:my-0"

export function Install() {
  const [pm, setPm] = usePm()
  return (
    <div className="grid border-t lg:grid-cols-2">
      <div className="flex flex-col gap-6 p-6 sm:p-10">
        <Step n={1} title="Install the package">
          <Segmented
            label="Package manager"
            size="btn-xs"
            value={pm}
            onChange={setPm}
            options={(Object.keys(PMS) as Pm[]).map((k) => ({ value: k, label: k }))}
          />
          <div className="flex items-center justify-between gap-2 border bg-background py-1 pr-1 pl-4 font-mono text-sm">
            <span>
              <span className="text-muted-foreground select-none">$ </span>
              {PMS[pm]}
            </span>
            <CopyButton text={PMS[pm]} label="Copy install command" />
          </div>
        </Step>
        <Step n={2} title="Add the plugin to your global CSS">
          <div className={flat}>
            <DynamicCodeBlock lang="css" code={SETUP_CSS} />
          </div>
          <p className="text-sm text-muted-foreground">
            Remove any <code className="font-mono text-foreground">@ui-sdk/core/web.css</code>{" "}
            import: OrbisUI replaces it. Needs Tailwind CSS v4.1 or newer.
          </p>
        </Step>
      </div>
      <div className="flex flex-col gap-3 border-t p-6 sm:p-10 lg:border-t-0 lg:border-l">
        <AgentPrompt />
        <p className="text-sm text-muted-foreground">
          Or paste this into Claude Code, Cursor or any coding agent. The docs are also plain text
          at{" "}
          <a href="/llms.txt" className="font-medium text-foreground underline underline-offset-4">
            /llms.txt
          </a>
          .
        </p>
      </div>
    </div>
  )
}
