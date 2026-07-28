import { NextRequest, NextResponse } from "next/server";

import { SESSION_COOKIE_NAME, SESSION_DURATION_MS } from "@/lib/auth/session";
import { getFirebaseAdminAuth } from "@/lib/firebase/admin";
import { rateLimit, type RateLimitResult } from "@/lib/security/rate-limit";

export const runtime = "nodejs";

function unauthorizedResponse() {
  return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
}

function getClientIp(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function setRateLimitHeaders(
  response: NextResponse,
  { limit, remaining, resetAt }: RateLimitResult,
) {
  response.headers.set("X-RateLimit-Limit", String(limit));
  response.headers.set("X-RateLimit-Remaining", String(remaining));
  response.headers.set("X-RateLimit-Reset", String(Math.ceil(resetAt / 1000)));

  return response;
}

export async function POST(request: NextRequest) {
  const rateLimitResult = rateLimit(`session:${getClientIp(request)}`, {
    limit: 10,
    windowMs: 60_000,
  });

  if (!rateLimitResult.allowed) {
    const retryAfter = Math.max(
      1,
      Math.ceil((rateLimitResult.resetAt - Date.now()) / 1000),
    );
    const response = NextResponse.json(
      { error: "Muitas tentativas. Aguarde um minuto e tente novamente." },
      { status: 429 },
    );
    response.headers.set("Retry-After", String(retryAfter));

    return setRateLimitHeaders(response, rateLimitResult);
  }

  const authorization = request.headers.get("authorization");
  const idToken = authorization?.startsWith("Bearer ")
    ? authorization.slice("Bearer ".length)
    : null;

  if (!idToken) {
    return setRateLimitHeaders(unauthorizedResponse(), rateLimitResult);
  }

  try {
    const auth = getFirebaseAdminAuth();
    await auth.verifyIdToken(idToken);

    const sessionCookie = await auth.createSessionCookie(idToken, {
      expiresIn: SESSION_DURATION_MS,
    });

    const response = new NextResponse(null, { status: 204 });
    response.cookies.set(SESSION_COOKIE_NAME, sessionCookie, {
      httpOnly: true,
      maxAge: SESSION_DURATION_MS / 1000,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    return setRateLimitHeaders(response, rateLimitResult);
  } catch {
    return setRateLimitHeaders(unauthorizedResponse(), rateLimitResult);
  }
}

export function DELETE() {
  const response = new NextResponse(null, { status: 204 });
  response.cookies.delete(SESSION_COOKIE_NAME);

  return response;
}
