export const repo = "https://github.com/orbisui/orbisui"
export const xUrl = "https://x.com/immohammadjaved"
export const xHandle = "@immohammadjaved"

/**
 * The site's public address, for canonical URLs, the sitemap and social cards. Set
 * NEXT_PUBLIC_SITE_URL where the site is deployed; preview deployments should point it at
 * themselves or leave the production default.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://orbisui.com").replace(
  /\/$/,
  "",
)
export const siteName = "OrbisUI"
export const siteTitle = "OrbisUI: shadcn/ui styles for UI SDK, as one Tailwind CSS plugin"
export const siteDescription =
  "A Tailwind CSS v4 plugin that styles every UI SDK component like shadcn/ui, in React, Vue, Svelte, Solid, Angular and Web Components. No wrappers, no copy-paste, no runtime JavaScript."
export const keywords = [
  "UI SDK",
  "shadcn/ui",
  "Tailwind CSS plugin",
  "Tailwind CSS v4",
  "component library",
  "React components",
  "Vue components",
  "Svelte components",
  "Web Components",
  "design system",
  "headless UI",
]
