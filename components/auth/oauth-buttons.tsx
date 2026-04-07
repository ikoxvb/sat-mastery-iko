"use client";

import { Apple, Chrome } from "lucide-react";
import { createClient, hasSupabaseEnv } from "@/lib/supabase/client";

type Props = {
  nextPath?: string;
};

export function OAuthButtons({ nextPath = "/dashboard" }: Props) {
  const handleSignIn = async (provider: "google" | "apple") => {
    const supabase = createClient();
    if (!supabase) {
      window.alert("Supabase env is not configured yet. Add your keys to .env.local first.");
      return;
    }
    const origin = window.location.origin;
    await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
      },
    });
  };

  return (
    <div className="space-y-3">
      {!hasSupabaseEnv() && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          OAuth setup required: add Supabase keys to `.env.local`.
        </div>
      )}
      <div className="flex flex-wrap gap-3">
      <button
        onClick={() => handleSignIn("google")}
        disabled={!hasSupabaseEnv()}
        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50"
      >
        <Chrome className="h-4 w-4" />
        Continue with Google
      </button>
      <button
        onClick={() => handleSignIn("apple")}
        disabled={!hasSupabaseEnv()}
        className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white hover:bg-black"
      >
        <Apple className="h-4 w-4" />
        Continue with Apple
      </button>
      </div>
    </div>
  );
}
