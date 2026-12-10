import { readFileSync } from "node:fs"
import AxeBuilder from "@axe-core/playwright"
import { expect, type Page, test } from "@playwright/test"

/**
 * The slots OrbisUI styles, from the built package's metadata. The contract covers these, plus
 * helper slots outside any component (`stack`, `row`). Parts OrbisUI leaves alone, like the
 * hidden native inputs behind a checkbox or select, differ between adapters and aren't compared.
 */
const meta = JSON.parse(
  readFileSync(new URL("../packages/orbisui/dist/metadata.json", import.meta.url), "utf8"),
) as { components: Record<string, { slots: string[] }> }
const compared = [
  ...new Set(Object.values(meta.components).flatMap((c) => c.slots)),
  ...["stack", "row"],
]
// Adapter bookkeeping, not state OrbisUI styles: Angular and Web Components mark text parts.
const ignoredAttributes = [
  "data-slot",
  "data-testid",
  "data-starting-style",
  "data-ending-style",
  "data-text",
]
/** The data-slot contract of every visible part OrbisUI styles: slot names and states, no tags. */
async function contract(page: Page) {
  const lines = await page.evaluate(
    ({ compared, ignoredAttributes }) =>
      [...document.querySelectorAll("[data-slot]")]
        .filter((el) => !el.closest("[hidden]"))
        .filter((el) => compared.includes(el.getAttribute("data-slot") ?? ""))
        .map((el) => {
          const state = [...el.attributes]
            .filter((a) => a.name.startsWith("data-") && !ignoredAttributes.includes(a.name))
            .map((a) => (a.value ? `${a.name}=${a.value}` : a.name))
            .sort()
          return [el.getAttribute("data-slot"), ...state].join(" ")
        }),
    { compared, ignoredAttributes },
  )
  return `${lines.join("\n")}\n`
}

const style = (page: Page, selector: string, props: string[]) =>
  page
    .locator(selector)
    .first()
    .evaluate((el, props) => {
      const cs = getComputedStyle(el)
      return Object.fromEntries(props.map((p) => [p, cs.getPropertyValue(p)]))
    }, props)

async function openDialog(page: Page) {
  await page.locator('[data-slot="dialog-trigger"]').click()
  const content = page.locator('[data-slot="dialog-content"]')
  await expect(content).toHaveAttribute("data-open", "")
  await expect(content).not.toHaveAttribute("data-starting-style")
  await expect.poll(() => content.evaluate((el) => el.getAnimations().length)).toBe(0)
}

test.beforeEach(async ({ page }) => {
  await page.goto("/")
  await expect(page.locator('[data-testid="buttons"] [data-slot="button"]')).toHaveCount(10)
  // Tabs measure the selected tab after mount; wait for the indicator to have a position.
  await expect(page.locator('[data-slot="tabs-indicator"]')).toHaveAttribute("data-visible", "")
  // Web components get their data-slot when they upgrade, after first paint, so let that settle.
  await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0)
})

test("renders the same data-slot contract as every other framework", async ({ page }) => {
  expect(await contract(page)).toMatchSnapshot("contract-closed.txt")
  await openDialog(page)
  expect(await contract(page)).toMatchSnapshot("contract-open.txt")
})

test("styles UI SDK parts with no classes", async ({ page }) => {
  // Default button: shadcn primary, field height, field radius.
  expect(
    await style(page, '[data-slot="button"]', [
      "background-color",
      "color",
      "height",
      "border-radius",
    ]),
  ).toEqual({
    "background-color": "oklch(0.205 0 0)",
    color: "oklch(0.985 0 0)",
    height: "36px",
    "border-radius": "8px",
  })
  expect(
    await style(page, '[data-slot="input"]', ["height", "border-top-color", "border-radius"]),
  ).toEqual({
    height: "36px",
    "border-top-color": "oklch(0.922 0 0)",
    "border-radius": "8px",
  })
  // Variant classes are shadcn/ui's: outline is bg-background, destructive is bg-destructive/10.
  const outline = page.locator('[data-slot="button"].btn-outline').first()
  expect(await outline.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("oklch(1 0 0)")
  const destructive = page.locator('[data-slot="button"].btn-destructive')
  expect(await destructive.evaluate((el) => getComputedStyle(el).backgroundColor)).toMatch(
    /^oklab\(0\.577 .* \/ 0\.1\)$/,
  )
  expect(await destructive.evaluate((el) => getComputedStyle(el).color)).toBe(
    "oklch(0.577 0.245 27.325)",
  )
})

test("styles choices, the select trigger, tabs and elements", async ({ page }) => {
  // Checked controls fill with the primary.
  expect(
    await style(page, '[data-slot="checkbox"][data-checked]', ["background-color", "width"]),
  ).toEqual({ "background-color": "oklch(0.205 0 0)", width: "16px" })
  // rounded-full is calc(infinity * 1px), which browsers clamp to a very large length.
  const sw = await style(page, '[data-slot="switch"][data-checked]', [
    "background-color",
    "border-radius",
  ])
  expect(sw["background-color"]).toBe("oklch(0.205 0 0)")
  expect(Number.parseFloat(sw["border-radius"])).toBeGreaterThanOrEqual(9999)
  // The select trigger shares the field look.
  expect(
    await style(page, '[data-slot="select-trigger"]', [
      "height",
      "border-top-color",
      "border-radius",
    ]),
  ).toEqual({
    height: "36px",
    "border-top-color": "oklch(0.922 0 0)",
    "border-radius": "8px",
  })
  // As in shadcn/ui, the selected tab is filled and UI SDK's sliding indicator is hidden.
  expect(await style(page, '[data-slot="tabs-tab"][data-selected]', ["background-color"])).toEqual({
    "background-color": "oklch(1 0 0)",
  })
  await expect(page.locator('[data-slot="tabs-indicator"]')).toBeHidden()
  // Class-based elements.
  expect(await style(page, ".card", ["border-radius"])).toEqual({ "border-radius": "14px" })
  expect(await style(page, ".badge-secondary", ["background-color"])).toEqual({
    "background-color": "oklch(0.97 0 0)",
  })
})

test("styles the dialog surface, backdrop and icon close", async ({ page }) => {
  await openDialog(page)
  expect(
    await style(page, '[data-slot="dialog-content"]', [
      "position",
      "border-radius",
      "padding-top",
      "background-color",
    ]),
  ).toEqual({
    position: "fixed",
    "border-radius": "14px",
    "padding-top": "24px",
    "background-color": "oklch(1 0 0)",
  })
  expect(
    await style(page, '[data-slot="dialog-backdrop"]', ["position", "background-color"]),
  ).toMatchObject({ position: "fixed" })
  // shadcn/ui's vega overlay: bg-black/10, with a backdrop blur.
  expect(
    (await style(page, '[data-slot="dialog-backdrop"]', ["background-color"]))["background-color"],
  ).toMatch(/^oklab\(0 .* \/ 0\.1\)$/)
  expect(
    await style(page, '[data-slot="dialog-close"][aria-label]', ["position", "width"]),
  ).toEqual({
    position: "absolute",
    width: "32px",
  })
})

test("looks the same as React", async ({ page }) => {
  const shot = { animations: "disabled", fullPage: true } as const
  await page.evaluate(() => document.fonts.ready)
  await expect(page).toHaveScreenshot("kitchen-closed.png", shot)
  await openDialog(page)
  await page.locator('[data-slot="dialog-trigger"]').blur()
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await expect(page).toHaveScreenshot("kitchen-dialog.png", shot)
})

test("opens the select list the same way as React", async ({ page }) => {
  await page.evaluate(() => document.fonts.ready)
  await page.locator('[data-slot="select-trigger"]').click()
  const content = page.locator('[data-slot="select-content"]')
  await expect(content).toHaveAttribute("data-open", "")
  await expect.poll(() => content.evaluate((el) => el.getAnimations().length)).toBe(0)
  await page.keyboard.press("ArrowDown")
  await expect(page.locator('[data-slot="select-item"][data-highlighted]')).toHaveCount(1)
  await expect(page).toHaveScreenshot("kitchen-select-open.png", {
    animations: "disabled",
    fullPage: true,
  })
})

test("has no accessibility violations from OrbisUI's colors", async ({ page }) => {
  // shadcn/ui's destructive button (text-destructive on bg-destructive/10) is just under AA
  // contrast in its default theme. OrbisUI keeps shadcn/ui's values, so it's left out here.
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa"])
    .exclude(".btn-destructive")
    .analyze()
  expect(
    results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`),
  ).toEqual([])
})
