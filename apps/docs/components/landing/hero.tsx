import Link from "next/link"
import { InstallCard } from "./copy"

export const SETUP_CSS = `@layer ui-sdk;\n@import "tailwindcss";\n@plugin "orbisui";`

export function Hero() {
  return (
    <div>
      <div className="frame flex flex-col items-start px-6 pt-16 pb-14 sm:px-10 sm:pt-24 sm:pb-16">
        <a
          href="/docs/plugin"
          className="group inline-flex items-center gap-2 rounded-md border py-1 pr-2.5 pl-1 text-muted-foreground text-xs transition-colors hover:text-foreground"
        >
          <span className="bg-foreground px-1.5 py-0.5 font-medium text-background">v0.1</span>
          The Tailwind CSS v4 plugin for UI SDK
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </a>

        <h1 className="mt-6 font-semibold text-[clamp(2.5rem,6.2vw,5.25rem)] leading-[0.98] tracking-[-0.045em]">
          <span className="sm:whitespace-nowrap">
            UI SDK brings the <span className="text-hollow">structure</span>.
          </span>{" "}
          <br className="hidden sm:block" />
          OrbisUI brings the{" "}
          <span className="relative whitespace-nowrap">
            finish
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-[0.12em] rounded-full bg-brand-lime"
            />
          </span>
          .
        </h1>

        <div className="mt-10 grid w-full gap-8 lg:grid-cols-[1fr_minmax(0,24rem)] lg:items-end">
          <div className="flex max-w-xl flex-col gap-7">
            <p className="text-lg text-muted-foreground leading-[1.65] text-pretty">
              One Tailwind plugin finishes every UI SDK component in React, Vue, Svelte, Solid,
              Angular and Web Components. No wrappers to write, no classes to add, no JavaScript to
              ship.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Link href="/docs/installation" className="btn btn-lg press rounded-none">
                Get started
              </Link>
              <Link href="/docs/components" className="btn btn-lg btn-outline press rounded-none">
                Browse components
              </Link>
            </div>
          </div>
          <InstallCard />
        </div>
      </div>
    </div>
  )
}
