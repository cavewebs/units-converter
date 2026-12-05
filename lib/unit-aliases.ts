import { getAllCategories, getCategory, type Category, type Unit } from "./conversion-data"

const CATEGORY_ALIASES: Record<string, string> = {
  "digital-storage": "digital",
  storage: "digital",
  "data-storage": "digital",
  memory: "digital",
  mass: "weight",
  distance: "length",
  temp: "temperature",
  "fuel-economy": "fuel",
  mileage: "fuel",
  data: "data-transfer",
  bandwidth: "data-transfer",
  current: "electric-current",
  flow: "flow-rate",
  "flowrate": "flow-rate",
}

const UNIT_ALIASES: Record<string, string> = {
  centimetre: "centimeter",
  centimeters: "centimeter",
  centimetres: "centimeter",
  cm: "centimeter",
  millimetre: "millimeter",
  millimeters: "millimeter",
  millimetres: "millimeter",
  mm: "millimeter",
  kilometre: "kilometer",
  kilometers: "kilometer",
  kilometres: "kilometer",
  km: "kilometer",
  metre: "meter",
  meters: "meter",
  metres: "meter",
  inches: "inch",
  in: "inch",
  feet: "foot",
  ft: "foot",
  yards: "yard",
  yd: "yard",
  miles: "mile",
  mi: "mile",
  nmi: "nautical-mile",
  kilograms: "kilogram",
  kgs: "kilogram",
  kg: "kilogram",
  grams: "gram",
  milligrams: "milligram",
  mg: "milligram",
  pounds: "pound",
  lbs: "pound",
  lb: "pound",
  ounces: "ounce",
  oz: "ounce",
  stones: "stone",
  st: "stone",
  tonne: "ton",
  tonnes: "ton",
  "metric-ton": "ton",
  "metric-tonne": "ton",
  "short-ton": "us-ton",
  "long-ton": "uk-ton",
  celcius: "celsius",
  centigrade: "celsius",
  farenheit: "fahrenheit",
  kelvins: "kelvin",
  litre: "liter",
  liters: "liter",
  litres: "liter",
  millilitre: "milliliter",
  milliliters: "milliliter",
  millilitres: "milliliter",
  ml: "milliliter",
  gallons: "gallon",
  gal: "gallon",
  "us-gallon": "gallon",
  "uk-gallon": "imperial-gallon",
  quarts: "quart",
  pints: "pint",
  cups: "cup",
  tbsp: "tablespoon",
  tsp: "teaspoon",
  "fl-oz": "fluid-ounce",
  "sq-m": "square-meter",
  sqm: "square-meter",
  "square-metres": "square-meter",
  "square-meters": "square-meter",
  "sq-ft": "square-foot",
  sqft: "square-foot",
  "square-feet": "square-foot",
  "sq-in": "square-inch",
  acres: "acre",
  hectares: "hectare",
  kph: "kilometer-per-hour",
  kmh: "kilometer-per-hour",
  kmph: "kilometer-per-hour",
  mph: "mile-per-hour",
  fps: "foot-per-second",
  knots: "knot",
  seconds: "second",
  minutes: "minute",
  mins: "minute",
  hours: "hour",
  hrs: "hour",
  days: "day",
  weeks: "week",
  months: "month",
  years: "year",
  kb: "kilobyte",
  mb: "megabyte",
  gb: "gigabyte",
  tb: "terabyte",
  pb: "petabyte",
  kbit: "kilobit",
  mbit: "megabit",
  gbit: "gigabit",
  pa: "pascal",
  kpa: "kilopascal",
  mpa: "megapascal",
  atm: "atmosphere",
  atmospheres: "atmosphere",
  cal: "calorie",
  kcal: "kilocalorie",
  calories: "calorie",
  kwh: "kilowatt-hour",
  wh: "watt-hour",
  btu: "british-thermal-unit",
  hp: "horsepower",
  watts: "watt",
  kw: "kilowatt",
  deg: "degree",
  degrees: "degree",
  rad: "radian",
  radians: "radian",
  hz: "hertz",
  khz: "kilohertz",
  mhz: "megahertz",
  ghz: "gigahertz",
  mpg: "miles-per-gallon",
  "l-100km": "liters-per-100km",
  "l-per-100km": "liters-per-100km",
  kbps: "kilobit-per-second",
  mbps: "megabit-per-second",
  gbps: "gigabit-per-second",
  lbf: "pound-force",
  kgf: "kilogram-force",
  lux: "lux",
  fc: "foot-candle",
  px: "pixel",
  pixels: "pixel",
  pt: "point",
  points: "point",
  amps: "ampere",
  amp: "ampere",
  ma: "milliampere",
  volts: "volt",
  v: "volt",
  kv: "kilovolt",
  ohms: "ohm",
  gpm: "gallon-per-minute",
  cfm: "cubic-foot-per-minute",
}

const CATEGORY_UNIT_ALIASES: Record<string, Record<string, string>> = {
  temperature: {
    c: "celsius",
    f: "fahrenheit",
    k: "kelvin",
  },
  length: {
    m: "meter",
    nm: "nanometer",
  },
  torque: {
    nm: "newton-meter",
  },
  weight: {
    g: "gram",
    t: "ton",
  },
}

function normalizeToken(token: string): string {
  return token.trim().toLowerCase().replace(/_/g, "-")
}

export function resolveCategorySlug(slug: string): Category | undefined {
  const normalized = normalizeToken(slug)
  const aliased = CATEGORY_ALIASES[normalized] || normalized
  return getCategory(aliased)
}

export function splitConversionSlug(conversion: string): [string, string] | null {
  const idx = conversion.toLowerCase().indexOf("-to-")
  if (idx <= 0) return null
  const from = conversion.slice(0, idx)
  const to = conversion.slice(idx + 4)
  if (!from || !to) return null
  return [from, to]
}

function unitMatchesToken(unit: Unit, token: string, categorySlug: string): boolean {
  const t = normalizeToken(token)
  if (!t) return false
  if (normalizeToken(unit.id) === t) return true
  if (UNIT_ALIASES[t] === unit.id) return true
  const local = CATEGORY_UNIT_ALIASES[categorySlug]?.[t]
  if (local === unit.id) return true
  if (normalizeToken(unit.name) === t) return true
  if (normalizeToken(`${unit.name}s`) === t) return true
  const symbol = unit.symbol ? normalizeToken(unit.symbol.replace(/[^a-z0-9µμ°]/gi, "")) : ""
  if (symbol && symbol.length >= 2 && symbol === t) return true
  return false
}

export function resolveUnitInCategory(category: Category, token: string): Unit | undefined {
  return category.units.find((unit) => unitMatchesToken(unit, token, category.slug))
}

export type ResolvedConversion = {
  category: Category
  from: Unit
  to: Unit
}

export function resolveConversion(
  categorySlug: string | undefined,
  conversion: string,
): ResolvedConversion | undefined {
  const parts = splitConversionSlug(conversion)
  if (!parts) return undefined
  const [fromToken, toToken] = parts

  if (categorySlug) {
    const category = resolveCategorySlug(categorySlug)
    if (!category) return undefined
    const from = resolveUnitInCategory(category, fromToken)
    const to = resolveUnitInCategory(category, toToken)
    if (!from || !to || from.id === to.id) return undefined
    return { category, from, to }
  }

  for (const category of getAllCategories()) {
    const from = resolveUnitInCategory(category, fromToken)
    const to = resolveUnitInCategory(category, toToken)
    if (from && to && from.id !== to.id) {
      return { category, from, to }
    }
  }
  return undefined
}

export function canonicalConversionPath(resolved: ResolvedConversion): string {
  return `/convert/${resolved.category.slug}/${resolved.from.id}-to-${resolved.to.id}`
}

/**
 * If the request path is an alias or a short `/cm-to-inches` URL, return the
 * canonical path to 308 redirect to. Return null when the path is already
 * canonical or is not a conversion URL.
 */
export function resolveCanonicalPath(pathname: string): string | null {
  const path = pathname.replace(/\/+$/, "") || "/"

  const conversionMatch = path.match(/^\/convert\/([^/]+)\/([^/]+)$/)
  if (conversionMatch) {
    const resolved = resolveConversion(conversionMatch[1], conversionMatch[2])
    if (!resolved) return null
    const canonical = canonicalConversionPath(resolved)
    return canonical !== path ? canonical : null
  }

  const categoryMatch = path.match(/^\/convert\/([^/]+)$/)
  if (categoryMatch) {
    const slug = categoryMatch[1]
    if (slug.includes("-to-")) {
      const resolved = resolveConversion(undefined, slug)
      if (resolved) return canonicalConversionPath(resolved)
    }
    const category = resolveCategorySlug(slug)
    if (category) {
      const canonical = `/convert/${category.slug}`
      return canonical !== path ? canonical : null
    }
    return null
  }

  const shortMatch = path.match(/^\/([^/]+)$/)
  if (shortMatch && shortMatch[1].includes("-to-")) {
    const resolved = resolveConversion(undefined, shortMatch[1])
    if (resolved) return canonicalConversionPath(resolved)
  }

  return null
}
