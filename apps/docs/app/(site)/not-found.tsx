import { HomeLayout } from "fumadocs-ui/layouts/home"
import Link from "next/link"
import { baseOptions } from "@/lib/layout.shared"

export default function NotFound() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-24 text-center">
        <p className="font-mono text-muted-foreground text-xs uppercase tracking-[0.08em]">404</p>
        <h1 className="font-medium text-3xl tracking-[-0.035em]">This page could not be found.</h1>
        <div className="flex flex-wrap justify-center gap-2">
          <Link href="/" className="btn press rounded-none">
            Home
          </Link>
          <Link href="/docs" className="btn btn-outline press rounded-none">
            Read the docs
          </Link>
        </div>
      </main>
    </HomeLayout>
  )
}
