import plugin from "tailwindcss/plugin"
import data from "./data.js"
import { componentOfSelector, lift, prefixBody, prefixClasses, selectComponents } from "./shared.js"

/** Tailwind radius names and their multiple of --radius, as in shadcn/ui. */
const RADIUS_SCALE = { sm: 0.6, md: 0.8, lg: 1, xl: 1.4, "2xl": 1.8, "3xl": 2.2, "4xl": 2.6 }

/** The option's value if it is one of `choices`, else `fallback` with a warning. */
function pick(value, choices, fallback, what) {
  if (value === undefined || value === null || value === true) return fallback
  const name = String(value).trim()
  if (Object.hasOwn(choices, name)) return name
  console.warn(
    `[orbisui] Unknown ${what} "${name}", using ${fallback}. Choose from: ${Object.keys(choices).join(", ")}.`,
  )
  return fallback
}

/**
 * @plugin "orbisui" {
 *   style: vega;        // shadcn/ui style: vega (default), nova, maia, lyra, mira, luma, sera, rhea
 *   baseColor: neutral; // shadcn/ui base color: neutral (default), zinc, stone, mauve, olive, mist, taupe
 *   theme: blue;        // shadcn/ui theme (accent) on top of the base color; default none
 *   include: button, dialog;
 *   exclude: toast;
 *   prefix: ui-;        // prefixes OrbisUI's classes: ui-btn-sm, ui-card
 * }
 */
const orbisui = plugin.withOptions(
  (options = {}) =>
    ({ addBase, addComponents, addVariant }) => {
      for (const removed of ["themes", "root", "logs"]) {
        if (options[removed] !== undefined)
          console.warn(`[orbisui] The "${removed}" option was removed. See the theming docs.`)
      }
      const prefix = options.prefix ? String(options.prefix) : ""
      const style = pick(options.style, data.styles, "vega", "style")
      const baseColor = pick(options.baseColor, data.baseColors, "neutral", "base color")
      const theme =
        options.theme === undefined || String(options.theme) === "none"
          ? null
          : pick(options.theme, data.accents, null, "theme")
      const components = selectComponents(
        [...data.components, ...data.elements],
        options.include,
        options.exclude,
      )
      const on = new Set(["*", ...components])
      const own = new Set(data.classes)
      const px = (selector) => prefixClasses(selector, prefix, own)
      const body = (b) => (prefix ? prefixBody(b, prefix, own) : b)

      // shadcn/ui's dark mode: the .dark class on an ancestor.
      addVariant("dark", "&:is(.dark *)")

      const colors = data.baseColors[baseColor]
      const accent = theme ? data.accents[theme] : null
      addBase(data.tokens)
      addBase({ ":root, :host": { ...colors.light, ...accent?.light } })
      addBase({ ".dark": { ...colors.dark, ...accent?.dark } })
      addBase(data.bridge)
      addBase(data.base)
      addBase(data.properties)
      for (const [owner, frames] of Object.entries(data.keyframes)) {
        if (on.has(owner)) addBase(frames)
      }

      // What shadcn/ui has no class for: UI SDK's own needs and its extra components.
      // First, so shadcn/ui's rules after them win where both set something.
      for (const rule of data.slotRules) {
        const selectors = rule.selectors.filter((s) => on.has(componentOfSelector(s)))
        if (selectors.length) addBase({ [lift(px(selectors.join(", ")))]: body(rule.body) })
      }
      for (const component of components) {
        for (const rule of data.classRules[component] ?? []) {
          addComponents({ [px(rule.selector)]: body(rule.body) })
        }
      }
      // shadcn/ui's style, compiled onto UI SDK's parts.
      for (const rule of data.styles[style]) {
        if (!on.has(rule.c)) continue
        if (rule.utility) addComponents({ [px(rule.selector)]: body(rule.body) })
        else addBase({ [lift(px(rule.selector))]: body(rule.body) })
      }
    },
  () => ({
    theme: {
      extend: {
        colors: Object.fromEntries(data.colors.map((c) => [c, `var(--${c})`])),
        borderRadius: Object.fromEntries(
          Object.entries(RADIUS_SCALE).map(([k, n]) => [
            k,
            n === 1 ? "var(--radius)" : `calc(var(--radius) * ${n})`,
          ]),
        ),
      },
    },
  }),
)

export default orbisui
