import type { Metadata } from "next"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import PageShell from "@/components/page-shell"
import { searchConversions } from "@/lib/search-conversions"
import { absoluteUrl } from "@/lib/site"

export const metadata: Metadata = {
  title: "Search conversions",
  description: "Find a unit conversion by name, symbol, or query such as cm to inches.",
  alternates: { canonical: absoluteUrl("/search") },
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q = "" } = await searchParams
  const query = q.trim()
  const hits = query ? searchConversions(query) : []

  return (
    <PageShell title="Search conversions" subtitle="Try cm to inches, kg to lbs, or celsius to fahrenheit">
      <div className="max-w-2xl mx-auto space-y-6">
        <form action="/search" method="get" className="flex gap-2">
          <Input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="cm to inches"
            className="flex-1"
            aria-label="Search conversions"
          />
          <button type="submit" className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium">
            Search
          </button>
        </form>

        {query && hits.length === 0 ? (
          <p className="text-muted-foreground">No conversions matched &quot;{query}&quot;. Try a unit name and the word to.</p>
        ) : null}

        <ul className="space-y-3">
          {hits.map((hit) => (
            <li key={hit.href}>
              <Link href={hit.href} className="text-primary hover:underline font-medium">
                {hit.title}
              </Link>
              <p className="text-sm text-muted-foreground">{hit.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  )
}
