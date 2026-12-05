import type { Metadata } from "next"
import PageShell from "@/components/page-shell"
import { SITE_NAME, SITE_OWNER, absoluteUrl } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_OWNER} about ${SITE_NAME}, conversion factors, or a broken page.`,
  alternates: { canonical: absoluteUrl("/contact") },
}

export default function ContactPage() {
  return (
    <PageShell title="Contact" subtitle={`Reach ${SITE_OWNER}`}>
      <article className="max-w-3xl mx-auto space-y-4 text-muted-foreground">
        <p>
          For questions about {SITE_NAME}, a wrong factor, or a page that should exist, email{" "}
          <a href="mailto:timchosen@gmail.com" className="text-primary hover:underline">
            timchosen@gmail.com
          </a>
          .
        </p>
        <p>
          Include the URL you used (for example /convert/length/centimeter-to-inch) and the values you expected. Alias
          URLs such as /cm-to-inches should redirect to that canonical page.
        </p>
      </article>
    </PageShell>
  )
}
