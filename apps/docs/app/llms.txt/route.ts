import { pagesAsMarkdown } from "@/lib/llms"

export const revalidate = false

export async function GET() {
  const pages = await pagesAsMarkdown()
  const lines = [
    "# OrbisUI",
    "",
    '> The Tailwind CSS v4 plugin for UI SDK (`@plugin "orbisui"`). Styles UI SDK parts through their data-slot attributes in React, Vue, Svelte, Solid, Angular and Web Components. Variants are short semantic classes (btn-outline, btn-lg); tokens follow shadcn/ui.',
    "",
    "## Docs",
    "",
    ...pages.map(
      ({ page, url }) =>
        `- [${page.data.title}](${url})${page.data.description ? `: ${page.data.description}` : ""}`,
    ),
    "",
    "Everything in one file: /llms-full.txt",
  ]
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
