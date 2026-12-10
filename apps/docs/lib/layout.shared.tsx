import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"
import { SiteHeader } from "@/components/site-header"

/** Every page gets the same header; see components/site-header.tsx. */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: { component: <SiteHeader /> },
  }
}
