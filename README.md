<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/docs/public/brand/orbisui-lockup-dark.svg">
    <img alt="OrbisUI" src="apps/docs/public/brand/orbisui-lockup.svg" height="56">
  </picture>
</p>

# OrbisUI

The Tailwind CSS v4 plugin that styles [UI SDK](https://ui-sdk.dev) like [shadcn/ui](https://ui.shadcn.com). Add `@plugin "orbisui"` and UI SDK components look like shadcn/ui's in **React, Vue, Svelte, Solid, Angular and Web Components**, with no wrappers, no copy-paste and no runtime JavaScript.

UI SDK puts a `data-slot` attribute on every part it renders (`data-slot="dialog-content"`) and exposes state as attributes (`data-open`, `data-disabled`, ...). OrbisUI gives each part the classes shadcn/ui's own UI SDK components give it, compiled from shadcn/ui's style files, so one plugin works for every framework UI SDK supports.

> **Status:** v0.1. All UI SDK components that render parts are styled, 54 in all, plus 7 class-based elements: `card`, `badge`, `alert`, `table`, `kbd`, `skeleton`, `spinner`. UI SDK itself is in beta.

## Setup

OrbisUI is a Tailwind CSS v4 plugin and needs Tailwind CSS v4.1 or newer. There is no prebuilt stylesheet: Tailwind compiles it into your CSS.

```bash
npm install orbisui
```

In your global CSS:

```css
@layer ui-sdk;
@import "tailwindcss";
@plugin "orbisui";
```

`@layer ui-sdk;` must come first: it keeps UI SDK's small runtime stylesheet below yours. Don't import `@ui-sdk/core/web.css`; OrbisUI replaces it.

### Or let your coding agent do it

Paste this into Claude Code, Cursor or any coding agent:

```text
Set up OrbisUI (https://github.com/orbisui/orbisui) in this project:
1. Install the `orbisui` package with this project's package manager.
2. Find the global CSS file that imports Tailwind CSS v4 (`@import "tailwindcss"`).
   Put `@layer ui-sdk;` on the line before that import, and `@plugin "orbisui";` after it.
   If the project has no Tailwind CSS v4 yet, set it up first with its official guide for this framework.
3. Remove any import of `@ui-sdk/core/web.css`.
4. Optional: list only the UI SDK components this project imports (the `@ui-sdk/<framework>/<component>`
   import paths) in the plugin: `@plugin "orbisui" { include: button, dialog, input; }`.
Don't add wrapper components: OrbisUI styles UI SDK's parts directly.
```

## Usage

Components are styled as soon as they render. Variants are classes with shadcn/ui's names. Tailwind only ships the classes you use, and its prefixes work on them (`md:btn-lg`, `dark:btn-secondary`).

```tsx
<Button>Save</Button>                                 {/* shadcn/ui's default variant */}
<Button className="btn-outline">Cancel</Button>
<Button className="btn-destructive btn-sm">Delete</Button>
<Button className="btn-ghost btn-icon" aria-label="Settings"><Cog /></Button>
```

| shadcn/ui | Classes |
| --------- | ------- |
| `variant` | `btn-secondary` `btn-destructive` `btn-outline` `btn-ghost` `btn-link` (none is `default`) |
| `size`    | `btn-xs` `btn-sm` `btn-lg` `btn-icon` `btn-icon-xs` `btn-icon-sm` `btn-icon-lg` |
| Elements  | `card` `badge` `alert` `table` `kbd` `skeleton` `spinner` and their parts (`card-header`, `badge-outline`, ...) |

Your own Tailwind utilities always win, because every rule OrbisUI emits has zero specificity.

## Styles and themes

OrbisUI makes the same choices as shadcn/ui's create page: a **style** for shape and density, a **base color** for the grays and an optional **theme** for the accent. Light colors go on `:root`, dark ones on `.dark`, and Tailwind's `dark:` variant follows the `.dark` class, as in shadcn/ui.

```css
@plugin "orbisui" {
  style: nova;
  baseColor: zinc;
  theme: blue;
}

/* Your own colors: shadcn/ui's variables, set after the plugin. */
:root {
  --primary: oklch(0.55 0.22 264);
  --primary-foreground: oklch(0.98 0 0);
}
```

Theme CSS from shadcn/ui's or tweakcn's theme editors pastes in unchanged. `bg-primary`, `text-muted-foreground`, `rounded-xl` and the rest work as Tailwind utilities.

| Option      | Default   | |
| ----------- | --------- | - |
| `style`     | `vega`    | `vega` `nova` `maia` `lyra` `mira` `luma` `sera` `rhea` |
| `baseColor` | `neutral` | `neutral` `zinc` `stone` `mauve` `olive` `mist` `taupe` |
| `theme`     | none      | `amber` `blue` `cyan` `emerald` `fuchsia` `green` `indigo` `lime` `orange` `pink` `purple` `red` `rose` `sky` `teal` `violet` `yellow` |
| `include`   | everything | Emit only these components and elements |
| `exclude`   | none      | Skip these components and elements |
| `prefix`    | none      | Prefix OrbisUI's classes: `ui-` gives `ui-btn-sm`, `ui-card` |

Everything, with every class used, is about 19 kB brotli; `include: button` alone is about 4 kB, Tailwind's theme and preflight included.

## Repository

| Path | |
| ---- | - |
| `packages/orbisui` | The package: CSS sources in `src/`, the build script that turns them into plugin data, and the Tailwind plugins |
| `apps/docs` | The docs site: Next.js + Fumadocs, with live React demos and code for every framework |
| `examples/*` | The same kitchen-sink page in React, Vue, Svelte, Solid, Angular and Web Components |
| `tests` | Playwright, on a sample of the components: every framework must render the same `data-slot` contract and match React pixel for pixel, with no axe violations |

See [CONTRIBUTING.md](CONTRIBUTING.md) for development and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for how we work together.

## License

MIT
