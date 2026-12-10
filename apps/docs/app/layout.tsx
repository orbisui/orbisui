import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { keywords, siteDescription, siteName, siteTitle, siteUrl, xHandle } from "@/lib/site"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { template: `%s · ${siteName}`, default: siteTitle },
  description: siteDescription,
  applicationName: siteName,
  keywords,
  authors: [{ name: "OrbisUI contributors", url: "https://github.com/orbisui/orbisui" }],
  creator: siteName,
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName,
    locale: "en_US",
    url: "/",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    site: xHandle,
    creator: xHandle,
    title: siteTitle,
    description: siteDescription,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
}

/**
 * Bare root: no CSS here, so /bare can show UI SDK with no OrbisUI at all. The font variables
 * are only custom properties; they sit on <html> so code blocks and portaled popups reach them.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  )
}
