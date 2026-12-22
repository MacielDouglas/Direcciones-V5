import { getSessionCookie } from "better-auth/cookies";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Páginas públicas: autenticação e documentos legais. Os demais prefixos são assets/shell do PWA.
const PUBLIC_PREFIXES = [
  "/login",
  "/terms",
  "/privacy",
  "/offline",
  "/_next",
  "/icons",
  "/manifest.json",
  "/sw.js",
];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Página pública e assets
  if (PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return NextResponse.next();
  }

  // APIs validam a sessão nos próprios handlers
  if (pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  // Apenas checagem otimista do cookie de sessão (sem chamadas ao banco).
  // A validação real da sessão acontece nas páginas/rotas.
  const sessionCookie = getSessionCookie(request);

  // Sem sessão → login
  if (!sessionCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Rota legada /addresses → home, que decide o destino
  if (pathname === "/addresses") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
