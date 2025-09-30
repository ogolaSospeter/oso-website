import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const authToken = request.cookies.get("auth-token")
  const isAdminRoute = request.nextUrl.pathname.startsWith("/admin")
  const isLoginRoute = request.nextUrl.pathname === "/login"

  // If trying to access admin routes without auth token, redirect to login
  if (isAdminRoute && !authToken) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // If trying to access login page with valid auth token, redirect to admin
  if (isLoginRoute && authToken) {
    return NextResponse.redirect(new URL("/admin", request.url))
  }

  return NextResponse.next()
}

// Configure which routes to run middleware on
export const config = {
  matcher: ["/admin/:path*", "/login"]
} 