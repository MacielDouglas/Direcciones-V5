import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Public routes
  const publicRoutes = ["/login", "/offline", "/_next", "/icons", "/manifest.json", "/sw.js"];

  // Check if route is public
  if (publicRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  // API routes are handled by their own auth checks
  if (pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  // Get session token
  const sessionToken =
    request.cookies.get("next-auth.session-token")?.value ||
    request.cookies.get("__Secure-next-auth.session-token")?.value;

  // If no session, redirect to login
  if (!sessionToken) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // For root path, let the page handle the redirect logic
  // (it checks if user belongs to an organization)
  if (pathname === "/") {
    return NextResponse.next();
  }

  // For welcome page, allow access
  if (pathname === "/welcome") {
    return NextResponse.next();
  }

  // For organization routes (/[slug]), allow access
  // The page will handle checking if user belongs to that org
  if (pathname.split("/").length === 2 && pathname !== "/") {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
