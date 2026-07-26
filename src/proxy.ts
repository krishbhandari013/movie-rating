import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "./lib/jwt";

// Protect /admin (pages) and /api/admin (API) routes - only ADMIN role users can access
export function proxy(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const isApiRoute = request.nextUrl.pathname.startsWith("/api/");

  // If no token, return 401 for API routes or redirect to login for pages
  if (!token) {
    if (isApiRoute) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  try {
    const payload = verifyToken(token);

    // If user is not ADMIN
    if (payload.role !== "ADMIN") {
      if (isApiRoute) {
        return NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 });
      }
      return NextResponse.rewrite(new URL("/403", request.url));
    }

    // Allow admin to proceed
    return NextResponse.next();
  } catch {
    // Invalid token
    if (isApiRoute) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
