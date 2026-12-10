/**
 * Compiles shadcn/ui's styles onto UI SDK's parts.
 *
 * shadcn/ui keeps each style in one file of `.cn-<part> { @apply ... }` rules (shadcn/styles/), and
 * its UI SDK components put those cn-* classes, plus a few layout classes, on UI SDK's parts.
 * src/parts.js lists the same pairing for OrbisUI: which UI SDK slot or OrbisUI class gets which
 * classes. For each style this file swaps every cn-* class for that style's utilities, compiles
 * the lot with Tailwind and hands back plain CSS rules the plugin can emit.
 */
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { compile } from "@tailwindcss/node"
import postcss, { type AtRule, type ChildNode, type Rule } from "postcss"
import postcssJs from "postcss-js"

export type Part = {
  /** The component or element the rule belongs to, for `include` / `exclude`. */
  c: string
  /** A single class (`.btn-outline`): a variant class, tree-shaken by Tailwind. Anything else: a base rule. */
  s: string
  /** shadcn/ui's classes for the part, cn-* hooks included. */
  cls: string
}

type Obj = Record<string, unknown>
export type CompiledRule = { c: string; selector: string; body: Obj; utility: boolean }
export type CompiledStyle = {
  rules: CompiledRule[]
  keyframes: Obj
  properties: Obj
  tokens: Obj
  dropped: string[]
}

const pkg = new URL("../..", import.meta.url).pathname

/** `.cn-button` -> its utilities, for one style. */
export function readStyle(name: string) {
  const css = readFileSync(join(pkg, "shadcn/styles", `style-${name}.css`), "utf8")
  const map = new Map<string, string[]>()
  for (const m of css.matchAll(/^\s*\.(cn-[a-z0-9-]+)\s*\{\s*@apply ([^;]+);\s*\}/gm)) {
    map.set(m[1], m[2].trim().split(/\s+/))
  }
  return map
}

/** Classes that carry meaning only in shadcn/ui's own setup, not in a stylesheet. */
const IGNORED_HOOKS = new Set([
  "cn-menu-translucent",
  "cn-menu-target",
  "cn-font-heading",
  "cn-rtl-flip",
])

/** `.btn-outline` or `.badge:not(.badge-outline, …)`: a class Tailwind can tree-shake. */
const utilityClass = (s: string) => /^\.([a-z][\w-]*)(:not\([^()]*\))?$/.exec(s)?.[1] ?? null

/**
 * Splits a part's classes into layout utilities, the style's utilities and group/peer names.
 *
 * `cn-button@state` brings in only cn-button's stateful utilities (focus, aria-invalid, ...).
 * Variant classes use it: they live in Tailwind's utilities layer, above the slot rules in
 * base, so without them `.btn-outline`'s border would beat the button's focus border, which
 * shadcn/ui lets win.
 */
function expand(cls: string, style: Map<string, string[]>) {
  const layout: string[] = []
  const styled: string[] = []
  const overrides: string[] = []
  const markers: string[] = []
  for (const t of cls.split(/\s+/).filter(Boolean)) {
    if (/^(group|peer)(\/[\w-]+)?$/.test(t)) markers.push(t)
    // `+p-3`: wins over the style, as a className passed to shadcn/ui's component does.
    else if (t.startsWith("+")) overrides.push(t.slice(1))
    else if (t.endsWith("@state")) {
      const stateful = (style.get(t.slice(0, -"@state".length)) ?? []).filter(
        (u) => u.includes(":") && !/^[[*]/.test(u),
      )
      layout.push(...stateful)
    } else if (/^(?:[\w-]+:)*cn-/.test(t)) {
      // `after:cn-x`: cn-x's utilities, each under the same variants.
      const hook = t.slice(t.lastIndexOf(":") + 1)
      const variants = t.slice(0, t.length - hook.length)
      if (!IGNORED_HOOKS.has(hook)) styled.push(...(style.get(hook) ?? []).map((u) => variants + u))
    } else layout.push(t)
  }
  return { layout, styled, overrides, markers }
}

function header(colors: string[]) {
  const radius = { sm: 0.6, md: 0.8, lg: 1, xl: 1.4, "2xl": 1.8, "3xl": 2.2, "4xl": 2.6 }
  return [
    '@import "tailwindcss/theme.css" theme(inline);',
    '@import "./shadcn/tailwind.css";',
    '@import "./scripts/compile/animate.css";',
    // shadcn/ui's `&:is(.dark *)`, written as an attribute so Tailwind's utility parser doesn't
    // file variant classes under a `dark` utility too.
    '@custom-variant dark (&:is([class~="dark"] *));',
    "@theme inline {",
    ...colors.map((c) => `  --color-${c}: var(--${c});`),
    ...Object.entries(radius).map(([k, n]) =>
      n === 1 ? `  --radius-${k}: var(--radius);` : `  --radius-${k}: calc(var(--radius) * ${n});`,
    ),
    "}",
  ].join("\n")
}

/**
 * shadcn/ui's React components set some attributes UI SDK doesn't, or sets differently. These
 * rewrite the compiled selectors to what UI SDK renders.
 */
const SELECTOR_REWRITES: [RegExp, string, string?][] = [
  // shadcn/ui's drawer says which way it swipes; UI SDK's which side it sits on.
  [/\[data-swipe-direction="?down"?\]/g, '[data-side="bottom"]', "drawer"],
  [/\[data-swipe-direction="?up"?\]/g, '[data-side="top"]', "drawer"],
  [/\[data-swipe-direction="?(left|right)"?\]/g, '[data-side="$1"]', "drawer"],
  [/\[data-swipe-axis="?y"?\]/g, ':is([data-side="top"], [data-side="bottom"])', "drawer"],
  [/\[data-swipe-axis="?x"?\]/g, ':is([data-side="left"], [data-side="right"])', "drawer"],
  // shadcn/ui's components set data-size="default" themselves; UI SDK sets no data-size.
  [/\[data-size="?default"?\]/g, ':not([data-size]:not([data-size="default"]))'],
  // ToggleGroup's spacing defaults to 0 and is set on each item; UI SDK sets none.
  [/\[data-spacing="?0"?\]/g, ':not([data-spacing]:not([data-spacing="0"]))'],
  // A toggle's outline variant, set by attribute or by class.
  [/\[data-variant="?outline"?\]/g, ':is([data-variant="outline"], [class~="toggle-outline"])'],
  // Pressed toggles: Radix's data-state="on" is UI SDK's data-pressed.
  [/\[data-state="?on"?\]/g, "[data-pressed]"],
  // A destructive menu item: data-variant="destructive" in shadcn/ui, data-destructive in ui-sdk.
  [/\[data-variant="?destructive"?\]/g, ':is([data-variant="destructive"], [data-destructive])'],
  // UI SDK sets data-active with no value.
  [/\[data-active="?true"?\]/g, "[data-active]"],
  // InputGroup's control is whatever input sits in the box.
  [/\[data-slot="?input-group-control"?\]/g, ":is(input, textarea, [contenteditable])"],
]

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")

/** Renames the selector keys of nested rules in place (declarations are left alone). */
function walkKeys(body: Obj, rename: (key: string) => string) {
  for (const key of Object.keys(body)) {
    const value = body[key]
    if (value && typeof value === "object" && !Array.isArray(value)) {
      walkKeys(value as Obj, rename)
      const next = key.startsWith("@") ? key : rename(key)
      if (next !== key) {
        // Keep key order: rebuild from here on.
        const entries = Object.entries(body)
        for (const k of Object.keys(body)) delete body[k]
        for (const [k, v] of entries) body[k === key ? next : k] = v
      }
    }
  }
}

export async function compileStyle(
  name: string,
  parts: Part[],
  colors: string[],
): Promise<CompiledStyle> {
  const style = readStyle(name)
  const expanded = parts.map((p) => ({ ...p, ...expand(p.cls, style) }))

  // Who owns each group/peer name: `group/card` -> the card's selector.
  const owners = new Map<string, string[]>()
  for (const p of expanded) {
    for (const m of p.markers) owners.set(m, [...(owners.get(m) ?? []), p.s])
  }

  const dropped = new Set<string>()
  let out = ""
  for (let attempt = 0; ; attempt++) {
    const keep = (list: string[]) => list.filter((t) => !dropped.has(t))
    const body = expanded
      .flatMap((p, i) => {
        const layout = keep(p.layout)
        const styled = keep(p.styled)
        const overrides = keep(p.overrides)
        return [
          layout.length ? `.p${i} { @apply ${layout.join(" ")}; }` : "",
          // A rule of its own after the layout one, so the style wins where they overlap,
          // as `.style-x .cn-*` outranks plain utilities in shadcn/ui.
          styled.length ? `.p${i} { @apply ${styled.join(" ")}; }` : "",
          overrides.length ? `.p${i} { @apply ${overrides.join(" ")}; }` : "",
        ]
      })
      .filter(Boolean)
      .join("\n")
    try {
      const compiler = await compile(`${header(colors)}\n${body}`, { base: pkg, onDependency() {} })
      out = compiler.build([])
      break
    } catch (error) {
      const m = /utility class `([^`]+)`/.exec(String((error as Error).message))
      if (!m || attempt > 500) throw error
      dropped.add(m[1])
    }
  }

  const root = postcss.parse(out)
  const rules: CompiledRule[] = []
  const keyframes: Obj = {}
  const properties: Obj = {}
  const tokens: Obj = {}

  const markerSelector = (marker: string) => `:is(${(owners.get(marker) ?? []).join(", ")})`
  const markerRes = [...owners.keys()]
    .sort((a, b) => b.length - a.length)
    .map(
      (m) => [new RegExp(`\\.${escapeRe(m.replace("/", "\\/"))}(?![\\w\\\\-])`, "g"), m] as const,
    )

  root.walkRules((rule) => {
    for (const [re, marker] of markerRes)
      rule.selector = rule.selector.replace(re, markerSelector(marker))
    const part = /\.p(\d+)(?![\w-])/.exec(rule.selector)
    const c = part ? expanded[Number(part[1])].c : null
    for (const [re, to, only] of SELECTOR_REWRITES)
      if (!only || only === c) rule.selector = rule.selector.replace(re, to)
  })

  // Inside a variant class's rule, any other class (`.card` from a group, `.border-b`) becomes
  // `[class~="…"]`: same match, but Tailwind won't also file the rule under that class.
  const otherClasses = (selector: string, own: string) =>
    selector.replace(/\.(-?[_a-zA-Z][\w-]*)/g, (whole, name) =>
      name === own ? whole : `[class~="${name}"]`,
    )

  const objectify = (node: ChildNode) => {
    const r = postcss.root()
    r.append(node.clone())
    return postcssJs.objectify(r) as Obj
  }

  root.each((node) => {
    if (node.type === "atrule") {
      const at = node as AtRule
      if (at.name === "keyframes") Object.assign(keyframes, objectify(at))
      else if (at.name === "property") Object.assign(properties, objectify(at))
      // Tailwind's `@layer properties { @supports … }` fallback: its contents, emitted in base.
      else if (at.name === "layer" && at.nodes)
        for (const n of at.nodes) Object.assign(properties, objectify(n))
      return
    }
    if (node.type !== "rule") return
    const rule = node as Rule
    const m = /\.p(\d+)(?![\w-])/.exec(rule.selector)
    if (!m) {
      if (/^:root/.test(rule.selector))
        Object.assign(tokens, (objectify(rule) as Obj)[rule.selector])
      return
    }
    const part = expanded[Number(m[1])]
    const own = utilityClass(part.s)
    const utility = own !== null
    const body = (objectify(rule) as Obj)[rule.selector] as Obj
    let selector = rule.selector
    if (own) {
      selector = otherClasses(selector.replace(/\.p\d+(?![\w-])/g, part.s), own).replace(
        new RegExp(`\\.${escapeRe(own)}(?![\\w-])`, "g"),
        `:where(.${own})`,
      )
      // Nested rules can name other classes too.
      walkKeys(body, (k) => otherClasses(k, own))
    } else {
      selector = selector.replace(/\.p\d+(?![\w-])/g, `:where(${part.s})`)
    }
    rules.push({ c: part.c, selector, body, utility })
  })

  return { rules, keyframes, properties, tokens, dropped: [...dropped] }
}
