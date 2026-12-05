export const SITE_URL = "https://www.unitsconverter.xyz"
export const SITE_NAME = "Units Converter"
export const SITE_OWNER = "Timchosen Uzua"
export const SITE_DESCRIPTION =
  "Convert length, weight, temperature, volume, and more. Exact SI and US customary factors, formulas, worked examples, and conversion tables."
export const CONTENT_UPDATED = "2026-12-05"

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_URL
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`
}

export const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
}
