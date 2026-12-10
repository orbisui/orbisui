import { pagesAsMarkdown } from "@/lib/llms"

export const revalidate = false

export async function GET() {
  const pages = await pagesAsMarkdown()
  const text = pages
    .map(({ page, url, body }) => `# ${page.data.title}\n\nSource: ${url}\n\n${body}`)
    .join("\n\n---\n\n")
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
