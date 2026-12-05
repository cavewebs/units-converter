import type { Category, Unit } from "./conversion-data"

export type RelatedLink = {
  href: string
  label: string
}

export function getRelatedConversions(
  category: Category,
  fromUnit: Unit,
  toUnit: Unit,
  limit = 12,
): RelatedLink[] {
  const links: RelatedLink[] = [
    {
      href: `/convert/${category.slug}/${toUnit.id}-to-${fromUnit.id}`,
      label: `${toUnit.name} to ${fromUnit.name}`,
    },
  ]

  for (const unit of category.units) {
    if (unit.id === fromUnit.id || unit.id === toUnit.id) continue
    links.push({
      href: `/convert/${category.slug}/${fromUnit.id}-to-${unit.id}`,
      label: `${fromUnit.name} to ${unit.name}`,
    })
    links.push({
      href: `/convert/${category.slug}/${unit.id}-to-${toUnit.id}`,
      label: `${unit.name} to ${toUnit.name}`,
    })
  }

  const seen = new Set<string>()
  return links.filter((link) => {
    if (seen.has(link.href)) return false
    seen.add(link.href)
    return true
  }).slice(0, limit)
}

export function getCategoryPairLinks(category: Category, limit = 16): RelatedLink[] {
  const links: RelatedLink[] = []
  for (let i = 0; i < category.units.length; i++) {
    for (let j = 0; j < category.units.length; j++) {
      if (i === j) continue
      const from = category.units[i]
      const to = category.units[j]
      links.push({
        href: `/convert/${category.slug}/${from.id}-to-${to.id}`,
        label: `${from.name} to ${to.name}`,
      })
      if (links.length >= limit) return links
    }
  }
  return links
}
