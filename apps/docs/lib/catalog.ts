/**
 * OrbisUI's catalog: the one list the docs overviews, the sidebar badges and the landing page
 * read, so they never disagree.
 *
 * - Components mirror UI SDK's own catalog: every UI SDK component that renders parts, alphabetical,
 *   at the same slug UI SDK uses. OrbisUI styles them automatically through data-slot.
 * - Elements are OrbisUI's own class-based pieces: plain HTML for things UI SDK has no
 *   behavior for (a card, a badge, typography).
 */

export type Entry = { slug: string; name: string; description: string }

const e = (slug: string, name: string, description: string): Entry => ({ slug, name, description })

/**
 * Every UI SDK component that renders parts, alphabetical, as UI SDK lists them. Preferences is
 * left out: it only writes data attributes, so there is nothing to style.
 */
export const COMPONENTS: Entry[] = [
  e("accordion", "Accordion", "Stacked headings that open their panels."),
  e(
    "alert-dialog",
    "Alert Dialog",
    "A dialog that asks for confirmation before something happens.",
  ),
  e("autocomplete", "Autocomplete", "A text field with suggestions in a popup list."),
  e("avatar", "Avatar", "A picture with a fallback while it loads, alone or in a group."),
  e("button", "Button", "shadcn/ui's button variants and sizes, including icon buttons."),
  e("calendar", "Calendar", "A month grid for picking one date, several, or a range."),
  e("carousel", "Carousel", "Slides with scroll snapping, controls and indicators."),
  e("checkbox", "Checkbox", "A box with a check, an indeterminate state and a group layout."),
  e("collapsible", "Collapsible", "One panel that opens and closes under its trigger."),
  e("color-picker", "Color Picker", "An area, sliders, swatches and a field for any CSS color."),
  e("combobox", "Combobox", "A field that filters a popup list as you type."),
  e("command", "Command", "A searchable palette of actions and pages."),
  e("date-input", "Date Input", "A date typed one segment at a time."),
  e("date-picker", "Date Picker", "A date field with a calendar popup."),
  e("dialog", "Dialog", "A centered surface over a dimmed page."),
  e("drawer", "Drawer", "A sheet that slides in from any edge."),
  e("field", "Field", "Label, control, description and error, laid out and wired together."),
  e("file-input", "File Input", "A drop zone and file list for choosing files."),
  e("hover-card", "Hover Card", "A preview card that opens on hover or focus."),
  e("image-cropper", "Image Cropper", "A movable, resizable crop area over an image."),
  e("input", "Input", "A text field, with clear and invalid states."),
  e("label", "Label", "The name of a control, with required and disabled styles."),
  e("listbox", "Listbox", "An always-visible list of selectable options."),
  e("menu", "Menu", "Actions, checkboxes, radios and shortcuts in a popup."),
  e("menubar", "Menubar", "A row of application menus."),
  e("meter", "Meter", "A bar for a value within a known range."),
  e("navigation-menu", "Navigation Menu", "Site links grouped in panels under a row of triggers."),
  e("number-input", "Number Input", "A number field with stepper buttons."),
  e("otp-input", "OTP Input", "One box per character for one-time codes."),
  e("pagination", "Pagination", "Page links with previous and next."),
  e("password-input", "Password Input", "A password field with a show and hide button."),
  e("popover", "Popover", "A floating surface beside its trigger."),
  e("progress", "Progress", "A bar for a task's progress, or an indeterminate state."),
  e("radio", "Radio", "A group of round options where one is chosen."),
  e("rating", "Rating", "A row of stars, whole or half."),
  e("resizable", "Resizable", "Panels with draggable handles between them."),
  e("scroll-area", "Scroll Area", "Thin, themed scrollbars over native scrolling."),
  e("segmented-control", "Segmented Control", "A row of options with a sliding indicator."),
  e("select", "Select", "A trigger and popup list for one value or several."),
  e("separator", "Separator", "A horizontal or vertical divider."),
  e("slider", "Slider", "A track with one or two draggable thumbs."),
  e("switch", "Switch", "An on and off toggle with a sliding thumb."),
  e("tabs", "Tabs", "Tabs on a muted track, or underlined with the line variant."),
  e("textarea", "Textarea", "A multi-line text field that can grow as you type."),
  e("time-input", "Time Input", "A time typed one segment at a time."),
  e("timeline", "Timeline", "Dated events in order, like an activity feed."),
  e("toast", "Toast", "Stacked notifications with actions."),
  e("toggle", "Toggle", "A button that stays pressed, alone or in a group."),
  e("token-input", "Token Input", "Text mixed with chips for people, tags and files."),
  e("toolbar", "Toolbar", "A row of buttons, toggles and fields with one tab stop."),
  e("tooltip", "Tooltip", "A small inverted label on hover and focus."),
  e("tree", "Tree", "An expandable hierarchy of files or pages."),
  e("trigger-menu", "Trigger Menu", "Suggestions at the caret after @, / or #."),
  e("waterfall", "Waterfall", "Spans on a shared time axis, like a trace."),
]

/** OrbisUI's class-based elements, alphabetical. */
export const ELEMENTS: Entry[] = [
  e("alert", "Alert", "A callout for important information and errors."),
  e("badge", "Badge", "A short label in shadcn/ui's variants."),
  e("card", "Card", "A surface with a header, content and footer."),
  e("kbd", "Kbd", "A keyboard key or shortcut."),
  e("skeleton", "Skeleton", "A pulsing placeholder while content loads."),
  e("spinner", "Spinner", "A small loading indicator."),
  e("table", "Table", "Rows of data, with a header, body and caption."),
]

export const hrefOf = (kind: "components" | "elements", entry: Entry) =>
  `/docs/${kind}/${entry.slug}`
