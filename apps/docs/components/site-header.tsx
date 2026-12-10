"use client"

import { usePathname } from "fumadocs-core/framework"
import Link from "fumadocs-core/link"
import { FullSearchTrigger, SearchTrigger } from "fumadocs-ui/layouts/shared/slots/search-trigger"
import { ThemeSwitch } from "fumadocs-ui/layouts/shared/slots/theme-switch"
import { type ReactNode, useState } from "react"
import { OrbisLockup } from "@/components/brand/logo"
import { repo, xHandle, xUrl } from "@/lib/site"

/** The site sections, in header order. `nested` marks a section whose subpages count as active. */
export const NAV_LINKS = [
  { text: "Docs", url: "/docs" },
  { text: "Components", url: "/docs/components", nested: true },
  { text: "Elements", url: "/docs/elements", nested: true },
  { text: "Styles", url: "/docs/styles" },
  { text: "Theming", url: "/docs/theming" },
]

function isActive(pathname: string, link: (typeof NAV_LINKS)[number]) {
  const path = pathname.replace(/\/$/, "")
  return path === link.url || (link.nested === true && path.startsWith(`${link.url}/`))
}

export function GitHubIcon(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
    </svg>
  )
}

export function XIcon(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.9 1.2h3.7l-8 9.2 9.4 12.4h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L.1 1.2h7.6l5.2 6.9 6-6.9Zm-1.3 19.4h2L6.5 3.3H4.3l13.3 17.3Z" />
    </svg>
  )
}

const iconLink =
  "inline-flex size-9 items-center justify-center rounded-md text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"

/**
 * The one header every page shares: logo, then the site sections on the left; search, theme,
 * GitHub and X on the right. Docs pass `className` for their grid and `mobile` for the sidebar button.
 */
export function SiteHeader({ className = "", mobile }: { className?: string; mobile?: ReactNode }) {
  const pathname = usePathname()
  const [menu, setMenu] = useState(false)

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-fd-background/80 backdrop-blur-lg ${className}`}
    >
      <div className="mx-auto flex h-14 w-full max-w-[97rem] items-center gap-2 px-4 md:px-6">
        <Link href="/" aria-label="OrbisUI home" className="me-4 inline-flex items-center">
          <OrbisLockup className="text-[17px]" />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 max-md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.url}
              href={link.url}
              data-active={isActive(pathname, link)}
              className="text-sm text-fd-muted-foreground transition-colors hover:text-fd-accent-foreground data-[active=true]:font-medium data-[active=true]:text-fd-foreground"
            >
              {link.text}
            </Link>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-1">
          <FullSearchTrigger
            hideIfDisabled
            className="me-1 w-56 rounded-md ps-2.5 max-md:hidden lg:w-64"
          />
          <SearchTrigger hideIfDisabled className="p-2 md:hidden" />
          <ThemeSwitch className="me-1 max-md:hidden" />
          <a href={repo} target="_blank" rel="noreferrer" aria-label="GitHub" className={iconLink}>
            <GitHubIcon className="size-4" />
          </a>
          <a
            href={xUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${xHandle} on X`}
            className={iconLink}
          >
            <XIcon className="size-3.5" />
          </a>
          {mobile ?? (
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => setMenu((v) => !v)}
              className={`${iconLink} md:hidden`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                className="size-4"
                aria-hidden="true"
              >
                <path d={menu ? "M6 6l12 12M18 6 6 18" : "M4 8h16M4 16h16"} />
              </svg>
            </button>
          )}
        </div>
      </div>

      {menu && !mobile ? (
        <nav aria-label="Main" className="flex flex-col border-t px-4 py-2 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.url}
              href={link.url}
              data-active={isActive(pathname, link)}
              onClick={() => setMenu(false)}
              className="py-2 text-sm text-fd-muted-foreground data-[active=true]:font-medium data-[active=true]:text-fd-foreground"
            >
              {link.text}
            </Link>
          ))}
          <ThemeSwitch className="my-2 w-fit" />
        </nav>
      ) : null}
    </header>
  )
}
