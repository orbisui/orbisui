/**
 * Copies each component's "Usage" example, for all six frameworks, out of the docs that ship
 * inside the ui-sdk adapters (installed in examples/*), into lib/usage.json. Docs pages show
 * them with <Usage component="…" />, so the framework tabs always match ui-sdk's real API.
 *
 *   pnpm --filter docs usage
 */
import { existsSync } from "node:fs"
import { readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"

const root = new URL("../../../", import.meta.url).pathname
const FRAMEWORKS = ["react", "vue", "svelte", "solid", "angular", "web"]
// Every ui-sdk component: the docs list all of them, styled or not yet, as ui-sdk does.
const { UI_SDK_COMPONENTS: COMPONENTS } = await import(
  join(root, "packages/orbisui/src/plugin/shared.js")
)

function usageBlock(md) {
  const section = md.split(/^## Usage[^\n]*$/m)[1]?.split(/^## /m)[0] ?? ""
  const m = /```([\w-]*)\n([\s\S]*?)```/.exec(section)
  return m ? { lang: m[1] || "tsx", code: m[2].trimEnd() } : null
}

const out = {}
const missing = []
for (const component of COMPONENTS.filter((c) => c !== "preferences")) {
  out[component] = {}
  for (const fw of FRAMEWORKS) {
    const file = join(
      root,
      "examples",
      fw,
      "node_modules",
      "@ui-sdk",
      fw,
      "docs/components",
      `${component}.md`,
    )
    const block = existsSync(file) ? usageBlock(await readFile(file, "utf8")) : null
    if (block) out[component][fw] = block
    else missing.push(`${fw}/${component}`)
  }
}
await writeFile(new URL("../lib/usage.json", import.meta.url), `${JSON.stringify(out, null, 2)}\n`)
console.log(
  `usage.json: ${COMPONENTS.length} components${missing.length ? ` · missing: ${missing.join(", ")}` : ""}`,
)
