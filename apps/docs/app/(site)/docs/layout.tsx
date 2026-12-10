import { DocsLayout } from "fumadocs-ui/layouts/notebook"
import type { ReactNode } from "react"
import { DocsSidebarButton } from "@/components/docs-sidebar-button"
import { SiteHeader } from "@/components/site-header"
import { source } from "@/lib/source"

/** The same header as every other page, over the docs sidebar. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      nav={{
        mode: "top",
        component: (
          <SiteHeader
            className="[grid-area:header] layout:[--fd-header-height:--spacing(14)]"
            mobile={<DocsSidebarButton />}
          />
        ),
      }}
    >
      {children}
    </DocsLayout>
  )
}
