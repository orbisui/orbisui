/**
 * shadcn/ui's UI SDK components, as OrbisUI rules.
 *
 * shadcn/ui ships a UI SDK base (apps/v4/registry/bases/ui-sdk in shadcn-ui/ui): React wrappers
 * that put shadcn/ui's classes on UI SDK's parts. OrbisUI has no wrappers, so this file says the
 * same thing in CSS terms: which part gets which classes. The build swaps each `cn-*` hook for the
 * chosen style's utilities (shadcn/styles/style-*.css) and compiles it with Tailwind.
 *
 * Each entry is [component, target, classes]:
 *   target  a single class (`.btn-outline`) is a variant class, shipped only when used.
 *           Anything else is a selector for UI SDK's parts, emitted with the component.
 *   classes shadcn/ui's classes for that part, copied from its UI SDK base.
 *           `cn-x@state` adds only cn-x's stateful utilities (see scripts/compile/shadcn.ts).
 *           `+p-0` wins over the style, like a className shadcn/ui passes to its own component.
 *
 * Variant classes are shadcn/ui's variants and sizes and nothing else: `btn-outline` is
 * `<Button variant="outline">`, `btn-sm` is `size="sm"`. With none, a part takes shadcn/ui's
 * default variant and size.
 */

const slot = (name) => `[data-slot="${name}"]`
const slots = (...names) => names.map((n) => (/^[.[:]/.test(n) ? n : slot(n)))
/** The selectors in `list`, each with `suffix`: `:is(a, b)suffix`, written once. */
const each = (list, suffix = "") =>
  list.length === 1 ? `${list[0]}${suffix}` : `:is(${list.join(", ")})${suffix}`
const not = (...selectors) => `:not(${selectors.join(", ")})`

// Button ----------------------------------------------------------------------------------------

const BUTTON_VARIANTS = ["default", "outline", "secondary", "ghost", "destructive", "link"]
const BUTTON_SIZES = ["xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"]

/** Parts that are buttons. Each takes shadcn/ui's Button look in the variant it would be given. */
const BUTTON_DEFAULT = slots("button", ".btn")
/** The close button a dialog puts in its corner: shadcn/ui's ghost icon-sm, top right. */
// The web adapter wraps the close in <ui-dialog-close> (display: contents), hence the second form.
const DIALOG_X = ["dialog", "alert-dialog"].map((d) => {
  const content = `[data-slot="${d}-content"]`
  const close = `[data-slot="${d}-close"]`
  return `:is(${content} > ${close}, ${content} > ui-${d}-close > ${close})[aria-label]:has(> svg:only-child)`
})
const BUTTON_OUTLINE = slots(
  "dialog-trigger",
  `[data-slot="dialog-close"]:not(${DIALOG_X[0]})`,
  "alert-dialog-trigger",
  `[data-slot="alert-dialog-close"]:not(${DIALOG_X[1]})`,
  "drawer-trigger",
  "drawer-close",
  "popover-trigger",
  "popover-close",
  "tooltip-trigger",
  '[data-slot="menu-trigger"]:not([data-slot="menu-content"] *, [data-slot="menubar"] *)',
  "toast-action",
  "file-input-trigger",
  "date-picker-trigger",
  "date-picker-preset",
  "carousel-previous",
  "carousel-next",
  "carousel-play-toggle",
  "color-picker-eye-dropper",
  "scroll-area-scroll-to-end",
  "image-cropper-rotate",
  "image-cropper-flip",
)
const BUTTON_GHOST = slots(
  "calendar-previous",
  "calendar-next",
  "date-picker-clear",
  "file-input-item-remove",
  "pagination-link",
  "pagination-previous",
  "pagination-next",
  "pagination-first",
  "pagination-last",
  "toolbar-button",
  "toolbar-link",
)
const BUTTONS = [...BUTTON_DEFAULT, ...BUTTON_OUTLINE, ...BUTTON_GHOST]

const NO_VARIANT = not(
  ...BUTTON_VARIANTS.map((v) => `.btn-${v}`),
  '[data-variant="solid"]',
  '[data-variant="destructive"]',
)
const NO_SIZE = not(...BUTTON_SIZES.map((s) => `.btn-${s}`))
/** UI SDK's icon-only button: an aria-label and one svg. shadcn/ui's size="icon". */
const ICON_ONLY = "[aria-label]:has(> svg:only-child)"

const BUTTON =
  "cn-button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0"

const button = [
  ["button", each(BUTTONS), BUTTON],
  ["button", each(BUTTON_DEFAULT, NO_VARIANT), "cn-button-variant-default"],
  ["button", each(BUTTON_OUTLINE, NO_VARIANT), "cn-button-variant-outline"],
  ["button", each(BUTTON_GHOST, NO_VARIANT), "cn-button-variant-ghost"],
  ["button", each(BUTTONS, `${NO_SIZE}:not(${ICON_ONLY})`), "cn-button-size-default"],
  // The two variants UI SDK's own docs set with data-variant.
  ["button", each(BUTTONS, '[data-variant="solid"]'), "cn-button-variant-default"],
  ["button", each(BUTTONS, '[data-variant="destructive"]'), "cn-button-variant-destructive"],
  ...BUTTON_VARIANTS.map((v) => ["button", `.btn-${v}`, `cn-button@state cn-button-variant-${v}`]),
  ...BUTTON_SIZES.map((s) => ["button", `.btn-${s}`, `cn-button-size-${s}`]),
  ["button", each(BUTTONS, `${ICON_ONLY}${NO_SIZE}`), "cn-button-size-icon"],
  ...["dialog", "alert-dialog"].map((c, i) => [
    c,
    DIALOG_X[i],
    `${BUTTON} cn-button-variant-ghost cn-button-size-icon-sm cn-dialog-close absolute top-2 right-2`,
  ]),
]

// Elements: shadcn/ui components UI SDK has no part for, picked with classes ----------------------

const BADGE_VARIANTS = ["secondary", "destructive", "outline", "ghost", "link"]
const ALERT_VARIANTS = ["destructive"]

const elements = [
  [
    "badge",
    ".badge",
    "cn-badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none",
  ],
  [
    "badge",
    `.badge${not(...BADGE_VARIANTS.map((v) => `.badge-${v}`))}`,
    "cn-badge-variant-default",
  ],
  ...BADGE_VARIANTS.map((v) => ["badge", `.badge-${v}`, `cn-badge-variant-${v}`]),

  ["alert", ".alert", "cn-alert group/alert relative w-full"],
  [
    "alert",
    `.alert${not(...ALERT_VARIANTS.map((v) => `.alert-${v}`))}`,
    "cn-alert-variant-default",
  ],
  ...ALERT_VARIANTS.map((v) => ["alert", `.alert-${v}`, `cn-alert-variant-${v}`]),
  [
    "alert",
    ".alert-title",
    "cn-alert-title [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
  ],
  [
    "alert",
    ".alert-description",
    "cn-alert-description [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
  ],
  ["alert", ".alert-action", "cn-alert-action"],

  ["card", ".card", "cn-card group/card flex flex-col"],
  [
    "card",
    ".card-header",
    "cn-card-header group/card-header @container/card-header grid auto-rows-min items-start has-[.card-action]:grid-cols-[1fr_auto] has-[.card-description]:grid-rows-[auto_auto]",
  ],
  ["card", ".card-title", "cn-card-title"],
  ["card", ".card-description", "cn-card-description"],
  [
    "card",
    ".card-action",
    "cn-card-action col-start-2 row-span-2 row-start-1 self-start justify-self-end",
  ],
  ["card", ".card-content", "cn-card-content"],
  ["card", ".card-footer", "cn-card-footer flex items-center"],

  ["kbd", ".kbd", "cn-kbd pointer-events-none inline-flex items-center justify-center select-none"],
  ["kbd", ".kbd-group", "cn-kbd-group inline-flex items-center"],

  ["skeleton", ".skeleton", "cn-skeleton animate-pulse"],

  ["table", ".table-container", "cn-table-container relative w-full overflow-x-auto"],
]

// Form controls ---------------------------------------------------------------------------------

const forms = [
  [
    "input",
    each(slots("input")),
    "cn-input w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  ],
  [
    "textarea",
    each(slots("textarea")),
    "cn-textarea flex field-sizing-content min-h-16 w-full outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
  ],
  [
    "label",
    // UI SDK's own labels for a select, combobox or autocomplete are shadcn/ui's Label too.
    each(slots("label", "select-label", "combobox-label", "autocomplete-label")),
    "cn-label flex items-center select-none group-data-[disabled=true]:pointer-events-none peer-disabled:cursor-not-allowed",
  ],
  [
    "checkbox",
    each(slots("checkbox")),
    "cn-checkbox peer relative shrink-0 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:opacity-50",
  ],
  [
    "checkbox",
    each(slots("checkbox-indicator")),
    "cn-checkbox-indicator grid place-content-center text-current transition-none",
  ],
  [
    "switch",
    each(slots("switch")),
    "cn-switch peer group/switch relative inline-flex items-center transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  ],
  [
    "switch",
    each(slots("switch-thumb")),
    "cn-switch-thumb pointer-events-none block ring-0 transition-transform",
  ],
  [
    "separator",
    each(slots("separator")),
    "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
  ],
]

// Disclosure ------------------------------------------------------------------------------------

const disclosure = [
  ["accordion", each(slots("accordion")), "cn-accordion flex w-full flex-col"],
  ["accordion", each(slots("accordion-item")), "cn-accordion-item"],
  ["accordion", each(slots("accordion-header")), "flex"],
  [
    "accordion",
    each(slots("accordion-trigger")),
    "cn-accordion-trigger group/accordion-trigger relative flex flex-1 items-start justify-between border border-transparent transition-all outline-none aria-disabled:pointer-events-none aria-disabled:opacity-50",
  ],
  [
    "accordion",
    each(slots("accordion-panel")),
    "cn-accordion-content overflow-hidden cn-accordion-content-inner [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
  ],

  [
    "avatar",
    each(slots("avatar")),
    "cn-avatar group/avatar relative flex shrink-0 select-none after:absolute after:inset-0 after:border after:border-border after:mix-blend-darken dark:after:mix-blend-lighten",
  ],
  ["avatar", each(slots("avatar-image")), "cn-avatar-image aspect-square size-full object-cover"],
  // shadcn/ui's AvatarGroup, AvatarGroupCount and AvatarBadge: its own markup, by data-slot.
  [
    "avatar",
    slot("avatar-group"),
    "cn-avatar-group group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
  ],
  [
    "avatar",
    slot("avatar-group-count"),
    "cn-avatar-group-count relative flex shrink-0 items-center justify-center ring-2 ring-background",
  ],
  [
    "avatar",
    slot("avatar-badge"),
    "cn-avatar-badge absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-blend-color ring-2 select-none",
  ],
  [
    "avatar",
    each(slots("avatar-fallback")),
    "cn-avatar-fallback flex size-full items-center justify-center text-sm group-data-[size=sm]/avatar:text-xs",
  ],
]

// Overlays --------------------------------------------------------------------------------------

const overlays = [
  [
    "dialog",
    each(slots("dialog-backdrop")),
    "cn-dialog-overlay fixed inset-0 data-closed:fill-mode-forwards",
  ],
  [
    "dialog",
    each(slots("dialog-content")),
    "cn-dialog-content fixed top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2 outline-none data-closed:fill-mode-forwards",
  ],
  ["dialog", each(slots("dialog-header")), "cn-dialog-header flex flex-col"],
  [
    "dialog",
    each(slots("dialog-footer")),
    "cn-dialog-footer flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
  ],
  // UI SDK can present a dialog as a sheet, placed by its top: the centering comes off.
  [
    "dialog",
    `${slot("dialog-content")}[data-presentation="sheet"], ${slot("alert-dialog-content")}[data-presentation="sheet"]`,
    "+inset-auto +translate-x-0 +translate-y-0 +rounded-b-none",
  ],
  ["dialog", each(slots("dialog-title")), "cn-dialog-title"],
  ["dialog", each(slots("dialog-description")), "cn-dialog-description"],

  [
    "alert-dialog",
    each(slots("alert-dialog-backdrop")),
    "cn-alert-dialog-overlay fixed inset-0 isolate z-50 data-closed:fill-mode-forwards",
  ],
  [
    "alert-dialog",
    each(slots("alert-dialog-content")),
    "cn-alert-dialog-content group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 outline-none data-closed:fill-mode-forwards",
  ],
  ["alert-dialog", each(slots("alert-dialog-header")), "cn-alert-dialog-header"],
  [
    "alert-dialog",
    each(slots("alert-dialog-footer")),
    "cn-alert-dialog-footer flex flex-col-reverse gap-2 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
  ],
  ["alert-dialog", each(slots("alert-dialog-media")), "cn-alert-dialog-media"],
  ["alert-dialog", each(slots("alert-dialog-title")), "cn-alert-dialog-title"],
  ["alert-dialog", each(slots("alert-dialog-description")), "cn-alert-dialog-description"],
]

// Choice and range controls -------------------------------------------------------------------

const RADIO_ITEM =
  "cn-radio-group-item group/radio-group-item peer relative aspect-square shrink-0 border outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:opacity-50"

const PROGRESS = (c, root) => [
  [c, slot(root), "cn-progress-root flex flex-wrap gap-3"],
  [
    c,
    slot(`${root}-track`),
    "cn-progress-track relative flex w-full items-center overflow-x-hidden",
  ],
  [c, slot(`${root}-indicator`), "cn-progress-indicator h-full transition-all"],
  [c, slot(`${root}-label`), "cn-progress-label"],
  [c, slot(`${root}-value`), "cn-progress-value"],
]

const TOGGLE_SIZES = ["sm", "lg"]
const TOGGLES = slots("toggle")
const TOGGLE =
  "cn-toggle group/toggle inline-flex items-center justify-center whitespace-nowrap outline-none hover:bg-muted focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0"

const TABS_TRIGGER =
  "cn-tabs-trigger cn-tabs-trigger-ui-sdk relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0"

const controls = [
  ["radio", slot("radio-group"), "cn-radio-group w-full"],
  ["radio", slot("radio"), RADIO_ITEM],
  [
    "radio",
    slot("radio-indicator"),
    "cn-radio-group-indicator after:cn-radio-group-indicator-icon",
  ],

  ...PROGRESS("progress", "progress"),
  // UI SDK's meter: shadcn/ui's Progress, which is what it looks like.
  ...PROGRESS("meter", "meter"),

  ["slider", slot("slider"), "data-horizontal:w-full data-vertical:h-full"],
  [
    "slider",
    slot("slider-control"),
    "cn-slider relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:w-auto data-vertical:flex-col",
  ],
  ["slider", slot("slider-track"), "cn-slider-track relative grow overflow-hidden select-none"],
  [
    "slider",
    slot("slider-indicator"),
    "cn-slider-range select-none data-horizontal:h-full data-vertical:w-full",
  ],
  [
    "slider",
    slot("slider-thumb"),
    // UI SDK focuses the input inside the thumb, so its focus ring keys on :has(:focus-visible).
    "cn-slider-thumb block shrink-0 select-none disabled:pointer-events-none disabled:opacity-50 has-focus-visible:ring-3 has-focus-visible:ring-ring/50 has-focus-visible:outline-hidden",
  ],

  ["toggle", each(TOGGLES), TOGGLE],
  [
    "toggle",
    each(TOGGLES, not(".toggle-outline", '[data-variant="outline"]')),
    "cn-toggle-variant-default",
  ],
  ["toggle", each(TOGGLES, '[data-variant="outline"]'), "cn-toggle-variant-outline"],
  ["toggle", ".toggle-outline", "cn-toggle@state cn-toggle-variant-outline"],
  [
    "toggle",
    each(TOGGLES, not(...TOGGLE_SIZES.map((s) => `.toggle-${s}`))),
    "cn-toggle-size-default",
  ],
  ...TOGGLE_SIZES.map((s) => ["toggle", `.toggle-${s}`, `cn-toggle-size-${s}`]),
  [
    "toggle",
    slot("toggle-group"),
    "cn-toggle-group group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] data-vertical:flex-col data-vertical:items-stretch",
  ],
  [
    "toggle",
    `${slot("toggle-group")} > ${slot("toggle")}`,
    "cn-toggle-group-item shrink-0 focus:z-10 focus-visible:z-10 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t",
  ],

  ["tabs", slot("tabs"), "cn-tabs group/tabs flex data-horizontal:flex-col"],
  [
    "tabs",
    slot("tabs-list"),
    "cn-tabs-list group/tabs-list inline-flex w-fit items-center justify-center text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
  ],
  [
    "tabs",
    `${slot("tabs-list")}:not([data-variant="line"])`,
    "cn-tabs-list-variant-default bg-muted",
  ],
  [
    "tabs",
    `${slot("tabs-list")}[data-variant="line"]`,
    "cn-tabs-list-variant-line gap-1 bg-transparent",
  ],
  [
    "tabs",
    slot("tabs-tab"),
    `${TABS_TRIGGER} group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[selected]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[selected]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[selected]:bg-transparent data-[selected]:bg-background data-[selected]:text-foreground dark:data-[selected]:border-input dark:data-[selected]:bg-input/30 dark:data-[selected]:text-foreground after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-[selected]:after:opacity-100`,
  ],
  ["tabs", slot("tabs-panel"), "cn-tabs-content flex-1 outline-none"],

  // UI SDK's segmented control: shadcn/ui's Tabs list and triggers.
  [
    "segmented-control",
    slot("segmented-control"),
    "cn-tabs-list cn-tabs-list-variant-default inline-flex w-fit items-center justify-center bg-muted text-muted-foreground data-vertical:h-fit data-vertical:flex-col",
  ],
  [
    "segmented-control",
    slot("segmented-control-item"),
    `${TABS_TRIGGER} data-checked:bg-background data-checked:text-foreground data-checked:shadow-sm dark:data-checked:border-input dark:data-checked:bg-input/30 dark:data-checked:text-foreground`,
  ],
]

// Floating parts ---------------------------------------------------------------------------------

const MENU_ITEM =
  "relative flex cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0"
const MENU_CONTENT =
  "max-h-(--available-height) origin-(--transform-origin) overflow-x-hidden overflow-y-auto outline-none data-closed:overflow-hidden"

/** Parts that are dropdown menus in shadcn/ui's terms: menu, and UI SDK's trigger-menu. */
const menuLike = (c, p) => [
  [c, slot(`${p}-content`), `cn-dropdown-menu-content w-(--anchor-width) ${MENU_CONTENT}`],
  [c, slot(`${p}-group-label`), "cn-dropdown-menu-label"],
  [c, slot(`${p}-item`), `cn-dropdown-menu-item group/dropdown-menu-item ${MENU_ITEM}`],
  [c, slot(`${p}-separator`), "cn-dropdown-menu-separator"],
  [c, slot(`${p}-shortcut`), "cn-dropdown-menu-shortcut"],
]

/** Parts that are a select's popup list in shadcn/ui's terms. */
const selectLike = (c, p) => [
  [
    c,
    slot(`${p}-content`),
    "cn-select-content relative max-h-(--available-height) w-(--anchor-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto transition-none data-[align-trigger=true]:animate-none",
  ],
  [c, slot(`${p}-group-label`), "cn-select-label"],
  [c, slot(`${p}-group`), "cn-select-group"],
  [
    c,
    slot(`${p}-item`),
    "cn-select-item relative flex w-full cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  [c, slot(`${p}-item-text`), "cn-select-item-text shrink-0 whitespace-nowrap"],
  [c, slot(`${p}-item-indicator`), "cn-select-item-indicator"],
  [c, slot(`${p}-separator`), "cn-select-separator pointer-events-none"],
  [c, slot(`${p}-empty`), "cn-combobox-empty"],
]

/** Combobox-style parts: shadcn/ui's Combobox, used for combobox and autocomplete. */
const comboboxLike = (c, p) => [
  [
    c,
    slot(`${p}-content`),
    `cn-combobox-content group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) data-[chips=true]:min-w-(--anchor-width)`,
  ],
  [c, slot(`${p}-list`), "cn-combobox-list overflow-y-auto overscroll-contain"],
  [
    c,
    slot(`${p}-item`),
    "cn-combobox-item relative flex w-full cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  [c, slot(`${p}-item-indicator`), "cn-combobox-item-indicator"],
  [c, slot(`${p}-group`), "cn-combobox-group"],
  [c, slot(`${p}-group-label`), "cn-combobox-label"],
  [c, slot(`${p}-empty`), "cn-combobox-empty"],
  [c, slot(`${p}-separator`), "cn-combobox-separator"],
  [c, slot(`${p}-clear`), "cn-combobox-clear"],
  [c, slot(`${p}-trigger`), "cn-combobox-trigger"],
  [c, `${slot(`${p}-input`)}:not(${slot(`${p}-chips`)} *)`, `${INPUT}`],
]

const INPUT =
  "cn-input w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"

/** UI SDK parts that are plain inputs, inside components shadcn/ui doesn't have. */
const INPUTS = [
  ["color-picker", "color-picker-input"],
  ["color-picker", "color-picker-channel-input"],
  ["toolbar", "toolbar-input"],
]
const TEXTAREA =
  "cn-textarea flex field-sizing-content min-h-16 w-full outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"

const floating = [
  ...INPUTS.map(([c, name]) => [c, slot(name), INPUT]),
  ["trigger-menu", slot("trigger-menu-input"), TEXTAREA],
  [
    "popover",
    slot("popover-content"),
    "cn-popover-content w-72 origin-(--transform-origin) outline-hidden data-starting-style:opacity-0 data-closed:fill-mode-forwards",
  ],
  ["popover", slot("popover-header"), "cn-popover-header"],
  ["popover", slot("popover-title"), "cn-popover-title"],
  ["popover", slot("popover-description"), "cn-popover-description"],

  [
    "hover-card",
    slot("hover-card-content"),
    "cn-hover-card-content origin-(--transform-origin) outline-hidden",
  ],

  [
    "tooltip",
    slot("tooltip-content"),
    "cn-tooltip-content w-fit max-w-xs origin-(--transform-origin) bg-foreground text-background data-starting-style:opacity-0 data-closed:fill-mode-forwards",
  ],
  [
    "tooltip",
    slot("tooltip-arrow"),
    "cn-tooltip-arrow bg-foreground fill-foreground data-[side=bottom]:top-1 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5",
  ],

  ...menuLike("menu", "menu"),
  ["menu", slot("menu-checkbox-item"), `cn-dropdown-menu-checkbox-item ${MENU_ITEM}`],
  ["menu", slot("menu-radio-item"), `cn-dropdown-menu-radio-item ${MENU_ITEM}`],
  ["menu", slot("menu-item-indicator"), "cn-dropdown-menu-item-indicator pointer-events-none"],
  // A submenu's trigger: a menu-trigger inside a menu.
  [
    "menu",
    `${slot("menu-content")} ${slot("menu-trigger")}`,
    `cn-dropdown-menu-item cn-dropdown-menu-sub-trigger ${MENU_ITEM} data-open:bg-accent data-open:text-accent-foreground`,
  ],
  ...menuLike("trigger-menu", "trigger-menu"),

  ["menubar", slot("menubar"), "cn-menubar flex items-center"],
  [
    "menubar",
    `${slot("menubar")} ${slot("menu-trigger")}`,
    "cn-menubar-trigger flex items-center outline-hidden select-none",
  ],

  [
    "select",
    slot("select-trigger"),
    "cn-select-trigger flex w-fit items-center justify-between whitespace-nowrap outline-none disabled:cursor-not-allowed disabled:opacity-50 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  ["select", slot("select-value"), "cn-select-value"],
  ...selectLike("select", "select"),
  // UI SDK's listbox: a select's list, shown in place.
  ...selectLike("listbox", "listbox"),
  ["listbox", slot("listbox"), "cn-input h-auto overflow-y-auto p-1"],

  ...comboboxLike("combobox", "combobox"),
  ["combobox", slot("combobox-chips"), "cn-combobox-chips"],
  [
    "combobox",
    slot("combobox-chip"),
    "cn-combobox-chip has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50",
  ],
  ["combobox", slot("combobox-chip-remove"), "cn-combobox-chip-remove"],
  [
    "combobox",
    `${slot("combobox-chips")} ${slot("combobox-input")}`,
    "cn-combobox-chip-input min-w-16 flex-1 outline-none",
  ],
  ...comboboxLike("autocomplete", "autocomplete"),

  ["command", slot("command"), "cn-command flex size-full flex-col overflow-hidden"],
  [
    "command",
    slot("command-input"),
    "cn-command-input outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
  ],
  ["command", slot("command-list"), "cn-command-list overflow-x-hidden overflow-y-auto"],
  ["command", slot("command-empty"), "cn-command-empty"],
  ["command", slot("command-group"), "cn-command-group"],
  ["command", slot("command-separator"), "cn-command-separator"],
  [
    "command",
    slot("command-item"),
    "cn-command-item cn-command-item-ui-sdk group/command-item data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  ["command", slot("command-shortcut"), "cn-command-shortcut cn-command-shortcut-ui-sdk"],

  [
    "navigation-menu",
    slot("navigation-menu"),
    "cn-navigation-menu group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
  ],
  [
    "navigation-menu",
    slot("navigation-menu-list"),
    "cn-navigation-menu-list flex flex-1 list-none items-center justify-center",
  ],
  ["navigation-menu", slot("navigation-menu-item"), "cn-navigation-menu-item relative"],
  [
    "navigation-menu",
    slot("navigation-menu-trigger"),
    "cn-navigation-menu-trigger group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center outline-none disabled:pointer-events-none",
  ],
  [
    "navigation-menu",
    slot("navigation-menu-content"),
    "cn-navigation-menu-content h-full w-auto **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none",
  ],
  [
    "navigation-menu",
    slot("navigation-menu-viewport"),
    "cn-navigation-menu-popup relative max-w-(--available-width) origin-(--transform-origin) overflow-hidden",
  ],
  ["navigation-menu", slot("navigation-menu-link"), "cn-navigation-menu-link"],
  // A link straight in the list looks like a trigger, as navigationMenuTriggerStyle() does.
  [
    "navigation-menu",
    `${slot("navigation-menu-link")}:not(${slot("navigation-menu-content")} *)`,
    "cn-navigation-menu-trigger inline-flex h-9 w-max items-center justify-center outline-none",
  ],
  [
    "navigation-menu",
    slot("navigation-menu-indicator"),
    "cn-navigation-menu-indicator top-full z-1 flex h-1.5 items-end justify-center overflow-hidden",
  ],

  ["drawer", slot("drawer-backdrop"), "cn-drawer-overlay fixed inset-0 select-none"],
  [
    "drawer",
    slot("drawer-content"),
    "cn-drawer-popup group/drawer-popup flex min-h-0 flex-col outline-none",
  ],
  [
    "drawer",
    slot("drawer-handle"),
    "cn-drawer-swipe-handle relative z-10 flex shrink-0 cursor-grab active:cursor-grabbing",
  ],
  ["drawer", slot("drawer-header"), "cn-drawer-header-base flex shrink-0 flex-col"],
  ["drawer", slot("drawer-footer"), "cn-drawer-footer-base mt-auto flex shrink-0 flex-col"],
  ["drawer", slot("drawer-title"), "cn-drawer-title"],
  ["drawer", slot("drawer-description"), "cn-drawer-description text-balance"],

  [
    "toast",
    slot("toast"),
    "cn-toast group/toast pointer-events-auto border bg-popover text-popover-foreground shadow-lg outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
  ],
  ["toast", slot("toast-title"), "text-sm font-medium"],
  ["toast", slot("toast-description"), "text-sm text-muted-foreground"],
  ["toast", slot("toast-action"), "shrink-0"],
  [
    "toast",
    slot("toast-close"),
    "relative shrink-0 text-muted-foreground after:absolute after:-inset-2 hover:text-foreground",
  ],
]

// Inputs built from several parts ----------------------------------------------------------------

/** UI SDK parts that are a box around a control: shadcn/ui's InputGroup. [component, slot] */
const INPUT_GROUPS = [
  ["input", "input-group"],
  ["number-input", "number-input-group"],
  ["password-input", "password-input"],
  ["date-input", "date-input"],
  ["time-input", "time-input"],
  ["token-input", "token-input"],
  ["date-picker", "date-picker-input"],
]
const INPUT_GROUP =
  "cn-input-group group/input-group relative flex w-full min-w-0 items-center outline-none has-[>textarea]:h-auto"
const GROUP_CONTROL = "cn-input-group-input min-w-0 flex-1 bg-transparent outline-none"

const composite = [
  ...INPUT_GROUPS.map(([c, name]) => [c, slot(name), INPUT_GROUP]),
  [
    "input",
    `${slot("input-group")} > ${slot("input")}, ${slot("input-group")} > ${slot("textarea")}`,
    "cn-input-group-input flex-1",
  ],
  // UI SDK's clear button: shadcn/ui's InputGroupButton (ghost, icon-xs), shown once there's text.
  [
    "input",
    slot("input-clear"),
    `${BUTTON} cn-button-variant-ghost cn-button-size-icon-xs cn-input-group-button`,
  ],
  // Hidden, keeping its space, until there's text to clear, as UI SDK asks.
  ["input", `${slot("input-clear")}:not([data-filled])`, "invisible"],
  ["number-input", slot("number-input-control"), GROUP_CONTROL],
  ["password-input", slot("password-input-control"), GROUP_CONTROL],
  ["token-input", slot("token-input-editor"), "min-w-16 flex-1 bg-transparent outline-none"],
  ["token-input", slot("token-input-token"), "cn-combobox-chip"],
  ["token-input", slot("token-input-token-remove"), "cn-combobox-chip-remove"],

  [
    "otp-input",
    slot("otp-input"),
    "cn-input-otp flex items-center has-disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  ],
  ["otp-input", slot("otp-input-group"), "cn-input-otp-group flex items-center"],
  [
    "otp-input",
    slot("otp-input-slot"),
    "cn-input-otp-slot relative flex items-center justify-center data-[active=true]:z-10",
  ],
  ["otp-input", slot("otp-input-separator"), "cn-input-otp-separator flex items-center"],

  ["field", slot("field-set"), "cn-field-set flex flex-col"],
  ["field", slot("field-legend"), "cn-field-legend"],
  [
    "field",
    slot("field-group"),
    "cn-field-group group/field-group @container/field-group flex w-full flex-col",
  ],
  ["field", slot("field"), "cn-field group/field flex w-full"],
  [
    "field",
    `${slot("field")}${not(".field-horizontal", ".field-responsive")}`,
    "cn-field-orientation-vertical flex-col *:not-[:where([popover])]:w-full [&>.sr-only]:w-auto",
  ],
  [
    "field",
    ".field-horizontal",
    "cn-field-orientation-horizontal flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
  ],
  [
    "field",
    ".field-responsive",
    "cn-field-orientation-responsive flex-col *:not-[:where([popover])]:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:not-[:where([popover])]:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto",
  ],
  [
    "field",
    slot("field-content"),
    "cn-field-content group/field-content flex flex-1 flex-col leading-snug",
  ],
  [
    "field",
    slot("field-label"),
    "cn-field-label group/field-label peer/field-label flex w-fit has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col",
  ],
  ["field", slot("field-title"), "cn-field-title flex w-fit items-center"],
  [
    "field",
    slot("field-description"),
    "cn-field-description leading-normal font-normal group-has-data-horizontal/field:text-balance last:mt-0 nth-last-2:-mt-1 [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
  ],
  ["field", slot("field-error"), "cn-field-error font-normal"],
]

// Everything else -------------------------------------------------------------------------------

const CALENDAR_DAY =
  "group/day relative flex aspect-square size-(--cell-size) items-center justify-center rounded-(--cell-radius) p-0 text-sm font-normal outline-none select-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 data-today:bg-muted data-today:text-foreground data-[selected]:not-data-[range-middle]:bg-primary data-[selected]:not-data-[range-middle]:text-primary-foreground data-[range-start]:not-data-[range-end]:rounded-e-none data-[range-end]:not-data-[range-start]:rounded-s-none data-[range-middle]:rounded-none data-[range-middle]:bg-muted data-[range-middle]:text-foreground data-[outside]:text-muted-foreground data-[unavailable]:line-through data-disabled:text-muted-foreground data-disabled:opacity-50"

const rest = [
  [
    "calendar",
    slot("calendar"),
    "cn-calendar group/calendar w-fit bg-background in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
  ],
  [
    "calendar",
    slots("calendar-previous", "calendar-next").join(", "),
    "z-10 size-(--cell-size) p-0 select-none data-disabled:opacity-50",
  ],
  ["calendar", slot("calendar-grid"), "w-full border-collapse"],
  ["calendar", slot("calendar-heading"), "cn-calendar-caption text-sm font-medium select-none"],
  ["calendar", slot("calendar-weekdays"), "[&>tr]:flex"],
  [
    "calendar",
    slot("calendar-weekday"),
    "flex-1 rounded-(--cell-radius) text-[0.8rem] font-normal text-muted-foreground select-none",
  ],
  ["calendar", slot("calendar-weeks"), "[&>tr]:mt-2 [&>tr]:flex [&>tr]:w-full [&>tr>td]:flex-1"],
  ["calendar", slot("calendar-day"), CALENDAR_DAY],

  // UI SDK's date picker: shadcn/ui's date picker recipe, a Calendar in a Popover.
  [
    "date-picker",
    slot("date-picker-content"),
    "cn-popover-content cn-calendar origin-(--transform-origin) outline-hidden +w-auto +p-3",
  ],
  ["date-picker", `${slot("date-picker-preset")}[data-selected]`, "cn-button-variant-default"],

  ["carousel", slot("carousel"), "group/carousel relative"],
  ["carousel", slot("carousel-viewport"), "overflow-hidden outline-none"],
  ["carousel", slot("carousel-content"), "flex"],
  ["carousel", slot("carousel-item"), "min-w-0 shrink-0 grow-0 basis-full"],
  [
    "carousel",
    slots("carousel-previous", "carousel-next").join(", "),
    "cn-button-size-icon-sm touch-manipulation rounded-full data-disabled:pointer-events-none data-disabled:opacity-50",
  ],

  ["pagination", slot("pagination"), "cn-pagination mx-auto flex w-full justify-center"],
  ["pagination", slot("pagination-list"), "cn-pagination-content flex items-center"],
  ["pagination", slot("pagination-link"), "cn-pagination-link"],
  // shadcn/ui's PaginationLink is size="icon"; the current page is variant="outline".
  ["pagination", `${slot("pagination-link")}${NO_SIZE}`, "cn-button-size-icon"],
  [
    "pagination",
    `${slot("pagination-link")}:is([aria-current="page"], [data-current])`,
    "cn-button-variant-outline",
  ],
  ["pagination", slot("pagination-previous"), "cn-pagination-previous"],
  ["pagination", slot("pagination-next"), "cn-pagination-next"],
  [
    "pagination",
    slot("pagination-ellipsis"),
    "cn-pagination-ellipsis flex items-center justify-center",
  ],

  [
    "resizable",
    slot("resizable"),
    "cn-resizable-panel-group flex h-full w-full data-vertical:flex-col",
  ],
  [
    "resizable",
    slot("resizable-handle"),
    "cn-resizable-handle relative flex w-px items-center justify-center bg-border ring-offset-background after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-1 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2",
  ],

  ["scroll-area", slot("scroll-area"), "cn-scroll-area relative"],
  [
    "scroll-area",
    slot("scroll-area-viewport"),
    "cn-scroll-area-viewport size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1",
  ],
  [
    "scroll-area",
    slot("scroll-area-scrollbar"),
    "cn-scroll-area-scrollbar flex touch-none p-px transition-colors select-none",
  ],
  ["scroll-area", slot("scroll-area-thumb"), "cn-scroll-area-thumb relative flex-1 bg-border"],

  ["table", ".table", "cn-table"],
  ["table", ".table-header", "cn-table-header"],
  ["table", ".table-body", "cn-table-body"],
  ["table", ".table-footer", "cn-table-footer"],
  ["table", ".table-row", "cn-table-row has-aria-expanded:bg-muted/50"],
  ["table", ".table-head", "cn-table-head"],
  ["table", ".table-cell", "cn-table-cell"],
  ["table", ".table-caption", "cn-table-caption"],

  // UI SDK components shadcn/ui doesn't have, in the look of the shadcn/ui part nearest them.
  ["toolbar", slot("toolbar"), "flex items-center gap-1"],
  // A toolbar's buttons and toggles are shadcn/ui's size="sm".
  ["toolbar", each(slots("toolbar-button", "toolbar-link"), NO_SIZE), "cn-button-size-sm"],
  ["toolbar", `${slot("toolbar")} ${slot("toggle")}${not(".toggle-lg")}`, "cn-toggle-size-sm"],
  ["toolbar", slot("toolbar-link"), "text-muted-foreground"],
  [
    "toolbar",
    slot("toolbar-separator"),
    "shrink-0 bg-border data-horizontal:h-4 data-horizontal:w-px data-vertical:h-px data-vertical:w-full",
  ],
  [
    "file-input",
    slot("file-input-dropzone"),
    "cn-empty flex w-full min-w-0 flex-1 flex-col items-center justify-center text-center text-balance border-dashed",
  ],
  [
    "file-input",
    slot("file-input-item"),
    "cn-item cn-item-variant-outline cn-item-size-sm flex flex-wrap items-center",
  ],
  ["tree", slot("tree-item"), `cn-dropdown-menu-item ${MENU_ITEM}`],
  ["timeline", slot("timeline-title"), "text-sm font-medium"],
  [
    "timeline",
    slots("timeline-description", "timeline-time").join(", "),
    "text-sm text-muted-foreground",
  ],
]

export default [
  ...button,
  ...elements,
  ...forms,
  ...disclosure,
  ...overlays,
  ...controls,
  ...floating,
  ...composite,
  ...rest,
].map(([c, s, cls]) => ({
  c,
  s,
  cls,
}))
