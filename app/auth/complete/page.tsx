"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient, hasSupabaseEnv } from "@/lib/supabase/client";

export default function OAuthCompletePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    let cancelled = false;

    async function completeOAuth() {
      if (!hasSupabaseEnv()) {
        router.replace("/auth?signin=1&error=config");
        return;
      }

      const code = searchParams.get("code");
      const next = searchParams.get("next") ?? "/dashboard";

      if (!code) {
        router.replace("/auth?signin=1&error=Missing authentication code");
        return;
      }

      const supabase = createClient();
      if (!supabase) {
        router.replace("/auth?signin=1&error=config");
        return;
      }

      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) {
        router.replace(`/auth?signin=1&error=${encodeURIComponent(error.message)}`);
        return;
      }

      if (!cancelled) {
        router.replace(next);
        router.refresh();
      }
    }

    void completeOAuth();

    return () => {
      cancelled = true;
    };
  }, [router, searchParams]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#060816] px-6 text-white">
      <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center shadow-[0_25px_100px_rgba(2,6,23,0.45)] backdrop-blur-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-200">Google Sign In</p>
        <h1 className="mt-4 text-3xl font-bold">Completing your login...</h1>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Please wait while we finish your secure sign-in and send you to the dashboard.
        </p>
      </div>
    </main>
  );
}
