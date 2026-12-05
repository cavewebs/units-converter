import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import { ChevronRight } from "lucide-react"
import ConversionForm from "@/components/conversion-form"
import AdBanner from "@/components/ad-banner"
import JsonLd from "@/components/json-ld"
import SiteFooter from "@/components/site-footer"
import { getCategory, getAllCategories } from "@/lib/conversion-data"
import { getCategoryPairLinks } from "@/lib/related-conversions"
import { absoluteUrl, SHARE_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site"
import { breadcrumbJsonLd, websiteJsonLd } from "@/lib/structured-data"

type PageParams = Promise<{ category: string }>

export const dynamicParams = false

export async function generateMetadata({ params }: { params: PageParams }): Promise<Metadata> {
  const resolvedParams = await params
  const category = getCategory(resolvedParams.category)

  if (!category) {
    notFound()
  }

  const unitPreview = category.units
    .slice(0, 4)
    .map((u) => u.name.toLowerCase())
    .join(", ")
  const title = `${category.name} Converter`
  const description = `Convert ${category.name.toLowerCase()} units: ${unitPreview}, and more. Pick a pair for the formula, example, and conversion table.`
  const url = absoluteUrl(`/convert/${category.slug}`)

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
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
  const categories = getAllCategories()
  return categories.map((category) => ({
    category: category.slug,
  }))
}

export default async function CategoryPage({ params }: { params: PageParams }) {
  const resolvedParams = await params
  const category = getCategory(resolvedParams.category)

  if (!category) {
    notFound()
  }

  const pairLinks = getCategoryPairLinks(category, 24)
  const path = `/convert/${category.slug}`

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      websiteJsonLd(),
      {
        "@type": "CollectionPage",
        name: `${category.name} Converter`,
        description: category.description,
        url: absoluteUrl(path),
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: category.name, path },
      ]),
    ],
  }

  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={jsonLd} />
      <header className="bg-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center space-y-4">
            <h1 className="text-3xl md:text-5xl font-bold">{category.name} Converter</h1>
            <p className="text-lg md:text-xl max-w-2xl">
              Convert between {category.name.toLowerCase()} units quickly and easily
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-4">
        <nav aria-label="Breadcrumb" className="flex items-center text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 mx-1" />
          <span className="text-foreground">{category.name}</span>
        </nav>
      </div>

      <main className="flex-grow container mx-auto px-4 py-8">
        <AdBanner className="mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-6 text-primary">{category.name} Conversion</h2>
              <ConversionForm category={category} />
            </div>

            <div className="mt-8 bg-card rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4 text-primary">About {category.name} Conversions</h2>
              <div className="text-muted-foreground mb-6 space-y-4">
                {category.detailedDescription ? (
                  <div
                    className="prose prose-sm max-w-none"
                    dangerouslySetInnerHTML={{ __html: category.detailedDescription.replace(/\n/g, "<br />") }}
                  />
                ) : (
                  <p>
                    {category.description ||
                      `${category.name} is a fundamental measurement used across various fields. Our converter allows you to easily convert between different ${category.name.toLowerCase()} units with high precision.`}
                  </p>
                )}
              </div>

              <h3 className="text-xl font-bold mt-6 mb-3 text-primary">Common {category.name} Conversions</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {pairLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-primary hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {category.units.some((unit) => unit.about) && (
              <div className="mt-8 bg-card rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-4 text-primary">{category.name} Units Explained</h2>
                <div className="space-y-6">
                  {category.units.map((unit) => (
                    <div key={unit.id} className="border-b border-border pb-4 last:border-0 last:pb-0">
                      <h3 className="font-medium text-lg">
                        {unit.name} {unit.symbol && <span className="text-muted-foreground">({unit.symbol})</span>}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-1">
                        {unit.about || `The ${unit.name.toLowerCase()} is a unit of ${category.name.toLowerCase()}.`}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="bg-card rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 text-primary">All {category.name} Units</h2>
              <ul className="space-y-2">
                {category.units.map((unit, index) => {
                  const other = category.units[index === 0 ? 1 : 0]
                  return (
                    <li key={unit.id}>
                      {other ? (
                        <Link
                          href={`/convert/${category.slug}/${unit.id}-to-${other.id}`}
                          className="text-primary hover:underline"
                        >
                          {unit.name}
                          {unit.symbol && <span className="text-muted-foreground ml-2">({unit.symbol})</span>}
                        </Link>
                      ) : (
                        <>
                          <span className="text-foreground">{unit.name}</span>
                          {unit.symbol && <span className="text-muted-foreground ml-2">({unit.symbol})</span>}
                        </>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>

            <AdBanner className="mt-8" />

            <div className="mt-8 bg-card rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 text-primary">Other Categories</h2>
              <ul className="space-y-2">
                {getAllCategories()
                  .filter((c) => c.slug !== category.slug)
                  .map((cat) => (
                    <li key={cat.slug}>
                      <Link href={`/convert/${cat.slug}`} className="text-primary hover:underline">
                        {cat.name} Converter
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>

        <AdBanner className="mt-8" />
      </main>

      <SiteFooter />
    </div>
  )
}
