import { RootProvider } from "fumadocs-ui/provider/next"
import type { ReactNode } from "react"
import "../global.css"

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <RootProvider>{children}</RootProvider>
    </div>
  )
}
