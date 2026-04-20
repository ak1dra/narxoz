import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSession = request.cookies.has("admin_session");

  // Already logged in → skip login page
  if (pathname === "/admin/login") {
    if (hasSession) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  // No session cookie → go to login
  if (!hasSession) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  // Has cookie → let through (JWT validation happens in server layout)
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
