import { createServerClient, type SetAllCookies } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SOURCE_COOKIE, SOURCE_MAX_AGE, sourceFromParams } from "@/lib/source";

// Refreshes the Supabase session on every request and gates portal routes.
// Unauthenticated users hitting a protected route are sent to /login.
//
// Session materials (/session-NN/*) live in /public so build_v3.py can write
// them, but they are not public: a file for session N is served only to a
// signed-in user whose access_week >= N, and only once week N is published.
// Admin sees everything. Same rule as the files RLS policy (0010_build_billing.sql).
// access_week is current_week capped by tier: Foundations sees Session 1 only.
// Offer Ladder build, stage 2 (ADR-0027).
export async function middleware(request: NextRequest) {
  // Public pages: only remember where the visitor came from (lib/source.ts).
  // First touch wins, so a later visit never overwrites the original source.
  if (["/", "/build", "/join"].includes(request.nextUrl.pathname)) {
    const res = NextResponse.next({ request });
    const src = sourceFromParams(request.nextUrl.searchParams);
    if (src && !request.cookies.get(SOURCE_COOKIE)) {
      res.cookies.set(SOURCE_COOKIE, src, { maxAge: SOURCE_MAX_AGE, path: "/", sameSite: "lax", httpOnly: true, secure: process.env.NODE_ENV === "production" });
    }
    return res;
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: Parameters<SetAllCookies>[0]) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;
  const isProtected = path.startsWith("/portal") || path.startsWith("/admin");
  const session = path.match(/^\/session-(\d+)\//);

  if ((isProtected || session) && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (session && user) {
    const n = parseInt(session[1], 10);
    const { data: profile } = await supabase
      .from("profiles")
      .select("role, access_week, tier, session1_finished_at")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "admin") {
      // RLS returns only published weeks to clients, so no row = not published.
      const { data: week } = await supabase
        .from("weeks")
        .select("number")
        .eq("number", n)
        .eq("published", true)
        .maybeSingle();

      // Build Free's taste of Session 2 (Don, card TS = A, 25 Nov 2026): once
      // Session 1 is finished, its Working Sheet and Principle Card open too.
      const taste =
        n === 2 && profile?.tier === "foundations" && Boolean(profile.session1_finished_at) &&
        /^\/session-02\/Session-02-(Working-Sheet\.html|Principle-Card\.html|Principle-Card-Print-BW\.pdf)$/.test(path);
      if (!profile || (profile.access_week < n && !taste) || !week) {
        return new NextResponse("This session isn't open for you yet.", {
          status: 403,
          headers: { "content-type": "text/plain; charset=utf-8" },
        });
      }
    }
  }

  return response;
}

export const config = {
  matcher: ["/", "/build", "/join", "/portal/:path*", "/admin/:path*", "/(session-\\d+)/:path*"],
};
