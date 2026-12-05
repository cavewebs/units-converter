import type { ReactNode } from "react"
import Link from "next/link"
import SiteFooter from "@/components/site-footer"
import { SITE_NAME } from "@/lib/site"

export default function PageShell({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center space-y-4">
            <p className="text-sm uppercase tracking-wide">
              <Link href="/" className="hover:underline">
                {SITE_NAME}
              </Link>
            </p>
            <h1 className="text-3xl md:text-5xl font-bold">{title}</h1>
            {subtitle ? <p className="text-lg md:text-xl max-w-2xl">{subtitle}</p> : null}
          </div>
        </div>
      </header>
      <main className="flex-grow container mx-auto px-4 py-8">{children}</main>
      <SiteFooter />
    </div>
  )
}
