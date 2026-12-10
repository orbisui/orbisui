import Link from "next/link"
import { COMPONENTS, ELEMENTS, type Entry, hrefOf } from "@/lib/catalog"

/**
 * The overview for components or elements: every entry, alphabetical, in hairline cells
 * (name and one line), the way UI SDK lists its own components.
 */
export function Catalog({ kind }: { kind: "components" | "elements" }) {
  const list = kind === "components" ? COMPONENTS : ELEMENTS
  return (
    <div className="not-prose my-8 flex flex-col gap-4">
      <p className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-fd-muted-foreground text-xs uppercase tracking-[0.06em]">
        <span>
          <span className="text-fd-foreground">{list.length}</span> styled
        </span>
      </p>
      <ul className="grid gap-px overflow-hidden rounded-xl border bg-fd-border sm:grid-cols-2">
        {list.map((item) => (
          <li key={item.slug} className="bg-fd-background">
            <CatalogCell kind={kind} item={item} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function CatalogCell({ kind, item }: { kind: "components" | "elements"; item: Entry }) {
  return (
    <Link
      href={hrefOf(kind, item)}
      className="group flex h-full flex-col gap-1 p-4 transition-colors hover:bg-fd-accent/60"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="font-medium text-sm">{item.name}</span>
        <span
          aria-hidden
          className="text-fd-muted-foreground transition-transform group-hover:translate-x-0.5"
        >
          →
        </span>
      </span>
      <span className="text-fd-muted-foreground text-sm leading-relaxed">{item.description}</span>
    </Link>
  )
}
