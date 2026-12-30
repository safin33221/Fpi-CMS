import { NextRequest, NextResponse } from "next/server";
import {
  canAccessRoute,
  getDefaultDashboard,
  getRouteOwner,
  isAuthRoute,
} from "@/lib/auth-utils";
import { UserRole } from "@/types/enum";

interface DecodedTokenPayload {
  role?: UserRole;
  exp?: number;
}

function decodeJwtPayload(token: string): DecodedTokenPayload | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "="
    );

    const json = atob(padded);
    const payload = JSON.parse(json) as DecodedTokenPayload;

    if (!payload || typeof payload !== "object") return null;

    if (typeof payload.exp === "number" && payload.exp * 1000 <= Date.now()) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Prevent redirect loop if backend rejected an existing session cookie
  if (pathname === "/login" && searchParams.get("session") === "expired") {
    const response = NextResponse.next();
    response.cookies.delete("accessToken");
    response.cookies.delete("refreshToken");
    return response;
  }

  const accessToken = request.cookies.get("accessToken")?.value;

  let userRole: UserRole | null = null;
  let hasInvalidToken = false;

  if (accessToken) {
    const decoded = decodeJwtPayload(accessToken);
    if (decoded?.role) {
      userRole = decoded.role;
    } else {
      hasInvalidToken = true;
    }
  }

  const routeOwner = getRouteOwner(pathname);
  const authRoute = isAuthRoute(pathname);

  // 1. Logged-in users visiting auth pages (/login, /forgot-password, /get-start) -> redirect to their dashboard
  if (authRoute && userRole) {
    const defaultDashboard = getDefaultDashboard(userRole);
    if (defaultDashboard && defaultDashboard !== pathname) {
      return NextResponse.redirect(new URL(defaultDashboard, request.url));
    }
    return NextResponse.next();
  }

  // 2. Public routes (including auth routes when logged out) -> allow
  if (routeOwner === "PUBLIC") {
    const response = NextResponse.next();
    if (hasInvalidToken) {
      response.cookies.delete("accessToken");
    }
    return response;
  }

  // 3. Protected routes when unauthenticated -> redirect to /login
  if (!userRole) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    const response = NextResponse.redirect(loginUrl);
    if (hasInvalidToken) {
      response.cookies.delete("accessToken");
    }
    return response;
  }

  // 4. Protected routes when authenticated -> verify role-based authorization
  if (!canAccessRoute(userRole, routeOwner)) {
    const defaultDashboard = getDefaultDashboard(userRole);
    return NextResponse.redirect(new URL(defaultDashboard, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sw.js|manifest.webmanifest|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map)$).*)",
  ],
};
