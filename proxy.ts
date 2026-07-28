import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { SESSION_COOKIE_NAME } from "@/lib/auth/session";
import { getFirebaseAdminAuth } from "@/lib/firebase/admin";

function redirectToLogin(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/login", request.url));
  response.cookies.delete(SESSION_COOKIE_NAME);

  return response;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionCookie) {
    return pathname === "/login"
      ? NextResponse.next()
      : redirectToLogin(request);
  }

  try {
    await getFirebaseAdminAuth().verifySessionCookie(sessionCookie);
  } catch {
    return redirectToLogin(request);
  }

  return pathname === "/login"
    ? NextResponse.redirect(new URL("/", request.url))
    : NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
