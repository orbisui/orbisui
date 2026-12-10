// Shared by the build script and the Tailwind plugin, so both select the same CSS.

/** Every UI SDK component, used to tell which component a data-slot belongs to. */
export const UI_SDK_COMPONENTS = [
  "accordion",
  "alert-dialog",
  "autocomplete",
  "avatar",
  "button",
  "calendar",
  "carousel",
  "checkbox",
  "collapsible",
  "color-picker",
  "combobox",
  "command",
  "date-input",
  "date-picker",
  "dialog",
  "drawer",
  "field",
  "file-input",
  "hover-card",
  "image-cropper",
  "input",
  "label",
  "listbox",
  "menu",
  "menubar",
  "meter",
  "navigation-menu",
  "number-input",
  "otp-input",
  "pagination",
  "password-input",
  "popover",
  "preferences",
  "progress",
  "radio",
  "rating",
  "resizable",
  "scroll-area",
  "segmented-control",
  "select",
  "separator",
  "slider",
  "switch",
  "tabs",
  "textarea",
  "time-input",
  "timeline",
  "toast",
  "toggle",
  "token-input",
  "toolbar",
  "tooltip",
  "tree",
  "trigger-menu",
  "waterfall",
]

/**
 * Class-based elements: things UI SDK has no primitive for. They're picked with classes only
 * (`.card`, `.badge`), tree-shaken by Tailwind and honour `include` / `exclude` by name.
 */
export const ELEMENTS = ["alert", "badge", "card", "kbd", "skeleton", "spinner", "table"]

const byLength = [...UI_SDK_COMPONENTS].sort((a, b) => b.length - a.length)

/** `alert-dialog-content` -> `alert-dialog`. UI SDK names parts `<component>-<part>`. */
export function componentOfSlot(slot) {
  return byLength.find((c) => slot === c || slot.startsWith(`${c}-`)) ?? null
}

const SLOT_RE = /\[data-slot=["']?([a-z0-9-]+)["']?\]/

/** The component a selector targets, or "*" when it targets none (always kept). */
export function componentOfSelector(selector) {
  const m = SLOT_RE.exec(selector)
  return m ? (componentOfSlot(m[1]) ?? "*") : "*"
}

/** Tailwind hands `@plugin` options over as strings, arrays, booleans or numbers. */
export function list(value) {
  if (value === undefined || value === null || value === true) return null
  if (value === false) return []
  const items = Array.isArray(value) ? value : String(value).split(",")
  return items.map((s) => String(s).trim()).filter(Boolean)
}

/** Components another one is built from: including it brings these along. */
const REQUIRES = {
  "date-picker": ["calendar", "button"],
  menubar: ["menu", "button"],
  // Parts of these are buttons, drawn by the button's rules.
  ...Object.fromEntries(
    [
      "alert-dialog",
      "calendar",
      "carousel",
      "color-picker",
      "dialog",
      "drawer",
      "file-input",
      "image-cropper",
      "menu",
      "pagination",
      "popover",
      "scroll-area",
      "toast",
      "toolbar",
      "tooltip",
    ].map((c) => [c, ["button"]]),
  ),
}

/** Which components to emit, from include / exclude lists. */
export function selectComponents(all, include, exclude) {
  const named = list(include)
  const inc = named && [...named, ...named.flatMap((c) => REQUIRES[c] ?? [])]
  const exc = new Set(list(exclude) ?? [])
  return all.filter((c) => (inc === null || inc.includes(c)) && !exc.has(c))
}

/**
 * Renames OrbisUI's own classes for the `prefix` option: `.btn-sm` -> `.ui-btn-sm`, and
 * `[class~="card"]` -> `[class~="ui-card"]`. Leaves [data-slot] and everyone else's classes alone.
 */
export function prefixClasses(selector, prefix, own) {
  if (!prefix) return selector
  return selector
    .replace(/\.(-?[_a-zA-Z][\w-]*)/g, (whole, cls) => (own.has(cls) ? `.${prefix}${cls}` : whole))
    .replace(/\[class~="([\w-]+)"\]/g, (whole, cls) =>
      own.has(cls) ? `[class~="${prefix}${cls}"]` : whole,
    )
}

/** prefixClasses on the selectors of nested rules, keeping declarations as they are. */
export function prefixBody(body, prefix, own) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return body
  return Object.fromEntries(
    Object.entries(body).map(([key, value]) => [
      key.startsWith("@") || !value || typeof value !== "object"
        ? key
        : prefixClasses(key, prefix, own),
      prefixBody(value, prefix, own),
    ]),
  )
}

/**
 * The same, class-level specificity for every rule in the base layer. OrbisUI's selectors are
 * written inside :where(), so this is all they weigh: enough to beat Tailwind's preflight
 * (`button { background-color: transparent }`), and never more, so an app's utilities (a later
 * layer) and its own CSS still win. `:is(*, ._)` matches every element and weighs one class.
 * Goes before a pseudo-element, which must stay last.
 */
export const LIFT = ":is(*,._)"

export function lift(selector) {
  return splitTop(selector, ",")
    .map((part) => {
      let depth = 0
      for (let i = 0; i < part.length; i++) {
        const ch = part[i]
        if (ch === "(" || ch === "[") depth++
        else if (ch === ")" || ch === "]") depth--
        else if (depth === 0 && ch === ":" && part[i + 1] === ":")
          return `${part.slice(0, i)}${LIFT}${part.slice(i)}`
      }
      return `${part}${LIFT}`
    })
    .join(", ")
}

/** `text` split at top-level `sep`, outside brackets and parentheses, trimmed. */
function splitTop(text, sep) {
  const out = []
  let depth = 0
  let start = 0
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (ch === "(" || ch === "[") depth++
    else if (ch === ")" || ch === "]") depth--
    else if (depth === 0 && ch === sep) {
      out.push(text.slice(start, i).trim())
      start = i + 1
    }
  }
  out.push(text.slice(start).trim())
  return out
}
