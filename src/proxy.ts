import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/ja" ? "/" : pathname.slice(3) || "/";
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: ["/ja", "/ja/:path*"],
};
