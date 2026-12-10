"use client"

import { useNotebookLayout } from "fumadocs-ui/layouts/notebook"

/** Opens the docs sidebar on small screens, from the shared header. */
export function DocsSidebarButton() {
  const { slots } = useNotebookLayout()
  const Trigger = slots.sidebar?.trigger
  if (!Trigger) return null
  return (
    <Trigger
      aria-label="Open sidebar"
      className="inline-flex size-9 items-center justify-center rounded-md text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-accent-foreground md:hidden"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="size-4"
        aria-hidden="true"
      >
        <path d="M4 8h16M4 16h16" />
      </svg>
    </Trigger>
  )
}
