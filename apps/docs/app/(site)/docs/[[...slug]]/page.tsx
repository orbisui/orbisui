import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/notebook/page"
import { createRelativeLink } from "fumadocs-ui/mdx"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getMDXComponents } from "@/components/mdx"
import { siteName } from "@/lib/site"
import { source } from "@/lib/source"

type Props = { params: Promise<{ slug?: string[] }> }

export default async function Page(props: Props) {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  const MDX = page.data.body
  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      {/* Drawn as efferd draws its pages: a ruler edge, then the title block closed by a rule. */}
      <header className="doc-head">
        <div aria-hidden className="doc-ruler ruler" />
        <DocsTitle>{page.data.title}</DocsTitle>
        <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      </header>
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
    </DocsPage>
  )
}

export function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()
  const { title, description } = page.data
  const image = { url: `/og${page.url}`, width: 1200, height: 630, alt: title }
  return {
    title,
    description,
    alternates: { canonical: page.url },
    openGraph: { type: "article", siteName, url: page.url, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
