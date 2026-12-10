# orbisui

## 0.1.0

### Minor Changes

- 5c8d7dc: First release: the Tailwind CSS v4 plugin that styles UI SDK like shadcn/ui.
  
  - Styles every UI SDK component that renders parts (54), with no classes, in React, Vue, Svelte, Solid, Angular and Web Components.
  - Each part gets the classes shadcn/ui's own UI SDK components give it, compiled from shadcn/ui's style files: all eight styles, `vega` (default), `nova`, `maia`, `lyra`, `mira`, `luma`, `sera` and `rhea`.
  - Variants are classes with shadcn/ui's names (`btn-outline`, `btn-sm`, `btn-icon`), emitted only when used and compatible with Tailwind's prefixes.
  - Class-based elements with shadcn/ui's part names: alert, badge, card, kbd, skeleton, spinner and table.
  - shadcn/ui's base colors and themes, light on `:root` and dark on `.dark`; your own colors are shadcn/ui's CSS variables.
  - One plugin, configured in CSS: `style`, `baseColor`, `theme`, `include`, `exclude` and `prefix`.
