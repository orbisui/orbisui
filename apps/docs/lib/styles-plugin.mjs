import plugin from "tailwindcss/plugin"
// Read straight from the built package: `orbisui` doesn't export its data, and this keeps the
// docs in step with the package without a copy.
import data from "../node_modules/orbisui/dist/data.js"
import { lift } from "../node_modules/orbisui/dist/shared.js"

/**
 * Docs only. An app picks one style in the orbisui plugin's options; the Styles demo shows them
 * side by side, so this adds every style but vega under [data-style="name"], on that element and
 * inside it. It's about 2 MB of CSS, so only components/demos/styles.css loads it.
 */

/** `sel` limited to `scope` and what's inside it, before any pseudo-element. */
function within(sel, scope) {
  const where = `:where(${scope}, ${scope} *)`
  let depth = 0
  for (let i = 0; i < sel.length; i++) {
    const ch = sel[i]
    if (ch === "(" || ch === "[") depth++
    else if (ch === ")" || ch === "]") depth--
    else if (depth === 0 && ch === ":" && sel[i + 1] === ":")
      return `${sel.slice(0, i)}${where}${sel.slice(i)}`
  }
  return `${sel}${where}`
}

export default plugin(({ addBase, addComponents }) => {
  for (const [name, rules] of Object.entries(data.styles)) {
    if (name === "vega") continue
    const scope = `[data-style="${name}"]`
    for (const rule of rules) {
      const selector = within(rule.selector, scope)
      if (rule.utility) addComponents({ [selector]: rule.body })
      else addBase({ [lift(selector)]: rule.body })
    }
  }
})
