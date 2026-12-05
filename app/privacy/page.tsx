import type { Metadata } from "next"
import PageShell from "@/components/page-shell"
import { SITE_NAME, SITE_OWNER, absoluteUrl } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `${SITE_NAME} does not require an account. Conversions run in your browser. Hosting and logs are handled by Vercel.`,
  alternates: { canonical: absoluteUrl("/privacy") },
}

export default function PrivacyPage() {
  return (
    <PageShell title="Privacy Policy" subtitle={`How ${SITE_NAME} handles data`}>
      <article className="max-w-3xl mx-auto space-y-4 text-muted-foreground">
        <p>
          {SITE_NAME} is operated by {SITE_OWNER}. You can convert units without creating an account or sending us a
          value to store.
        </p>
        <p>
          The conversion math runs in your browser after the page loads. Formula, example, and table values are also
          written into the HTML so search engines and answer engines can read them.
        </p>
        <p>
          The site is hosted on Vercel. Vercel may collect standard request logs (IP address, user agent, URL) to
          operate the service. If analytics scripts are enabled, they record page views, not the numbers you type.
        </p>
        <p>
          We do not sell personal information. If you email us, we keep that message long enough to reply.
        </p>
        <p>Last updated: 5 December 2026.</p>
      </article>
    </PageShell>
  )
}
