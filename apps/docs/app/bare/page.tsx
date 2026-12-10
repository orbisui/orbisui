import type { Metadata } from "next"
import { Showcase } from "@/components/showcase"

export const metadata: Metadata = {
  title: "UI SDK without OrbisUI",
  robots: { index: false },
}

/** The landing page's "before": UI SDK exactly as it ships, with no stylesheet at all. */
export default function BarePage() {
  return <Showcase />
}
