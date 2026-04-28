import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin routes — simple password auth via cookie
  if (pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")) {
    const adminToken = request.cookies.get("admin-token")?.value;
    if (adminToken !== process.env.ADMIN_PASSWORD) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    return NextResponse.next();
  }

  // Admin login page — no i18n
  if (pathname.startsWith("/admin/login")) {
    return NextResponse.next();
  }

  // API routes — no i18n
  if (pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  // Public routes — apply i18n middleware
  return intlMiddleware(request);
}

export const config = {
  matcher: ["/", "/(en|ur)/:path*", "/admin/:path*", "/api/:path*"],
};
