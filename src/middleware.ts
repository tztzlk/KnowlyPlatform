import { auth } from "@/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedPaths = [
  "/dashboard",
  "/roadmap",
  "/tasks",
  "/projects",
  "/analytics",
  "/profile",
  "/settings",
  "/onboarding",
];

const adminPaths = ["/admin"];

export default auth((req) => {
  const { nextUrl } = req as NextRequest;
  const reqAuth = (req as typeof req & { auth?: { user?: { role?: string } } }).auth;

  // Admin routes: allow only role === "admin"
  const isAdminPath = adminPaths.some((path) => nextUrl.pathname.startsWith(path));
  if (isAdminPath) {
    if (!reqAuth?.user) {
      const loginUrl = new URL("/login", nextUrl.origin);
      loginUrl.searchParams.set("next", nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (reqAuth.user.role !== "admin") {
      const loginUrl = new URL("/login", nextUrl.origin);
      loginUrl.searchParams.set("next", nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // Platform routes: allow user and admin
  const isProtected = protectedPaths.some((path) =>
    nextUrl.pathname.startsWith(path),
  );
  if (!isProtected) return NextResponse.next();

  if (!reqAuth) {
    const loginUrl = new URL("/login", nextUrl.origin);
    loginUrl.searchParams.set("next", nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    "/dashboard/:path*",
    "/roadmap/:path*",
    "/tasks/:path*",
    "/projects/:path*",
    "/analytics/:path*",
    "/profile/:path*",
    "/settings/:path*",
    "/onboarding/:path*",
  ],
};
