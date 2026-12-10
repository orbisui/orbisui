import { ogContentType, ogImage, ogSize } from "@/lib/og"

export const alt = "OrbisUI: shadcn/ui styles for UI SDK, as one Tailwind CSS plugin"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({
    title: "shadcn/ui styles for every UI SDK component",
    description:
      "One Tailwind CSS v4 plugin. React, Vue, Svelte, Solid, Angular and Web Components. No wrappers, no runtime JavaScript.",
  })
}
