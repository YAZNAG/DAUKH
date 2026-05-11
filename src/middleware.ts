import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /api/upload route - only admins can upload
  if (pathname === "/api/upload") {
    const token = request.cookies.get("admin_token");
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.next();
  }

  // Skip other API routes
  if (pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  // If user is on the login page and already has a token, redirect to admin
  if (pathname === "/admin-login") {
    const token = request.cookies.get("admin_token");
    if (token) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  // Protect all /admin routes
  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get("admin_token");

    if (!token) {
      const loginUrl = new URL("/admin-login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/admin-login"],
};
