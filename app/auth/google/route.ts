import { NextResponse } from "next/server";
import { createClient, hasSupabaseEnv } from "@/lib/supabase/server";

export async function GET(request: Request) {
  if (!hasSupabaseEnv()) {
    return NextResponse.redirect(new URL("/auth?error=config", request.url));
  }

  const supabase = createClient();
  if (!supabase) {
    return NextResponse.redirect(new URL("/auth?error=config", request.url));
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const origin = siteUrl && /^https?:\/\//.test(siteUrl) ? siteUrl.replace(/\/$/, "") : new URL(request.url).origin;
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}/auth/callback?next=%2Fdashboard`,
    },
  });

  if (error || !data?.url) {
    return NextResponse.redirect(new URL(`/auth?error=${encodeURIComponent(error?.message ?? "google_oauth_failed")}`, request.url));
  }

  return NextResponse.redirect(data.url);
}
