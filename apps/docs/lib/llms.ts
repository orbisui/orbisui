import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { COMPONENTS, ELEMENTS, hrefOf } from "@/lib/catalog"
import demoSource from "@/lib/demo-source.json"
import { source } from "@/lib/source"
import usage from "@/lib/usage.json"

import { siteUrl as site } from "./site"

type Snippets = Record<string, Record<string, { lang: string; code: string }>>

const FRAMEWORKS: Record<string, string> = {
  react: "React",
  vue: "Vue",
  svelte: "Svelte",
  solid: "Solid",
  angular: "Angular",
  web: "Web Components",
}

const fence = "```"

/** What `<Usage component="x" />` renders, as Markdown. */
function usageMarkdown(component: string) {
  return Object.entries((usage as Snippets)[component] ?? {})
    .map(
      ([fw, { lang, code }]) =>
        `${FRAMEWORKS[fw] ?? fw}:\n\n${fence}${lang}\n${code.trim()}\n${fence}`,
    )
    .join("\n\n")
}

/** What `<Catalog kind="x" />` renders, as Markdown. */
function catalogMarkdown(kind: "components" | "elements") {
  return (kind === "components" ? COMPONENTS : ELEMENTS)
    .map((e) => `- [${e.name}](${hrefOf(kind, e)}): ${e.description}`)
    .join("\n")
}

/** What `<Preview name="x" />` shows in its Code tab: the demo's React source. */
function previewMarkdown(name: string) {
  const code = (demoSource as Record<string, string>)[name]
  return code ? `${fence}tsx\n${code.trim()}\n${fence}\n\n` : ""
}

/** Replaces the MDX components agents can't run with what they would show. */
function toMarkdown(mdx: string) {
  return mdx
    .replace(/<Usage component="([^"]+)" \/>/g, (_, name) => usageMarkdown(name))
    .replace(/<Catalog kind="(components|elements)" \/>/g, (_, kind) => catalogMarkdown(kind))
    .replace(/^<Preview name="(\w+)"[^>]*\/>\n+/gm, (_, name) => previewMarkdown(name))
    .replace(/^<Preview [^>]*\/>\n+/gm, "")
}

/** Every docs page as Markdown, read from the MDX source so agents get the real examples. */
export async function pagesAsMarkdown() {
  const pages = source.getPages()
  return Promise.all(
    pages.map(async (page) => {
      const raw = await readFile(join(process.cwd(), "content/docs", page.path), "utf8")
      const body = toMarkdown(raw.replace(/^---[\s\S]*?---\s*/, ""))
      return { page, url: `${site}${page.url}`, body }
    }),
  )
}
