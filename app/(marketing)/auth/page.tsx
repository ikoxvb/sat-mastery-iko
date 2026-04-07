import { AuthShellCard } from "@/components/auth/auth-shell-card";
import { createClient, hasSupabaseEnv } from "@/lib/supabase/server";
import { ArrowRight, Brain, Sparkles, Target } from "lucide-react";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function AuthPage({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  const cookieStore = cookies();
  const hasDirectAccess = cookieStore.get("sat_direct_access")?.value === "1";
  const supabase = createClient();
  const user =
    supabase && hasSupabaseEnv()
      ? (await supabase.auth.getUser()).data.user
      : null;

  if (user || hasDirectAccess) {
    redirect("/dashboard");
  }

  const showSignIn =
    searchParams?.signin === "1" ||
    (Array.isArray(searchParams?.signin) && searchParams?.signin.includes("1"));
  const showSignUp =
    searchParams?.signup === "1" ||
    (Array.isArray(searchParams?.signup) && searchParams?.signup.includes("1"));
  const showAuthOnly = showSignIn || showSignUp;
  const initialMode = showSignUp ? "signup" : "login";
  const errorParam = searchParams?.error;
  const errorMessage = Array.isArray(errorParam) ? errorParam[0] : errorParam;

  return (
    <div className="min-h-screen overflow-hidden bg-[#060816] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.22),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(249,115,22,0.12),transparent_26%),linear-gradient(180deg,#07111c_0%,#08111a_40%,#0b1325_100%)]" />
      <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(148,163,184,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.18)_1px,transparent_1px)] [background-size:52px_52px]" />
      <div className="absolute inset-0 opacity-70 [background-image:radial-gradient(circle_at_20%_30%,rgba(129,140,248,0.9)_0,transparent_1.2%),radial-gradient(circle_at_78%_22%,rgba(56,189,248,0.85)_0,transparent_1%),radial-gradient(circle_at_64%_74%,rgba(168,85,247,0.65)_0,transparent_1.1%),radial-gradient(circle_at_32%_82%,rgba(99,102,241,0.75)_0,transparent_1%)] [background-size:240px_240px]" />
      <div className="absolute left-[-10rem] top-24 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="absolute bottom-0 right-[-8rem] h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {!showAuthOnly ? (
          <div className="flex items-center justify-end gap-3 pb-8">
            <a
              href="/auth?signup=1"
              className="inline-flex items-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 backdrop-blur transition hover:bg-white/10"
            >
              Sign Up
            </a>
            <a
              href="/auth?signup=1"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(139,92,246,0.35)] transition hover:scale-[1.01]"
            >
              Start Free
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        ) : null}

        <div
          className={
            showAuthOnly
              ? "flex min-h-screen items-center justify-center"
              : "grid gap-10 lg:grid-cols-[1.02fr_0.98fr]"
          }
        >
          {!showAuthOnly ? (
            <section className="flex flex-col justify-center py-4 lg:min-h-[46rem] lg:py-10">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/8 px-5 py-2 text-sm font-semibold text-sky-100 shadow-[0_0_0_1px_rgba(56,189,248,0.08)] backdrop-blur">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(74,222,128,0.95)]" />
                The Next SAT Breakthrough
              </div>

              <h1 className="mt-8 max-w-4xl text-5xl font-black leading-[0.94] tracking-[-0.055em] text-white sm:text-6xl xl:text-[5.8rem]">
                <span className="block bg-gradient-to-r from-sky-200 via-cyan-300 to-emerald-200 bg-clip-text text-transparent">
                  Ace the Exam.
                </span>
                <span className="mt-1 block text-white">Reach the Top.</span>
                <span className="mt-1 block text-white/30">Win Big.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                The future belongs to those who prepare for it today. Your 1600 is not a dream, it&apos;s a plan.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/auth?signup=1"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-cyan-500 px-7 py-4 text-base font-semibold text-white shadow-[0_18px_50px_rgba(14,165,233,0.35)] transition hover:scale-[1.01]"
                >
                  Start Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="inline-flex items-center rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-base font-semibold text-slate-200 backdrop-blur">
                  Serious prep. Clean execution.
                </div>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    value: "3000+",
                    label: "official-style drills",
                    icon: Target,
                  },
                  {
                    value: "297",
                    label: "vocabulary words live",
                    icon: Brain,
                  },
                  {
                    value: "24/7",
                    label: "focus-ready platform",
                    icon: Sparkles,
                  },
                ].map((item) => (
                  <div key={item.label} className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
                    <item.icon className="h-5 w-5 text-cyan-300" />
                    <p className="mt-5 text-4xl font-black tracking-[-0.04em] text-white">{item.value}</p>
                    <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <section className="flex flex-col justify-center gap-6 py-4 lg:min-h-[46rem] lg:py-0">
            {!showAuthOnly ? (
              <div className="animate-auth-float ml-auto w-full max-w-[25rem] rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-[0_25px_100px_rgba(2,6,23,0.45)] backdrop-blur-xl">
                <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.16),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.14),transparent_28%)]" />
                  <div className="pointer-events-none absolute -right-10 top-4 h-28 w-28 animate-[pulse_4s_ease-in-out_infinite] rounded-full bg-cyan-300/10 blur-2xl" />
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Projected Score</p>
                      <p className="mt-5 animate-auth-score text-7xl font-black tracking-[-0.06em] text-white">1450</p>
                      <p className="mt-2 text-base text-slate-400">focused pace, steady climb</p>
                    </div>
                    <div className="animate-auth-badge rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300">
                      +150
                    </div>
                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4 transition duration-300 hover:-translate-y-1">
                      <p className="text-sm text-slate-400">Verbal</p>
                      <p className="mt-3 text-4xl font-black text-amber-300">650</p>
                    </div>
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4 transition duration-300 hover:-translate-y-1">
                      <p className="text-sm text-slate-400">Math</p>
                      <p className="mt-3 text-4xl font-black text-cyan-300">800</p>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flex items-center justify-between text-sm text-slate-400">
                      <span>Readiness</span>
                      <span>92.5%</span>
                    </div>
                    <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
                      <div className="animate-auth-progress h-full w-[92.5%] rounded-full bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-300" />
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {showAuthOnly ? (
              <div className="grid w-full max-w-2xl gap-6" id="auth-panel">
                {errorMessage ? (
                  <div className="rounded-[1.5rem] border border-rose-400/30 bg-rose-500/10 px-5 py-4 text-sm font-medium text-rose-100 backdrop-blur">
                    {errorMessage}
                  </div>
                ) : null}
                <AuthShellCard initialMode={initialMode} />
              </div>
            ) : null}
          </section>
        </div>
      </div>
    </div>
  );
}
