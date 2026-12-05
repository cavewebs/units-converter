import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { resolveCanonicalPath } from "@/lib/unit-aliases"

export function middleware(request: NextRequest) {
  const canonical = resolveCanonicalPath(request.nextUrl.pathname)
  if (!canonical) {
    return NextResponse.next()
  }

  const url = request.nextUrl.clone()
  url.pathname = canonical
  return NextResponse.redirect(url, 308)
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|api|.*\\..*).*)"],
}
