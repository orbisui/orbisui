# Contributing

Requirements: Node 22+ (`.nvmrc` pins 24) and pnpm 11 (`corepack enable`).

```bash
pnpm install
pnpm build          # builds packages/orbisui (and the examples)
pnpm test           # unit tests for the Tailwind plugin, including size budgets
pnpm test:visual    # all six example apps: contract, styles, screenshots vs React, axe
pnpm lint           # Biome + Stylelint
pnpm typecheck      # TypeScript, after a build
pnpm --filter docs dev   # docs site at http://localhost:3100
```

`pnpm test:visual` uses your installed Google Chrome locally; CI installs Playwright's Chromium.

## How the styles are built

OrbisUI doesn't hand-write shadcn/ui's look: it compiles it. `packages/orbisui/shadcn/` holds unmodified copies of shadcn/ui's `style-*.css` files (see its README for the commit and how to update them), and `scripts/build.ts` turns them into plugin data.

`packages/orbisui/src`:

- `parts.js`: the map from shadcn/ui to UI SDK. Each entry is `[component, target, classes]`: a UI SDK `data-slot` (or an OrbisUI class such as `btn-outline` or `card-header`) and the classes shadcn/ui's own component gives that part, including its `cn-*` style hooks. Start here for almost any change to a look.
- `tokens/`: `--radius`, plus the bridge to UI SDK's `--ui-*` tokens.
- `themes/base/` and `themes/accent/`: shadcn/ui's base colors (light and dark) and its themes (overrides only).
- `base/`: rules every UI SDK part needs.
- `primitives/` and `components/<ui-sdk-name>.css`: only what shadcn/ui has no class for, such as layout UI SDK's markup needs and open/close motion.
- `elements/`: the spinner, the one element drawn in CSS.

Rules of thumb:

- Match shadcn/ui. Don't add a variant, size or class it doesn't have; a UI SDK component with no shadcn/ui equivalent takes the look of the nearest one.
- Target `[data-slot]` and UI SDK's state attributes. Never target generated ids.
- Every rule has zero specificity (the build wraps selectors in `:where()`), so users' utilities always win.
- Colors come from tokens only. Use logical properties (`inset-inline-end`, not `right`).
- When you add a component, add it to every `examples/*` kitchen sink, then run `pnpm test:visual`.

## Releasing

Add a changeset with `pnpm changeset`. Merging to `main` opens a "Version packages" PR; merging that publishes to npm through trusted publishing, with provenance.
