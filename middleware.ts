import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";
import { ROUTES } from "./constants/config";

const isDev = true;

export function middleware(request: NextRequest) {
  const token = request.cookies.get("authToken")?.value;

  if (isDev) return NextResponse.next();

  // No token
  if (!token) {
    // Dashboard pages
    if (
      request.nextUrl.pathname.startsWith("/user") ||
      request.nextUrl.pathname.startsWith("/admin")
    )
      return NextResponse.redirect(new URL(ROUTES.AUTH.SIGNIN, request.url));

    return NextResponse.next();
  }

  // With token
  try {
    const decoded: { userId: string; role?: string } = jwtDecode(token);
    console.log("decoded token ", decoded);

    // Admin dashboard
    if (request.nextUrl.pathname.startsWith("/admin")) {
      // console.log("decoded token ", decoded);
      // if (!Object.hasOwn(decoded, "role") || decoded.role !== "admin") {
      //   // Replace with your role-checking logic
      //   return NextResponse.json({}, { status: 403 });
      // }
    }

    // Auth pages
    if (request.nextUrl.pathname.startsWith("/auth")) {
      return NextResponse.redirect(new URL(ROUTES.HOME, request.url));
    }

    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL(ROUTES.AUTH.SIGNIN, request.url));
  }
}

// Apply middleware only to certain paths
export const config = {
  matcher: [`/admin/:path*`, `/user/:path*`, `/auth/:path*`], // Protect these paths
};
