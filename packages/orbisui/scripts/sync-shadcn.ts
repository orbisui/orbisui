/**
 * Downloads shadcn/ui's style files at a commit into ./shadcn, unchanged.
 *   node scripts/sync-shadcn.ts <commit>
 * Then rebuild, run the tests and review the diff. Update the commit in shadcn/README.md.
 */
import { mkdir, writeFile } from "node:fs/promises"

const commit = process.argv[2]
if (!commit || !/^[0-9a-f]{7,40}$/.test(commit)) {
  console.error("Usage: node scripts/sync-shadcn.ts <commit sha>")
  process.exit(1)
}

const STYLES = ["vega", "nova", "maia", "lyra", "mira", "luma", "sera", "rhea"]
const FILES: [string, string][] = [
  ...STYLES.map((s): [string, string] => [
    `apps/v4/registry/styles/style-${s}.css`,
    `styles/style-${s}.css`,
  ]),
  ["packages/shadcn/src/tailwind.css", "tailwind.css"],
  ["LICENSE.md", "LICENSE.md"],
]

const out = new URL("../shadcn/", import.meta.url)
await mkdir(new URL("styles/", out), { recursive: true })
for (const [from, to] of FILES) {
  const url = `https://raw.githubusercontent.com/shadcn-ui/ui/${commit}/${from}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url}: ${res.status}`)
  await writeFile(new URL(to, out), await res.text())
  console.log(`shadcn/${to}`)
}
