import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
  const allowAll = { userAgent: "*", allow: "/" }
  const aiBots = ["GPTBot", "OAI-SearchBot", "PerplexityBot", "ClaudeBot", "Google-Extended", "Bingbot"].map(
    (userAgent) => ({ userAgent, allow: "/" }),
  )

  return {
    rules: [allowAll, ...aiBots],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: "www.unitsconverter.xyz",
  }
}
