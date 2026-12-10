import { notFound } from "next/navigation"
import { ogImage } from "@/lib/og"
import { source } from "@/lib/source"

// A social card per docs page, built once at build time. Next can't place an opengraph-image
// file under the docs' catch-all route, so the page's metadata points here instead.
export const dynamic = "force-static"

const SECTIONS: Record<string, string> = { components: "Component", elements: "Element" }

export function generateStaticParams() {
  return source.generateParams()
}

export async function GET(_: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params
  const page = source.getPage(slug)
  if (!page) notFound()
  const section = slug && slug.length > 1 ? SECTIONS[slug[0]] : undefined
  return ogImage({
    eyebrow: section ?? "Docs",
    title: page.data.title,
    description: page.data.description,
  })
}
