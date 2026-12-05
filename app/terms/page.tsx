import type { Metadata } from "next"
import PageShell from "@/components/page-shell"
import { SITE_NAME, SITE_OWNER, absoluteUrl } from "@/lib/site"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Free use of ${SITE_NAME} conversion calculators. Factors follow SI and customary definitions; verify critical work independently.`,
  alternates: { canonical: absoluteUrl("/terms") },
}

export default function TermsPage() {
  return (
    <PageShell title="Terms of Service" subtitle={`Using ${SITE_NAME}`}>
      <article className="max-w-3xl mx-auto space-y-4 text-muted-foreground">
        <p>
          {SITE_NAME} is provided by {SITE_OWNER} as a free conversion tool. You may use the calculators and pages for
          personal or commercial reference.
        </p>
        <p>
          Factors follow published SI definitions and international agreements where they exist (for example the 1959
          inch definition of 2.54 cm). Calendar units such as month and year use a 365-day year. Digital storage uses
          decimal SI prefixes (1 kB = 1,000 bytes), not binary kibibytes.
        </p>
        <p>
          Results are for general information. For engineering, medical, legal, or safety-critical work, confirm the
          conversion with a primary standard before you rely on it.
        </p>
        <p>
          The site is offered as-is, without warranties. We may change pages, URLs, or factors when a definition is
          corrected.
        </p>
        <p>Last updated: 5 December 2026.</p>
      </article>
    </PageShell>
  )
}
