import plugin from "tailwindcss/plugin"
// Read straight from the built package: `orbisui` doesn't export its data, and this keeps the
// docs in step with the package without a copy.
import data from "../node_modules/orbisui/dist/data.js"

/**
 * Docs only. An app picks one base color and theme in the orbisui plugin's options; the docs
 * show them side by side, so this adds:
 *   - every base color as [data-theme="zinc"] / [data-theme="zinc-dark"]
 *   - every theme on the neutral base as [data-theme="blue"] / [data-theme="blue-dark"]
 * The styles are in styles-plugin.mjs, loaded only by the Styles demo.
 */
export default plugin(({ addBase }) => {
  const neutral = data.baseColors.neutral
  for (const [name, { light, dark }] of Object.entries(data.baseColors)) {
    addBase({ [`[data-theme="${name}"]`]: light, [`[data-theme="${name}-dark"]`]: dark })
  }
  for (const [name, { light, dark }] of Object.entries(data.accents)) {
    addBase({
      [`[data-theme="${name}"]`]: { ...neutral.light, ...light },
      [`[data-theme="${name}-dark"]`]: { ...neutral.dark, ...dark },
    })
  }
})
