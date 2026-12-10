import { readdir, readFile } from "node:fs/promises"
import { brotliCompressSync } from "node:zlib"
import { compile } from "@tailwindcss/node"
import { afterEach, describe, expect, it, vi } from "vitest"
import { UI_SDK_COMPONENTS } from "../src/plugin/shared.js"

const dist = new URL("../dist/", import.meta.url).pathname

async function build(options = "", candidates: string[] = [], extra = "") {
  const css = `@layer ui-sdk;\n@import "tailwindcss";\n@plugin "./index.js"${options ? ` {\n${options}\n}` : ""};\n${extra}`
  const compiler = await compile(css, { base: dist, onDependency() {} })
  return compiler.build(candidates)
}

/** The name of the innermost `@layer <name> {` block still open at `needle`. */
function layerOf(css: string, needle: string) {
  const stack: (string | null)[] = []
  const end = css.indexOf(needle)
  for (let i = 0; i < end; i++) {
    if (css[i] === "{")
      stack.push(/@layer ([a-z-]+) $/.exec(css.slice(Math.max(0, i - 40), i))?.[1] ?? null)
    else if (css[i] === "}") stack.pop()
  }
  return stack.filter(Boolean).at(-1)
}

/** The declarations of every rule whose selector is exactly `selector`, joined. */
function ruleBody(css: string, selector: string) {
  const bodies: string[] = []
  for (let at = css.indexOf(`${selector} {`); at >= 0; at = css.indexOf(`${selector} {`, at + 1)) {
    if (/[\w\])-]$/.test(css.slice(0, at))) continue
    bodies.push(css.slice(at, css.indexOf("}", at)))
  }
  return bodies.join("\n")
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe("parts", () => {
  it("styles UI SDK's parts with no classes, in the base layer", async () => {
    const css = await build()
    for (const slot of ["button", "dialog-content", "input", "select-trigger", "tabs-tab"])
      expect(css).toContain(`[data-slot="${slot}"]`)
    expect(layerOf(css, '[data-slot="dialog-content"]')).toBe("base")
  })

  it("keeps UI SDK's layer first so its runtime reset can't win", async () => {
    const css = await build()
    expect(css.indexOf("@layer ui-sdk;")).toBeLessThan(
      css.indexOf("@layer theme, base, components, utilities;"),
    )
  })

  it("gives every part rule one class of specificity: above preflight, below utilities", async () => {
    const css = await build()
    const selectors = [...css.matchAll(/\n {4}([^\n@{}][^\n{]*) \{/g)].map((m) => m[1])
    const slotRules = selectors.filter((s) => s.includes("[data-slot=") && !s.startsWith("&"))
    expect(slotRules.length).toBeGreaterThan(50)
    // Nested selectors (with &) inherit the lift from their parent rule.
    for (const s of slotRules)
      for (const part of s.split(/,(?![^(]*\))/).filter((p) => !p.includes("&"))) {
        // Written inside :where(), then lifted by exactly :is(*,._), before any pseudo-element.
        expect(part.trim(), s).toMatch(/^(:where\(|:is\(|\*|[a-z]+[:[]|label|::)/)
        expect(part, s).toMatch(/:is\(\*,\._\)(::[\w-]+(\([^)]*\))?)?$|:is\(\*,\._\):/)
      }
  })

  it("compiles shadcn/ui's vega button onto UI SDK's button", async () => {
    const css = await build()
    // cn-button-variant-default: bg-primary text-primary-foreground, hover:bg-primary/80.
    expect(css).toMatch(/background-color: var\(--primary\);\s*color: var\(--primary-foreground\)/)
    expect(css).toContain("color-mix(in oklab, var(--primary) 80%, transparent)")
  })

  it("draws UI SDK's built-in icons from --ui-icon-* values", async () => {
    const css = await build()
    expect(css).toMatch(/--ui-icon-check: url\("data:image\/svg\+xml/)
    expect(css).toContain(':where([data-slot="checkbox-indicator"]:empty):is(*,._)::before')
  })
})

describe("variant classes", () => {
  it("are emitted only when used, at zero specificity, in the utilities layer", async () => {
    const none = await build()
    expect(none).not.toContain(":where(.btn-outline)")

    const used = await build("", ["btn-outline", "btn-destructive", "md:btn-lg"])
    expect(used).toContain(":where(.btn-outline)")
    expect(used).toContain(":where(.btn-destructive)")
    expect(used).toMatch(/@media \(width >= 48rem\) \{\s*:where\(\.md\\:btn-lg\)/)
    expect(used).not.toContain(":where(.btn-ghost)")
    expect(layerOf(used, ":where(.btn-outline)")).toBe("utilities")
  })

  it("take Tailwind's variants", async () => {
    const css = await build("", ["hover:btn-secondary", "dark:btn-outline"])
    expect(css).toContain(":where(.hover\\:btn-secondary:hover)")
    expect(css).toContain(":where(.dark\\:btn-outline:is(.dark *))")
  })

  it("are shadcn/ui's variants and sizes, and nothing else", async () => {
    const removed = [
      "btn-soft",
      "btn-dash",
      "btn-accent",
      "btn-primary",
      "btn-xl",
      "btn-md",
      "btn-circle",
      "btn-square",
      "btn-wide",
      "btn-block",
      "dialog-lg",
      "input-filled",
      "input-sm",
      "card-body",
      "card-ghost",
      "badge-sm",
      "checkbox-primary",
      "progress-lg",
      "tabs-boxed",
      "accordion-bordered",
      "separator-dashed",
      "table-zebra",
      "skeleton-circle",
      "spinner-lg",
    ]
    const css = await build("", removed)
    for (const c of removed) expect(css, c).not.toContain(`.${c}`)
  })

  it("keep the part's focus ring when a variant sets a border", async () => {
    const css = await build("", ["btn-outline"])
    expect(css).toMatch(/:where\(\.btn-outline\):focus-visible \{[^}]*border-color: var\(--ring\)/)
  })

  it("map UI SDK's data-variant solid and destructive", async () => {
    const css = await build()
    expect(css).toContain('[data-variant="destructive"]')
    expect(css).toContain('[data-variant="solid"]')
  })
})

describe("elements", () => {
  it("ship only when their classes are used", async () => {
    const none = await build()
    expect(none).not.toContain(":where(.card)")
    const css = await build("", ["card", "card-content", "badge", "badge-secondary", "table-row"])
    for (const c of ["card", "card-content", "badge", "badge-secondary", "table-row"])
      expect(css, c).toContain(`:where(.${c})`)
    expect(layerOf(css, ":where(.card)")).toBe("utilities")
  })

  it("take shadcn/ui's default variant when no variant class is set", async () => {
    const css = await build("", ["badge"])
    // Other classes are written [class~=…], so Tailwind files the rule under .badge only.
    expect(css).toContain(':where(.badge):not([class~="badge-secondary"]')
  })

  it("rename with prefix, in selectors that point at other classes too", async () => {
    const css = await build("prefix: ui-;", ["ui-card", "ui-card-header", "ui-btn-sm", "card"])
    expect(css).toContain(":where(.ui-card)")
    expect(css).toContain(":where(.ui-btn-sm)")
    expect(css).not.toContain(":where(.card)")
    expect(css).toContain('[class~="ui-card-action"]')
    expect(css).not.toContain('[class~="card-action"]')
  })
})

describe("include and exclude", () => {
  it("prune components, shared rules included", async () => {
    const css = await build("include: button;")
    expect(css).toContain('[data-slot="button"]')
    expect(css).not.toContain('[data-slot="dialog-backdrop"]')
    expect(css).not.toContain('[data-slot="tabs-tab"]')

    const without = await build("exclude: toast;")
    expect(without).not.toContain('[data-slot="toast"]')
    expect(without).toContain('[data-slot="dialog-content"]')
  })

  it("bring along the components another one is built from", async () => {
    const css = await build("include: date-picker;")
    expect(css).toContain('[data-slot="calendar-day"]')
    // A dialog's trigger and close are buttons, drawn by the button's rules.
    expect(await build("include: dialog;")).toContain('[data-slot="dialog-trigger"]')
  })

  it("apply to elements", async () => {
    const css = await build("exclude: card;", ["card", "badge"])
    expect(css).not.toContain(":where(.card)")
    expect(css).toContain(":where(.badge)")
  })

  it("emit a component's keyframes only with it", async () => {
    expect(await build("include: progress;")).toContain("@keyframes orbisui-progress-sweep")
    expect(await build("include: button;")).not.toContain("@keyframes orbisui-progress-sweep")
  })
})

describe("themes", () => {
  it("put the base color on :root and its dark values on .dark, as shadcn/ui does", async () => {
    const css = await build()
    expect(ruleBody(css, ":root, :host")).toContain("--primary: oklch(0.205 0 0)")
    expect(ruleBody(css, ".dark")).toContain("--primary: oklch(0.922 0 0)")
    expect(css).not.toContain("prefers-color-scheme")
    expect(css).not.toContain("data-theme")
    expect(css).not.toContain("color-scheme")
  })

  it("make dark: follow the .dark class", async () => {
    const css = await build("", ["dark:bg-primary"])
    expect(css).toMatch(
      /:where\(\.dark\\:bg-primary\):is\(\.dark \*\)|\.dark\\:bg-primary:is\(\.dark \*\)/,
    )
  })

  it("take a base color and a theme on top, light and dark", async () => {
    const css = await build("baseColor: zinc;\ntheme: blue;")
    const light = ruleBody(css, ":root, :host")
    const dark = ruleBody(css, ".dark")
    expect(light).toContain("--background: oklch(1 0 0)")
    expect(light).toContain("--primary: oklch(0.488 0.243 264.376)")
    expect(light).toMatch(/--muted-foreground: oklch\(0\.552 0\.016 285\.938\)/)
    expect(dark).toContain("--primary: oklch(0.424 0.199 265.638)")
  })

  it("warn and fall back on unknown names", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
    const css = await build("style: nope;\nbaseColor: nope;\ntheme: nope;")
    expect(warn).toHaveBeenCalledTimes(3)
    expect(ruleBody(css, ":root, :host")).toContain("--primary: oklch(0.205 0 0)")
  })

  it("warn about removed options", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
    await build("themes: all;\nroot: #app;")
    expect(warn.mock.calls.map((c) => String(c[0])).join(" ")).toMatch(/"themes".*"root"/)
  })

  it("define only shadcn/ui's tokens", async () => {
    const css = await build()
    expect(css).not.toMatch(/--(success|warning|info|destructive-foreground)\b/)
    expect(css).not.toMatch(/--style-|--btn-|--field-|--choice-/)
  })

  it("let the app change a token with plain CSS, as shadcn/ui themes do", async () => {
    const css = await build("", [], ":root { --primary: red; }")
    expect(css).toMatch(/:root \{\s*--primary: red;/)
  })
})

describe("styles", () => {
  it("apply vega by default, and each of shadcn/ui's 8 styles on request", async () => {
    const vega = await build()
    const seen = new Set<string>()
    for (const style of ["vega", "nova", "maia", "lyra", "mira", "luma", "sera", "rhea"]) {
      const css = style === "vega" ? vega : await build(`style: ${style};`)
      expect(css, style).toContain('[data-slot="button"]')
      seen.add(css)
    }
    expect(seen.size).toBe(8)
  })
})

describe("Tailwind theme", () => {
  it("exposes theme colors and radii as utilities", async () => {
    const css = await build("", ["bg-primary", "text-muted-foreground", "rounded-lg"])
    expect(css).toMatch(/\.bg-primary \{\s*background-color: var\(--primary\)/)
    expect(css).toMatch(/\.rounded-lg \{\s*border-radius: var\(--radius\)/)
  })

  it("derives the radius scale from --radius, as shadcn/ui does", async () => {
    const css = await build("", ["rounded-md"])
    expect(css).toContain("--radius: 0.625rem")
    expect(css).toMatch(/--radius-md: calc\(var\(--radius\) \* 0\.8\)/)
  })

  it("applies shadcn/ui's global base styles", async () => {
    const css = await build()
    expect(css).toMatch(/\* \{\s*border-color: var\(--border\)/)
    expect(css).toMatch(
      /body \{\s*background-color: var\(--background\);\s*color: var\(--foreground\)/,
    )
  })
})

describe("package", () => {
  it("ships only the Tailwind plugin and metadata, with no standalone stylesheet", async () => {
    const files = (await readdir(dist)).sort()
    expect(files).toEqual(["data.js", "index.js", "metadata.json", "shared.js"])
  })

  it("lists slots, classes, base colors, themes and styles in metadata.json", async () => {
    const meta = JSON.parse(await readFile(`${dist}metadata.json`, "utf8"))
    expect(meta.components.dialog.slots).toEqual(
      expect.arrayContaining(["dialog-backdrop", "dialog-content", "dialog-title"]),
    )
    expect(meta.components.button.classes).toEqual(
      expect.arrayContaining(["btn-outline", "btn-icon-sm"]),
    )
    expect(meta.elements.card.classes).toEqual(
      expect.arrayContaining(["card", "card-header", "card-content", "card-action"]),
    )
    expect(meta.baseColors).toEqual(
      expect.arrayContaining(["neutral", "zinc", "stone", "mauve", "olive", "mist", "taupe"]),
    )
    expect(meta.themes).toHaveLength(17)
    expect(meta.styles).toHaveLength(8)
    // Every UI SDK component but preferences, which renders no parts of its own.
    expect(Object.keys(meta.components).sort()).toEqual(
      UI_SDK_COMPONENTS.filter((c) => c !== "preferences"),
    )
  })
})

/**
 * Size budgets, measured on what the plugin emits through Tailwind (Tailwind's own preflight
 * and theme left out), brotli-compressed, in the default style.
 */
describe("size", () => {
  const brotliKb = (css: string) => brotliCompressSync(css).length / 1024

  async function emitted(options: string, candidates: string[]) {
    const css = `@layer ui-sdk;\n@layer theme, base, components, utilities;\n@plugin "./index.js"${options ? ` {\n${options}\n}` : ""};\n@tailwind utilities;`
    const compiler = await compile(css, { base: dist, onDependency() {} })
    return compiler.build(candidates)
  }

  async function classesOf(...names: string[]) {
    const meta = JSON.parse(await readFile(`${dist}metadata.json`, "utf8"))
    const all = { ...meta.components, ...meta.elements }
    return names.flatMap((n) => all[n].classes as string[])
  }

  it("stays under 20 kB for every component, element and variant class", async () => {
    const meta = JSON.parse(await readFile(`${dist}metadata.json`, "utf8"))
    const every = await classesOf(...Object.keys(meta.components), ...Object.keys(meta.elements))
    expect(brotliKb(await emitted("", every))).toBeLessThan(20)
  })

  it.each([
    ["button", 4.5],
    ["select", 5],
    ["checkbox", 3.5],
  ])("stays small with include: %s, tokens and themes included", async (name, limit) => {
    const css = await emitted(`include: ${name};`, await classesOf(name))
    expect(brotliKb(css)).toBeLessThan(limit)
  })
})
