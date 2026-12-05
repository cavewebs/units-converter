import Link from "next/link"
import type { Metadata } from "next"
import PageShell from "@/components/page-shell"

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page is not on Units Converter. Try a popular conversion or search from the homepage.",
  robots: { index: false, follow: true },
}

const popular = [
  { href: "/convert/length/centimeter-to-inch", label: "CM to inches" },
  { href: "/convert/length/inch-to-centimeter", label: "Inches to CM" },
  { href: "/convert/weight/kilogram-to-pound", label: "KG to pounds" },
  { href: "/convert/temperature/celsius-to-fahrenheit", label: "Celsius to Fahrenheit" },
  { href: "/convert/length/kilometer-to-mile", label: "KM to miles" },
  { href: "/convert/volume/liter-to-gallon", label: "Liters to gallons" },
]

export default function NotFound() {
  return (
    <PageShell title="Page not found" subtitle="That URL is not a conversion we publish.">
      <div className="max-w-2xl mx-auto space-y-6">
        <p className="text-muted-foreground">
          Use a category page, or jump to a common conversion. Aliases such as /cm-to-inches redirect to the canonical
          calculator when we recognize both units.
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {popular.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-primary hover:underline font-medium">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <p>
          <Link href="/" className="text-primary hover:underline">
            Back to the homepage
          </Link>
          {" · "}
          <Link href="/search" className="text-primary hover:underline">
            Search conversions
          </Link>
        </p>
      </div>
    </PageShell>
  )
}
