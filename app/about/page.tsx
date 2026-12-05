import type { Metadata } from "next"
import Link from "next/link"
import PageShell from "@/components/page-shell"
import { SITE_NAME, SITE_OWNER, absoluteUrl } from "@/lib/site"

export const metadata: Metadata = {
  title: "About",
  description: `${SITE_NAME} is a free unit conversion site by ${SITE_OWNER}. Exact SI and US customary factors, with formulas and tables on every conversion page.`,
  alternates: { canonical: absoluteUrl("/about") },
}

export default function AboutPage() {
  return (
    <PageShell title={`About ${SITE_NAME}`} subtitle={`Built by ${SITE_OWNER}`}>
      <article className="max-w-3xl mx-auto space-y-4 text-muted-foreground">
        <p>
          {SITE_NAME} is a free calculator for everyday measurement conversions: length, weight, temperature, volume,
          area, speed, digital storage, and more.
        </p>
        <p>
          Each pair of units has its own page so you can search for queries such as &quot;cm to inches&quot; and land on
          a formula, a worked example, and a table of common values. Conversion factors use SI definitions and
          international agreements (for example 1 inch = 2.54 cm exactly).
        </p>
        <p>
          The project is maintained by {SITE_OWNER}. There is no account, and the calculators are free to use.
        </p>
        <p>
          Questions: see the{" "}
          <Link href="/contact" className="text-primary hover:underline">
            contact page
          </Link>
          .
        </p>
      </article>
    </PageShell>
  )
}
