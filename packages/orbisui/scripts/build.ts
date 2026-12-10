/**
 * Builds the `orbisui` package.
 *
 *   shadcn/          shadcn/ui's own files, vendored: its 8 styles and its Tailwind variants
 *   src/parts.js     which UI SDK part or OrbisUI class gets which shadcn/ui classes
 *   src/themes/      shadcn/ui's base colors (base/) and accent themes (accent/), light and dark
 *   src/tokens/      --radius and the UI SDK --ui-* bridge
 *   src/base/        shadcn/ui's global base styles + rules every UI SDK part needs
 *   src/primitives/  UI SDK plumbing shared by several parts (default icons)
 *   src/components/  per UI SDK component: what shadcn/ui has no class for (layout UI SDK needs,
 *                    components shadcn/ui doesn't have)
 *   src/elements/    class-based elements that need more than shadcn/ui's classes (spinner)
 *
 * For every style, src/parts.js is compiled with Tailwind against that style's file
 * (scripts/compile/shadcn.ts). The hand-written CSS is the same for every style.
 *
 * Any hand-written file may declare top-level @keyframes; they ship with their file's component.
 *
 * Writes:
 *   dist/index.js, shared.js   the Tailwind CSS v4 plugin (`orbisui`)
 *   dist/data.js               the rules and tokens they emit
 *   dist/metadata.json         components, slots, classes, themes, styles
 */
import { copyFile, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises"
import { basename, join } from "node:path"
import postcss, { type AtRule, type ChildNode, type Root, type Rule } from "postcss"
import postcssJs from "postcss-js"
import parts from "../src/parts.js"
import { componentOfSelector, componentOfSlot, ELEMENTS } from "../src/plugin/shared.js"
import { type CompiledRule, compileStyle } from "./compile/shadcn.ts"

/** Tailwind's own shadows, used when an app imports no Tailwind theme. */
const SHADOWS = {
  xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  sm: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
}

const pkg = new URL("..", import.meta.url).pathname
const src = join(pkg, "src")
const dist = join(pkg, "dist")

type Obj = Record<string, unknown>
type SlotRule = { selectors: string[]; node: Rule }
type ClassRule = { selector: string; node: Rule }

async function cssFiles(dir: string) {
  const names = (await readdir(join(src, dir))).filter((f) => f.endsWith(".css")).sort()
  return Promise.all(
    names.map(async (f) => ({
      name: basename(f, ".css"),
      root: postcss.parse(await readFile(join(src, dir, f), "utf8"), { from: join(src, dir, f) }),
    })),
  )
}

function stripComments(root: Root) {
  root.walkComments((c) => {
    c.remove()
  })
  return root
}

const toObj = (nodes: ChildNode[]): Obj => {
  const r = postcss.root()
  for (const n of nodes) r.append(n.clone())
  return postcssJs.objectify(r) as Obj
}

/** `@define-theme name { --vars }` blocks, by name. */
function definedThemes(files: { name: string; root: Root }[]) {
  const out: Record<string, Obj> = {}
  for (const { root } of files) {
    root.walkAtRules("define-theme", (at: AtRule) => {
      const vars: Obj = {}
      at.each((n) => {
        if (n.type === "decl") vars[n.prop] = n.value
      })
      out[at.params.trim()] = vars
    })
  }
  return out
}

/** { zinc: { light, dark } } from `@define-theme zinc` and `@define-theme zinc-dark`. */
function pairs(themes: Record<string, Obj>) {
  const out: Record<string, { light: Obj; dark: Obj }> = {}
  for (const name of Object.keys(themes).filter((n) => !n.endsWith("-dark"))) {
    if (!themes[`${name}-dark`]) throw new Error(`theme "${name}" has no "${name}-dark"`)
    out[name] = { light: themes[name], dark: themes[`${name}-dark`] }
  }
  return out
}

/** Pulls top-level @keyframes out of a file, so its rules can be checked on their own. */
function takeKeyframes(root: Root): Obj {
  const frames = postcss.root()
  root.each((n) => {
    if (n.type === "atrule" && n.name === "keyframes") {
      frames.append(n.clone())
      n.remove()
    }
  })
  return frames.nodes.length ? (postcssJs.objectify(frames) as Obj) : {}
}

/**
 * `[data-slot="x"]::before` -> `:where([data-slot="x"])::before`. Hand-written slot rules get no
 * specificity, like the compiled shadcn/ui rules, so the order they're emitted in decides.
 */
function zeroSpecificity(selector: string) {
  let depth = 0
  for (let i = 0; i < selector.length; i++) {
    const ch = selector[i]
    if (ch === "(" || ch === "[") depth++
    else if (ch === ")" || ch === "]") depth--
    else if (depth === 0 && ch === ":" && selector[i + 1] === ":")
      return `:where(${selector.slice(0, i)})${selector.slice(i)}`
  }
  return `:where(${selector})`
}

const isClassRule = (sel: string) => sel.startsWith(":where(.")
const classesIn = (sel: string) =>
  [...sel.matchAll(/(?:\.|\[class~=")(-?[_a-zA-Z][\w-]*)/g)].map((m) => m[1])
const slotsIn = (sel: string) =>
  [...sel.matchAll(/\[data-slot=["']?([a-z0-9-]+)["']?\]/g)].map((m) => m[1])

/** Classes OrbisUI owns, as written in variant-class targets and hand-written class rules. */
const ownClassOf = (target: string) => /^\.([a-z][\w-]*)/.exec(target)?.[1]

async function main() {
  await rm(dist, { recursive: true, force: true })
  await mkdir(dist, { recursive: true })

  const [
    tokenFiles,
    baseColorFiles,
    accentFiles,
    baseFiles,
    primitiveFiles,
    componentFiles,
    elementFiles,
  ] = await Promise.all(
    ["tokens", "themes/base", "themes/accent", "base", "primitives", "components", "elements"].map(
      cssFiles,
    ),
  )
  for (const f of [
    ...tokenFiles,
    ...baseFiles,
    ...primitiveFiles,
    ...componentFiles,
    ...elementFiles,
  ]) {
    stripComments(f.root)
    // Source CSS names Tailwind's radius and shadow scales as variables. Emitted as theme(),
    // so Tailwind fills in whatever the app's `rounded-md` or `shadow-sm` resolve to.
    f.root.walkDecls((d) => {
      d.value = d.value
        .replace(/var\(--radius-(sm|md|lg|xl|2xl|3xl|4xl)\)/g, "theme(borderRadius.$1)")
        .replace(
          /var\(--shadow-(xs|sm|md|lg)\)/g,
          (_, k: keyof typeof SHADOWS) => `theme(boxShadow.${k}, ${SHADOWS[k]})`,
        )
    })
  }

  // @keyframes, by the component or element that ships them ("*" = shared).
  const keyframes: Record<string, Obj> = {}
  const addFrames = (owner: string, frames: Obj) => {
    if (Object.keys(frames).length) keyframes[owner] = { ...keyframes[owner], ...frames }
  }
  for (const f of primitiveFiles) addFrames("*", takeKeyframes(f.root))
  for (const f of [...componentFiles, ...elementFiles]) addFrames(f.name, takeKeyframes(f.root))

  const baseColors = pairs(definedThemes(baseColorFiles))
  const accents = pairs(definedThemes(accentFiles))
  if (!baseColors.neutral) throw new Error("src/themes/base/neutral.css (the default) is missing")

  const fileRoot = (name: string) => {
    const file = tokenFiles.find((f) => f.name === name)
    if (!file) throw new Error(`src/tokens/${name}.css is missing`)
    return file.root
  }
  const base = postcss.root()
  for (const f of baseFiles) base.append(f.root.nodes.map((n) => n.clone()))

  // Hand-written slot rules: shared primitives first, then each component's own.
  const slotRules: SlotRule[] = []
  const classRules: Record<string, ClassRule[]> = {}
  for (const f of primitiveFiles) {
    for (const node of f.root.nodes) {
      if (node.type !== "rule") throw new Error(`primitives/${f.name}.css: only rules allowed`)
      slotRules.push({ selectors: node.selectors.map(zeroSpecificity), node })
    }
  }
  for (const f of componentFiles) {
    if (!componentOfSlot(f.name))
      throw new Error(`components/${f.name}.css is not a UI SDK component name`)
    for (const node of f.root.nodes) {
      if (node.type !== "rule") throw new Error(`components/${f.name}.css: only rules allowed`)
      if (node.selectors.every(isClassRule)) {
        classRules[f.name] ??= []
        for (const selector of node.selectors) classRules[f.name].push({ selector, node })
      } else if (node.selectors.some(isClassRule)) {
        throw new Error(
          `components/${f.name}.css: don't mix class and slot selectors: ${node.selector}`,
        )
      } else {
        slotRules.push({ selectors: node.selectors.map(zeroSpecificity), node })
      }
    }
  }
  for (const f of elementFiles) {
    if (!ELEMENTS.includes(f.name))
      throw new Error(`elements/${f.name}.css is not listed in ELEMENTS (src/plugin/shared.js)`)
    for (const node of f.root.nodes) {
      if (node.type !== "rule" || !node.selectors.every(isClassRule))
        throw new Error(`elements/${f.name}.css: only :where(.class) rules allowed`)
      classRules[f.name] ??= []
      for (const selector of node.selectors) classRules[f.name].push({ selector, node })
    }
  }

  // Every component and element a rule touches counts as styled.
  for (const p of parts) {
    if (!componentOfSlot(p.c) && !ELEMENTS.includes(p.c))
      throw new Error(`src/parts.js: "${p.c}" is not a UI SDK component or an element`)
  }
  const elements = [
    ...new Set([
      ...ELEMENTS.filter((e) => parts.some((p) => p.c === e)),
      ...elementFiles.map((f) => f.name),
    ]),
  ].sort()
  const styled = new Set([
    ...componentFiles.map((f) => f.name),
    ...parts.map((p) => p.c).filter((c) => !ELEMENTS.includes(c)),
  ])
  for (const r of slotRules)
    for (const s of r.selectors) {
      const c = componentOfSelector(s)
      if (c !== "*") styled.add(c)
    }
  const allComponents = [...styled].sort()

  const colors = Object.keys(baseColors.neutral.light)
    .filter((k) => k.startsWith("--"))
    .map((k) => k.slice(2))

  // shadcn/ui's styles, compiled onto the parts ----------------------------------------------
  const styleNames = (await readdir(join(pkg, "shadcn/styles")))
    .map((f) => /^style-([a-z]+)\.css$/.exec(f)?.[1])
    .filter((s): s is string => Boolean(s))
    .sort((a, b) => (a === "vega" ? -1 : b === "vega" ? 1 : a.localeCompare(b)))
  if (styleNames[0] !== "vega")
    throw new Error("shadcn/styles/style-vega.css (the default) is missing")

  const styles: Record<string, CompiledRule[]> = {}
  const properties: Obj = {}
  const compiledTokens: Obj = {}
  for (const name of styleNames) {
    const compiled = await compileStyle(name, parts, colors)
    if (compiled.dropped.length)
      console.warn(
        `orbisui: ${name}: skipped ${compiled.dropped.length} classes: ${compiled.dropped.join(" ")}`,
      )
    styles[name] = compiled.rules
    Object.assign(properties, compiled.properties)
    Object.assign(compiledTokens, compiled.tokens)
    addFrames("*", compiled.keyframes)
  }

  const tokens = toObj(fileRoot("tokens").nodes)
  const tokenSelector = Object.keys(tokens)[0]
  tokens[tokenSelector] = { ...(tokens[tokenSelector] as Obj), ...compiledTokens }

  const ownClasses = new Set<string>()
  for (const p of parts) {
    const own = ownClassOf(p.s)
    if (own) ownClasses.add(own)
    for (const m of p.s.matchAll(/\.([a-z][\w-]*)/g)) ownClasses.add(m[1])
  }
  for (const rules of Object.values(classRules))
    for (const r of rules) for (const c of classesIn(r.selector)) ownClasses.add(c)

  // --- Tailwind plugin data -------------------------------------------------
  const data = {
    components: allComponents,
    elements,
    keyframes,
    properties,
    colors,
    classes: [...ownClasses].sort(),
    tokens,
    bridge: toObj(fileRoot("bridge").nodes),
    base: toObj(base.nodes),
    baseColors,
    accents,
    styles,
    slotRules: slotRules.map((r) => ({ selectors: r.selectors, body: toObj(r.node.nodes) })),
    classRules: Object.fromEntries(
      Object.entries(classRules).map(([c, rules]) => [
        c,
        rules.map((r) => ({ selector: r.selector, body: toObj(r.node.nodes) })),
      ]),
    ),
  }
  await writeFile(
    join(dist, "data.js"),
    `// Generated by scripts/build.ts. Do not edit.\nexport default ${JSON.stringify(data)}\n`,
  )
  for (const f of ["index.js", "shared.js"]) {
    await copyFile(join(src, "plugin", f), join(dist, f))
  }

  // --- Metadata --------------------------------------------------------------
  const vega = styles.vega
  const metadata = {
    components: Object.fromEntries(
      allComponents.map((c) => {
        // Every slot of this component that gets a style, whichever entry styles it: a dialog's
        // trigger is styled as a button, a select's label as a label.
        const slots = new Set<string>()
        for (const r of slotRules)
          for (const s of r.selectors)
            for (const slot of slotsIn(s)) if (componentOfSlot(slot) === c) slots.add(slot)
        for (const r of vega)
          for (const slot of slotsIn(r.selector)) if (componentOfSlot(slot) === c) slots.add(slot)
        const classes = new Set<string>()
        for (const p of parts)
          if (p.c === c) {
            const own = ownClassOf(p.s)
            if (own && /^\.[a-z][\w-]*(:not\(|$)/.test(p.s)) classes.add(own)
          }
        for (const r of classRules[c] ?? [])
          for (const cls of classesIn(r.selector)) classes.add(cls)
        return [c, { slots: [...slots].sort(), classes: [...classes] }]
      }),
    ),
    elements: Object.fromEntries(
      elements.map((x) => {
        const classes = new Set<string>()
        for (const p of parts)
          if (p.c === x) {
            const own = ownClassOf(p.s)
            if (own) classes.add(own)
          }
        for (const r of classRules[x] ?? [])
          for (const cls of classesIn(r.selector)) classes.add(cls)
        return [x, { classes: [...classes] }]
      }),
    ),
    baseColors: Object.keys(baseColors),
    themes: Object.keys(accents),
    styles: styleNames,
    tokens: [...new Set([...colors.map((c) => `--${c}`), "--radius"])],
  }
  await writeFile(join(dist, "metadata.json"), `${JSON.stringify(metadata, null, 2)}\n`)

  console.log(
    `orbisui: ${allComponents.length} components · ${elements.length} elements · ${Object.keys(baseColors).length} base colors · ${Object.keys(accents).length} themes · ${styleNames.length} styles`,
  )
}

await main()
