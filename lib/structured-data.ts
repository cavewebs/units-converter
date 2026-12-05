import { SITE_NAME, SITE_OWNER, SITE_URL, SITE_DESCRIPTION, absoluteUrl } from "./site"
import type { Category, ConversionInfo, Unit } from "./conversion-data"

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: {
      "@type": "Person",
      name: SITE_OWNER,
    },
    inLanguage: "en",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  }
}

export function webApplicationJsonLd() {
  return {
    "@type": "WebApplication",
    "@id": `${SITE_URL}/#app`,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      name: SITE_OWNER,
    },
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function conversionJsonLd({
  category,
  fromUnit,
  toUnit,
  info,
  oneValue,
  path,
}: {
  category: Category
  fromUnit: Unit
  toUnit: Unit
  info: ConversionInfo
  oneValue: string
  path: string
}) {
  const url = absoluteUrl(path)
  const name = `${fromUnit.name} to ${toUnit.name} Converter`

  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteJsonLd(),
      {
        "@type": "WebApplication",
        name,
        description: `Convert ${fromUnit.name.toLowerCase()} to ${toUnit.name.toLowerCase()}. 1 ${fromUnit.name.toLowerCase()} = ${oneValue} ${toUnit.name.toLowerCase()}.`,
        url,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `How do you convert ${fromUnit.name.toLowerCase()} to ${toUnit.name.toLowerCase()}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${info.explanation} Formula: ${info.formula}. Example: ${info.example}`,
            },
          },
          {
            "@type": "Question",
            name: `What is 1 ${fromUnit.name.toLowerCase()} in ${toUnit.name.toLowerCase()}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `1 ${fromUnit.name.toLowerCase()} = ${oneValue} ${toUnit.name.toLowerCase()}.`,
            },
          },
          {
            "@type": "Question",
            name: `What is the ${fromUnit.name.toLowerCase()} to ${toUnit.name.toLowerCase()} formula?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: info.formula,
            },
          },
        ],
      },
      {
        "@type": "HowTo",
        name: `Convert ${fromUnit.name.toLowerCase()} to ${toUnit.name.toLowerCase()}`,
        description: info.explanation,
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Enter the value",
            text: `Type the number of ${fromUnit.name.toLowerCase()} you want to convert.`,
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Apply the formula",
            text: info.formula,
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Read the result",
            text: `The result is the equivalent value in ${toUnit.name.toLowerCase()}. ${info.example}`,
          },
        ],
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: category.name, path: `/convert/${category.slug}` },
        { name: `${fromUnit.name} to ${toUnit.name}`, path },
      ]),
    ],
  }
}
