// Spike B probe: prints the data-slot contract a page renders, closed and with the dialog open.
import { chromium } from "@playwright/test"

const url = process.argv[2]
const browser = await chromium.launch({ channel: process.env.CI ? undefined : "chrome" })
const page = await browser.newPage()
await page.goto(url)
await page.waitForSelector('[data-slot="button"]')
const dump = () =>
  page.evaluate(() =>
    [...document.querySelectorAll("[data-slot]")].map((el) => {
      const attrs = [...el.attributes]
        .filter(
          (a) => a.name.startsWith("data-") && a.name !== "data-slot" && a.name !== "data-testid",
        )
        .map((a) => (a.value ? `${a.name}=${a.value}` : a.name))
      return `${el.tagName.toLowerCase()}[${el.getAttribute("data-slot")}] ${attrs.join(" ")}`.trim()
    }),
  )
console.log((await dump()).join("\n"))
await page.locator('[data-slot="dialog-trigger"]').click()
await page.waitForSelector('[data-slot="dialog-content"][data-open]')
await page.waitForTimeout(800)
console.log(`--- open ---\n${(await dump()).filter((l) => l.includes("dialog")).join("\n")}`)
const cs = await page.evaluate(() => {
  const s = (sel, props) => {
    const el = document.querySelector(sel)
    const c = getComputedStyle(el)
    return Object.fromEntries(props.map((p) => [p, c.getPropertyValue(p)]))
  }
  return {
    button: s('[data-slot="button"]', ["background-color", "color", "height", "border-radius"]),
    content: s('[data-slot="dialog-content"]', [
      "background-color",
      "border-radius",
      "padding-top",
      "position",
      "width",
    ]),
    backdrop: s('[data-slot="dialog-backdrop"]', ["background-color", "position"]),
    iconClose: s('[data-slot="dialog-close"][aria-label]', ["position", "top", "right", "width"]),
  }
})
console.log(JSON.stringify(cs, null, 1))
await page.screenshot({ path: process.argv[3] ?? "probe.png" })
await browser.close()
