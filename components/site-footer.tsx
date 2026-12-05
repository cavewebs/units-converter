import Link from "next/link"
import { SITE_NAME, SITE_OWNER } from "@/lib/site"

export default function SiteFooter({ extraNote }: { extraNote?: string }) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">{SITE_NAME}</h3>
            <p>Fast, free unit conversions for length, weight, temperature, volume, and more.</p>
            {extraNote ? <p className="mt-2 text-primary-foreground/80">{extraNote}</p> : null}
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Popular</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/convert/length/centimeter-to-inch" className="hover:underline">
                  CM to inches
                </Link>
              </li>
              <li>
                <Link href="/convert/weight/kilogram-to-pound" className="hover:underline">
                  KG to pounds
                </Link>
              </li>
              <li>
                <Link href="/convert/temperature/celsius-to-fahrenheit" className="hover:underline">
                  Celsius to Fahrenheit
                </Link>
              </li>
              <li>
                <Link href="/convert/length/kilometer-to-mile" className="hover:underline">
                  KM to miles
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">About</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:underline">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center">
          <p>
            &copy; {year} {SITE_NAME}. {SITE_OWNER}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
