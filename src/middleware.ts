import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;

    if (
      pathname.startsWith("/api") ||
      pathname.startsWith("/_next") ||
      pathname === "/favicon.ico"
    ) {
      return NextResponse.next();
    }

    const token = req.nextauth.token as { role?: string } | null;
    const role = token?.role;
    const isLoggedIn = !!token;

    const isAuthPage = pathname === "/register" || pathname === "/login";
    const isAdminRoute = pathname.startsWith("/admin");
    const isSuperAdminRoute = pathname.startsWith("/superadmin");

    if (isSuperAdminRoute) {
      if (!isLoggedIn) {
        const url = req.nextUrl.clone();
        url.pathname = "/login";
        return NextResponse.redirect(url, 302);
      }
      if (role !== "superadmin") {
        const url = req.nextUrl.clone();
        url.pathname = "/";
        return NextResponse.redirect(url, 302);
      }
      return NextResponse.next();
    }

    if (role === "admin") {
      if (!pathname.startsWith("/admin")) {
        const url = req.nextUrl.clone();
        url.pathname = "/admin";
        return NextResponse.redirect(url, 302);
      }
      return NextResponse.next();
    }

    if (isAdminRoute && role !== "admin" && role !== "superadmin") {
      const url = req.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url, 302);
    }

    if (isLoggedIn && isAuthPage) {
      const url = req.nextUrl.clone();
      if (role === "admin" || role === "superadmin") {
        url.pathname = "/admin";
      } else {
        url.pathname = "/";
      }
      return NextResponse.redirect(url, 302);
    }

    if (!isLoggedIn && !isAuthPage) {
      const url = req.nextUrl.clone();
      url.pathname = "/login";
      return NextResponse.redirect(url, 302);
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ req }) => {
        const { pathname } = req.nextUrl;
        if (pathname === "/login" || pathname === "/register") {
          return true;
        }
        return true;
      },
    },
  }
);

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api).*)"],
};