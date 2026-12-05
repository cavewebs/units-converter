import { getAllCategories } from "./conversion-data"
import { resolveConversion, resolveCategorySlug } from "./unit-aliases"

export type SearchHit = {
  href: string
  title: string
  description: string
}

function normalizeQuery(q: string): string {
  return q
    .trim()
    .toLowerCase()
    .replace(/[×x]/g, " to ")
    .replace(/(\S+)\s+in\s+(\S+)/g, "$1 to $2")
    .replace(/[^\wµμ°./-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

export function searchConversions(rawQuery: string, limit = 20): SearchHit[] {
  const query = normalizeQuery(rawQuery).replace(/^\d+(?:\.\d+)?\s+/, "")
  if (!query) return []

  const hits: SearchHit[] = []
  const seen = new Set<string>()

  const add = (hit: SearchHit) => {
    if (seen.has(hit.href)) return
    seen.add(hit.href)
    hits.push(hit)
  }

  const toSlug = query.replace(/\s+/g, "-")
  const resolved = resolveConversion(undefined, toSlug)
  if (resolved) {
    add({
      href: `/convert/${resolved.category.slug}/${resolved.from.id}-to-${resolved.to.id}`,
      title: `${resolved.from.name} to ${resolved.to.name}`,
      description: `${resolved.category.name} converter`,
    })
  }

  const dashed = query.replace(/\s+to\s+/g, "-to-").replace(/\s+/g, "-")
  if (dashed !== toSlug) {
    const alt = resolveConversion(undefined, dashed)
    if (alt) {
      add({
        href: `/convert/${alt.category.slug}/${alt.from.id}-to-${alt.to.id}`,
        title: `${alt.from.name} to ${alt.to.name}`,
        description: `${alt.category.name} converter`,
      })
    }
  }

  const category = resolveCategorySlug(query.replace(/\s+/g, "-"))
  if (category) {
    add({
      href: `/convert/${category.slug}`,
      title: `${category.name} converter`,
      description: category.description || `Convert ${category.name.toLowerCase()} units`,
    })
  }

  for (const cat of getAllCategories()) {
    if (cat.name.toLowerCase().includes(query) || cat.slug.includes(query.replace(/\s+/g, "-"))) {
      add({
        href: `/convert/${cat.slug}`,
        title: `${cat.name} converter`,
        description: cat.description || `Convert ${cat.name.toLowerCase()} units`,
      })
    }
    for (const from of cat.units) {
      for (const to of cat.units) {
        if (from.id === to.id) continue
        const haystack = `${from.name} ${from.id} ${from.symbol ?? ""} to ${to.name} ${to.id} ${to.symbol ?? ""} ${cat.name}`.toLowerCase()
        if (haystack.includes(query) || `${from.id}-to-${to.id}` === dashed) {
          add({
            href: `/convert/${cat.slug}/${from.id}-to-${to.id}`,
            title: `${from.name} to ${to.name}`,
            description: `${cat.name} converter`,
          })
        }
        if (hits.length >= limit) return hits
      }
    }
  }

  return hits.slice(0, limit)
}
