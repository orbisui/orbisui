import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { siteUrl } from "./site"

export const ogSize = { width: 1200, height: 630 }
export const ogContentType = "image/png"

const fonts = join(process.cwd(), "node_modules/geist/dist/fonts")
const read = (file: string) => readFile(join(fonts, file))

/** A social card in the site's look: dark, hairline frame, the mark, a lime accent. */
export async function ogImage({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  const [semibold, regular, mono, mark] = await Promise.all([
    read("geist-sans/Geist-SemiBold.ttf"),
    read("geist-sans/Geist-Regular.ttf"),
    read("geist-mono/GeistMono-Regular.ttf"),
    readFile(join(process.cwd(), "public/brand/orbisui-mark-dark.svg")),
  ])
  const host = new URL(siteUrl).host
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#09090b",
        color: "#fafafa",
        padding: 40,
        fontFamily: "Geist",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          border: "1px solid #27272a",
          padding: "56px 64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* biome-ignore lint/performance/noImgElement: rendered to PNG by next/og */}
          <img
            alt=""
            width={56}
            height={56}
            src={`data:image/svg+xml;base64,${mark.toString("base64")}`}
          />
          <span style={{ fontSize: 34, fontWeight: 600, letterSpacing: "-0.03em" }}>OrbisUI</span>
          {eyebrow ? (
            <span
              style={{
                marginLeft: 12,
                fontFamily: "Geist Mono",
                fontSize: 20,
                color: "#a1a1aa",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              {eyebrow}
            </span>
          ) : null}
        </div>
        <div
          style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}
        >
          <div
            style={{
              fontSize: title.length > 40 ? 64 : 80,
              fontWeight: 600,
              lineHeight: 1.02,
              letterSpacing: "-0.045em",
              maxWidth: 980,
            }}
          >
            {title}
          </div>
          <div style={{ width: 120, height: 8, background: "#a3e635", marginTop: 28 }} />
          {description ? (
            <div
              style={{
                marginTop: 28,
                fontSize: 28,
                lineHeight: 1.4,
                color: "#a1a1aa",
                maxWidth: 940,
              }}
            >
              {description.length > 150 ? `${description.slice(0, 147)}…` : description}
            </div>
          ) : null}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "Geist Mono",
            fontSize: 22,
            color: "#71717a",
          }}
        >
          <span>{host}</span>
          <span>@plugin "orbisui";</span>
        </div>
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: semibold, weight: 600 },
        { name: "Geist", data: regular, weight: 400 },
        { name: "Geist Mono", data: mono, weight: 400 },
      ],
    },
  )
}
