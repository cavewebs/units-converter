import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import { ChevronRight, Info } from "lucide-react"
import ConversionForm from "@/components/conversion-form"
import AdBanner from "@/components/ad-banner"
import JsonLd from "@/components/json-ld"
import SiteFooter from "@/components/site-footer"
import {
  getCategory,
  getUnit,
  getAllConversionPairs,
  getConversionInfo,
  convert,
} from "@/lib/conversion-data"
import { formatNumber } from "@/lib/number-utils"
import { getRelatedConversions } from "@/lib/related-conversions"
import { absoluteUrl, SHARE_IMAGE, SITE_NAME } from "@/lib/site"
import { conversionJsonLd } from "@/lib/structured-data"
import { splitConversionSlug } from "@/lib/unit-aliases"

type PageParams = Promise<{ category: string; conversion: string }>

export const dynamicParams = false

function loadConversion(categorySlug: string, conversion: string) {
  const category = getCategory(categorySlug)
  if (!category) return null
  const parts = splitConversionSlug(conversion)
  if (!parts) return null
  const [fromUnitId, toUnitId] = parts
  const fromUnit = getUnit(category, fromUnitId)
  const toUnit = getUnit(category, toUnitId)
  if (!fromUnit || !toUnit || fromUnit.id === toUnit.id) return null
  return { category, fromUnit, toUnit }
}

export async function generateMetadata({ params }: { params: PageParams }): Promise<Metadata> {
  const resolvedParams = await params
  const loaded = loadConversion(resolvedParams.category, resolvedParams.conversion)
  if (!loaded) notFound()

  const { category, fromUnit, toUnit } = loaded
  const path = `/convert/${category.slug}/${fromUnit.id}-to-${toUnit.id}`
  const oneValue = formatNumber(convert(1, fromUnit, toUnit))
  const title = `${fromUnit.name} to ${toUnit.name} (${fromUnit.symbol || fromUnit.id} to ${toUnit.symbol || toUnit.id})`
  const description = `1 ${fromUnit.name.toLowerCase()} = ${oneValue} ${toUnit.name.toLowerCase()}. Convert ${category.name.toLowerCase()} with the formula, a worked example, and a table of common values.`

  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: absoluteUrl(path),
      type: "website",
      siteName: SITE_NAME,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [SHARE_IMAGE.url],
    },
  }
}

export async function generateStaticParams() {
  return getAllConversionPairs().map(({ category, from, to }) => ({
    category: category.slug,
    conversion: `${from.id}-to-${to.id}`,
  }))
}

export default async function ConversionPage({ params }: { params: PageParams }) {
  const resolvedParams = await params
  const loaded = loadConversion(resolvedParams.category, resolvedParams.conversion)
  if (!loaded) notFound()

  const { category, fromUnit, toUnit } = loaded
  const path = `/convert/${category.slug}/${fromUnit.id}-to-${toUnit.id}`
  const conversionInfo = getConversionInfo(fromUnit, toUnit)
  if (!conversionInfo) notFound()

  const exampleValue = fromUnit.id.includes("celsius") || fromUnit.id.includes("fahrenheit") || fromUnit.id === "kelvin" ? 20 : 10
  const exampleResult = convert(exampleValue, fromUnit, toUnit)
  const formattedExample = formatNumber(exampleResult)
  const oneValue = formatNumber(convert(1, fromUnit, toUnit))
  const tableValues = [1, 2, 5, 10, 25, 50, 100, 500, 1000]
  const related = getRelatedConversions(category, fromUnit, toUnit)

  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd
        data={conversionJsonLd({
          category,
          fromUnit,
          toUnit,
          info: conversionInfo,
          oneValue,
          path,
        })}
      />
      <header className="bg-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center space-y-4">
            <h1 className="text-3xl md:text-5xl font-bold">
              Convert {fromUnit.name} to {toUnit.name}
            </h1>
            <p className="text-lg md:text-xl max-w-2xl">
              1 {fromUnit.symbol || fromUnit.name} = {oneValue} {toUnit.symbol || toUnit.name}
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-4">
        <nav aria-label="Breadcrumb" className="flex items-center text-sm text-muted-foreground whitespace-nowrap overflow-x-auto">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 mx-1 flex-shrink-0" />
          <Link href={`/convert/${category.slug}`} className="hover:text-primary">
            {category.name}
          </Link>
          <ChevronRight className="h-4 w-4 mx-1 flex-shrink-0" />
          <span className="text-foreground font-medium">
            {fromUnit.name} to {toUnit.name}
          </span>
        </nav>
      </div>

      <main className="flex-grow container mx-auto px-4 py-8">
        <AdBanner className="mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-card rounded-lg shadow-md p-6">
              <p className="text-center mb-6 text-lg">
                <span className="font-medium">1 {fromUnit.name}</span>
                {" = "}
                <span className="text-2xl font-bold text-primary">
                  {oneValue} {toUnit.name}
                </span>
              </p>
              <h2 className="text-2xl font-bold mb-6 text-primary">
                {fromUnit.name} to {toUnit.name} Converter
              </h2>
              <ConversionForm category={category} initialFromUnit={fromUnit.id} initialToUnit={toUnit.id} />
            </div>

            <div className="bg-card rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4 text-primary">
                How to Convert {fromUnit.name} to {toUnit.name}
              </h2>

              <div className="flex items-start gap-3 p-4 bg-accent/50 rounded-lg mb-6">
                <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-primary">Formula:</p>
                  <div className="bg-background border p-4 rounded-md my-3 font-mono text-center text-sm md:text-base">
                    {conversionInfo.formula}
                  </div>
                  <p className="text-muted-foreground">{conversionInfo.explanation}</p>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3 text-primary">Example Calculation</h3>
              <p className="text-muted-foreground mb-4">
                Convert {exampleValue} {fromUnit.name.toLowerCase()} to {toUnit.name.toLowerCase()}:
              </p>
              <div className="bg-muted p-4 rounded-md mb-2 font-mono text-center text-lg">
                {conversionInfo.example}
              </div>
              <div className="bg-muted p-4 rounded-md mb-6 font-mono text-center text-lg">
                {exampleValue} {fromUnit.symbol} = {formattedExample} {toUnit.symbol}
              </div>

              <h3 className="text-xl font-bold mb-4 text-primary mt-8">
                {fromUnit.name} to {toUnit.name} Conversion Table
              </h3>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-medium">
                        {fromUnit.name} ({fromUnit.symbol})
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {toUnit.name} ({toUnit.symbol})
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {tableValues.map((val) => (
                      <tr key={val} className="hover:bg-muted/50">
                        <td className="px-4 py-3">{val}</td>
                        <td className="px-4 py-3 font-mono">{formatNumber(convert(val, fromUnit, toUnit))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {(fromUnit.about || toUnit.about) && (
                <div className="border-t border-border pt-6 mt-8">
                  <h3 className="text-xl font-bold mb-4 text-primary">Additional Information</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-accent/20 p-4 rounded-lg">
                      <h4 className="font-bold mb-2 text-primary">About {fromUnit.name}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {fromUnit.about ||
                          `The ${fromUnit.name} is a unit of ${category.name.toLowerCase()} used in various contexts.`}
                      </p>
                    </div>
                    <div className="bg-accent/20 p-4 rounded-lg">
                      <h4 className="font-bold mb-2 text-primary">About {toUnit.name}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {toUnit.about ||
                          `The ${toUnit.name} is a unit of ${category.name.toLowerCase()} used in various contexts.`}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-card rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 text-primary">Related Conversions</h2>
              <ul className="space-y-2 text-sm">
                {related.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-primary hover:underline flex items-center justify-between group"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <AdBanner />

            <div className="bg-card rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 text-primary">Popular Categories</h2>
              <div className="flex flex-wrap gap-2">
                {["length", "weight", "temperature", "volume", "area", "speed", "time", "digital"].map((slug) => {
                  const cat = getCategory(slug)
                  if (!cat) return null
                  return (
                    <Link
                      key={cat.slug}
                      href={`/convert/${cat.slug}`}
                      className="text-xs bg-muted hover:bg-primary hover:text-primary-foreground px-3 py-1.5 rounded-full transition-colors"
                    >
                      {cat.name}
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        <AdBanner className="mt-8" />
      </main>

      <SiteFooter extraNote={`Optimized ${category.name.toLowerCase()} conversions for mobile and desktop.`} />
    </div>
  )
}
