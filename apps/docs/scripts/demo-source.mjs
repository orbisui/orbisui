/**
 * Copies the source of every docs demo into lib/demo-source.json, so each <Preview name="…" />
 * can show its code, the way ui-sdk's docs do. For each demo it keeps the function, the local
 * helpers it uses (followed transitively) and only the imports those need.
 *
 *   pnpm --filter docs demo-source   (also runs before `dev` and `build`)
 */
import { readFile, writeFile } from "node:fs/promises"
import ts from "typescript"

const dir = new URL("../components/demos/", import.meta.url)
const index = await readFile(new URL("index.ts", dir), "utf8")

// `import * as button from "./button"` → button: ./button.tsx
const modules = Object.fromEntries(
  [...index.matchAll(/import \* as (\w+) from "\.\/([\w-]+)"/g)].map(([, alias, file]) => [
    alias,
    `${file}.tsx`,
  ]),
)
// `ButtonDemo: button.ButtonDemo,` or `DialogDemo: () => dialog.DialogDemo({}),`
const entries = [...index.matchAll(/^\s+(\w+): (?:\(\) => )?(\w+)\.(\w+)/gm)].map(
  ([, key, alias, fn]) => ({ key, file: modules[alias], fn }),
)

const parsed = new Map()
async function parse(file) {
  if (!parsed.has(file)) {
    const text = await readFile(new URL(file, dir), "utf8")
    const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
    const decls = new Map()
    const imports = []
    for (const st of sf.statements) {
      if (ts.isImportDeclaration(st)) imports.push(st)
      else if (ts.isFunctionDeclaration(st) && st.name) decls.set(st.name.text, st)
      else if (ts.isVariableStatement(st)) {
        for (const d of st.declarationList.declarations) {
          if (ts.isIdentifier(d.name)) decls.set(d.name.text, st)
        }
      } else if ((ts.isTypeAliasDeclaration(st) || ts.isInterfaceDeclaration(st)) && st.name) {
        decls.set(st.name.text, st)
      }
    }
    parsed.set(file, { sf, decls, imports })
  }
  return parsed.get(file)
}

function identifiers(node, out = new Set()) {
  if (ts.isIdentifier(node)) out.add(node.text)
  ts.forEachChild(node, (c) => {
    identifiers(c, out)
  })
  return out
}

const strip = (s) => s.replace(/^export /, "")

const out = {}
const missing = []
for (const { key, file, fn } of entries) {
  const { sf, decls, imports } = await parse(file)
  const root = decls.get(fn)
  if (!root) {
    missing.push(key)
    continue
  }
  // Follow local helpers from the demo, in source order.
  const used = new Set([root])
  const queue = [root]
  const names = new Set()
  while (queue.length) {
    for (const id of identifiers(queue.pop())) {
      names.add(id)
      const d = decls.get(id)
      if (d && !used.has(d)) {
        used.add(d)
        queue.push(d)
      }
    }
  }
  const importLines = imports
    .map((imp) => {
      const from = imp.moduleSpecifier.getText(sf)
      const clause = imp.importClause
      if (!clause) return null
      const isType = clause.isTypeOnly ? "type " : ""
      const parts = []
      if (clause.name && names.has(clause.name.text)) parts.push(clause.name.text)
      const nb = clause.namedBindings
      if (nb && ts.isNamespaceImport(nb) && names.has(nb.name.text)) {
        parts.push(`* as ${nb.name.text}`)
      } else if (nb && ts.isNamedImports(nb)) {
        const named = nb.elements.filter((e) => names.has(e.name.text)).map((e) => e.getText(sf))
        if (named.length) parts.push(`{ ${named.join(", ")} }`)
      }
      return parts.length ? `import ${isType}${parts.join(", ")} from ${from}` : null
    })
    .filter(Boolean)

  const body = [...used]
    .sort((a, b) => a.pos - b.pos)
    .map((d) => (d === root ? d.getText(sf) : strip(d.getText(sf))))
  out[key] = `${importLines.join("\n")}\n\n${body.join("\n\n")}\n`
}

await writeFile(
  new URL("../lib/demo-source.json", import.meta.url),
  `${JSON.stringify(out, null, 2)}\n`,
)
console.log(
  `demo-source.json: ${Object.keys(out).length} demos${missing.length ? ` · missing: ${missing.join(", ")}` : ""}`,
)
