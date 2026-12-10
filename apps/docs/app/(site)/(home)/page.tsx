import Link from "next/link"
import metadata from "orbisui/metadata.json"
import { OrbisLockup } from "@/components/brand/logo"
import { Bento } from "@/components/landing/bento"
import { Faq } from "@/components/landing/faq"
import { Features } from "@/components/landing/features"
import { Gap, Head, Row, Title } from "@/components/landing/frame"
import { Hero } from "@/components/landing/hero"
import { Install } from "@/components/landing/install"
import { COMPONENTS } from "@/lib/catalog"
import { repo, siteDescription, siteName, siteUrl, xHandle, xUrl } from "@/lib/site"

const FOOTER = [
  {
    title: "Docs",
    links: [
      ["Introduction", "/docs"],
      ["Installation", "/docs/installation"],
      ["Plugin options", "/docs/plugin"],
      ["Tokens", "/docs/tokens"],
      ["Theming", "/docs/theming"],
      ["Styles", "/docs/styles"],
      ["Frameworks", "/docs/frameworks"],
    ],
  },
  {
    title: "Components",
    links: [
      ["Overview", "/docs/components"],
      ["Button", "/docs/components/button"],
      ["Select", "/docs/components/select"],
      ["Dialog", "/docs/components/dialog"],
      ["Elements", "/docs/elements"],
    ],
  },
  {
    title: "Project",
    links: [
      ["GitHub", repo],
      [`X ${xHandle}`, xUrl],
      ["llms.txt", "/llms.txt"],
      ["UI SDK", "https://ui-sdk.dev"],
    ],
  },
] as const

const classes = Object.fromEntries(
  Object.entries(metadata.components).map(([name, c]) => [name, c.classes.length]),
)

// Structured data for search engines: the site, and the package as a free code library.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: "en",
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${siteUrl}/#software`,
      name: siteName,
      description: siteDescription,
      url: siteUrl,
      codeRepository: repo,
      programmingLanguage: ["CSS", "JavaScript"],
      runtimePlatform: "Tailwind CSS v4",
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
      sameAs: [repo, "https://www.npmjs.com/package/orbisui", xUrl],
    },
  ],
}

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />
      <Hero />

      <Gap />

      <Row id="components">
        <Head
          label="Components"
          lead="Every UI SDK part,"
          title="finished on first render."
          description="These are UI SDK's own components, live, with OrbisUI and nothing else. No wrappers and no classes for the default look."
          aside={
            <Link href="/docs/components" className="btn btn-outline press shrink-0 rounded-none">
              All {COMPONENTS.length} components
            </Link>
          }
        />
        <Bento classes={classes} styled={COMPONENTS.length} total={COMPONENTS.length} />
      </Row>

      <Gap />

      <Row id="why">
        <Head
          label="Why OrbisUI"
          lead="Headless is half the job."
          title="OrbisUI is the other half."
          description="ui-sdk handles behavior, state and accessibility. OrbisUI is the look, written once for every framework."
        />
        <Features />
      </Row>

      <Gap />

      <Row id="install">
        <Head
          label="Get started"
          lead="Two steps."
          title="Or one prompt."
          description="There's no CLI and nothing to generate. Install the package and add three lines of CSS, or hand the job to your coding agent."
        />
        <Install />
      </Row>

      <Gap />

      <Row id="faq" className="grid lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-3 p-6 sm:p-10">
          <p className="font-mono text-muted-foreground text-xs uppercase tracking-[0.08em]">FAQ</p>
          <Title className="text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.08]">
            Questions, answered.
          </Title>
          <p className="text-muted-foreground leading-relaxed">
            Something missing?{" "}
            <a
              href={`${repo}/discussions`}
              className="text-foreground underline underline-offset-4"
            >
              Ask on GitHub
            </a>
            .
          </p>
        </div>
        <div className="border-t p-6 sm:p-10 lg:border-t-0 lg:border-l">
          <Faq />
        </div>
      </Row>

      <Row className="flex flex-col items-center gap-6 px-6 py-20 text-center sm:py-28">
        <Title lead="Stop hand-styling" className="text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.05]">
          headless components.
        </Title>
        <div className="flex flex-wrap justify-center gap-2">
          <Link href="/docs/installation" className="btn press rounded-none">
            Get started
          </Link>
          <a href={repo} className="btn btn-outline press rounded-none">
            Star on GitHub
          </a>
        </div>
      </Row>

      <footer>
        <Row className="grid gap-10 px-6 py-12 sm:grid-cols-[1.5fr_repeat(3,1fr)] sm:px-10">
          <div className="flex flex-col gap-3">
            <OrbisLockup className="text-xl" markClassName="size-7" />
            <p className="max-w-xs text-muted-foreground text-sm">
              The Tailwind CSS v4 plugin for UI SDK, in six frameworks.
            </p>
          </div>
          {FOOTER.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-2.5 text-sm">
              <p className="font-mono text-muted-foreground text-xs uppercase tracking-[0.08em]">
                {col.title}
              </p>
              {col.links.map(([label, href]) =>
                href.startsWith("/") ? (
                  <Link
                    key={label}
                    href={href}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {label}
                  </Link>
                ) : (
                  <a
                    key={label}
                    href={href}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {label}
                  </a>
                ),
              )}
            </nav>
          ))}
        </Row>
        <Row className="px-6 py-5 sm:px-10">
          <p className="text-muted-foreground text-xs">
            MIT licensed. Built by{" "}
            <a href={xUrl} className="text-foreground underline underline-offset-4">
              {xHandle}
            </a>
            . OrbisUI is an independent project, not affiliated with UI SDK or Vercel.
          </p>
        </Row>
      </footer>
    </main>
  )
}
