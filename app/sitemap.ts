import type { MetadataRoute } from "next"
import { getAllCategories, getAllConversionPairs } from "@/lib/conversion-data"
import { CONTENT_UPDATED, SITE_URL } from "@/lib/site"

const POPULAR = new Set([
  "/convert/length/centimeter-to-inch",
  "/convert/length/inch-to-centimeter",
  "/convert/weight/kilogram-to-pound",
  "/convert/weight/pound-to-kilogram",
  "/convert/temperature/celsius-to-fahrenheit",
  "/convert/temperature/fahrenheit-to-celsius",
  "/convert/length/kilometer-to-mile",
  "/convert/length/mile-to-kilometer",
  "/convert/length/meter-to-foot",
  "/convert/length/foot-to-meter",
  "/convert/volume/liter-to-gallon",
  "/convert/speed/kilometer-per-hour-to-mile-per-hour",
  "/convert/digital/megabyte-to-gigabyte",
])

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${CONTENT_UPDATED}T00:00:00.000Z`)

  const routes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/search`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ]

  for (const category of getAllCategories()) {
    routes.push({
      url: `${SITE_URL}/convert/${category.slug}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  }

  for (const { category, from, to } of getAllConversionPairs()) {
    const path = `/convert/${category.slug}/${from.id}-to-${to.id}`
    routes.push({
      url: `${SITE_URL}${path}`,
      lastModified,
      changeFrequency: "monthly",
      priority: POPULAR.has(path) ? 0.9 : 0.6,
    })
  }

  return routes
}
