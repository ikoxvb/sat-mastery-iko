import { DirectAccessCard } from "@/components/auth/direct-access-card";
import { AuthShellCard } from "@/components/auth/auth-shell-card";
import { createClient, hasSupabaseEnv } from "@/lib/supabase/server";
import { BookOpen, Brain, GraduationCap, ShieldCheck } from "lucide-react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function AuthPage() {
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

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(129,140,248,0.18),_transparent_28%),linear-gradient(180deg,_#f8fafc,_#e2e8f0)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-2xl sm:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.35),transparent_30%),linear-gradient(135deg,rgba(15,23,42,0.98),rgba(30,41,59,0.9),rgba(29,78,216,0.72))]" />
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:34px_34px]" />
          <div className="absolute -left-20 top-24 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-sky-100 backdrop-blur">
              <GraduationCap className="h-4 w-4" />
              SAT Mastery Login
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.05em] sm:text-6xl xl:text-7xl">
              <span className="block bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent [text-shadow:0_0_30px_rgba(255,255,255,0.18)]">
                The future belongs
              </span>
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-200 bg-clip-text text-transparent [text-shadow:0_0_34px_rgba(56,189,248,0.28)]">
                to those who prepare
              </span>
              <span className="mt-2 block text-white">
                for it <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">today.</span>
              </span>
            </h1>
            <div className="mt-7 inline-flex max-w-2xl items-center gap-3 rounded-2xl border border-white/10 bg-white/8 px-5 py-4 backdrop-blur-sm">
              <div className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.9)]" />
              <p className="text-xl font-semibold leading-8 text-slate-100">
                Your <span className="bg-gradient-to-r from-cyan-300 to-sky-200 bg-clip-text text-transparent">1600</span> is not a dream, it&apos;s a plan.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                {
                  label: "Math + RW Bank",
                  value: "20+",
                  icon: BookOpen,
                  tone: "from-white/12 via-cyan-400/8 to-transparent",
                  glow: "shadow-[0_20px_60px_rgba(34,211,238,0.14)]",
                  caption: "Structured practice lanes",
                },
                {
                  label: "Vocabulary Words",
                  value: "297",
                  icon: Brain,
                  tone: "from-white/12 via-sky-400/8 to-transparent",
                  glow: "shadow-[0_20px_60px_rgba(96,165,250,0.14)]",
                  caption: "Imported and quiz-ready",
                },
                {
                  label: "Secure Access",
                  value: "Ready",
                  icon: ShieldCheck,
                  tone: "from-indigo-300/18 via-sky-300/10 to-cyan-300/10",
                  glow: "shadow-[0_24px_70px_rgba(99,102,241,0.18)]",
                  caption: "Clean login experience",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/6 p-5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 ${item.glow}`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.tone} opacity-90`} />
                  <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/8 blur-2xl transition duration-300 group-hover:bg-cyan-300/10" />
                  <div className="relative">
                    <div className="inline-flex rounded-2xl border border-white/10 bg-white/10 p-3 text-sky-100">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <p className="mt-5 text-[0.82rem] font-semibold uppercase tracking-[0.28em] text-slate-300">{item.label}</p>
                    <p className="mt-4 text-5xl font-black tracking-[-0.04em] text-white">{item.value}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-200/90">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-white/6 backdrop-blur-sm">
              <div className="border-b border-white/10 px-6 py-5">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-300">What You Unlock</p>
                <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-100">
                  A polished prep workspace designed to feel focused, motivating, and serious from the first login.
                </p>
              </div>
              <div className="grid gap-4 px-6 py-6">
                {[
                  {
                    badge: "01",
                    title: "Dashboard momentum",
                    text: "Track scores, streaks, and daily progress from one clean control center.",
                  },
                  {
                    badge: "02",
                    title: "Targeted SAT banks",
                    text: "Move between Math and Reading & Writing topic banks without losing flow.",
                  },
                  {
                    badge: "03",
                    title: "Vocabulary training",
                    text: "Use imported flashcards, quiz mode, and speed match to build real word recall.",
                  },
                ].map((item) => (
                  <div
                    key={item.badge}
                    className="flex items-start gap-4 rounded-[1.5rem] border border-white/10 bg-black/10 px-4 py-4 transition hover:border-cyan-300/20 hover:bg-white/8"
                  >
                    <div className="inline-flex min-w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 to-sky-400 px-3 py-2 text-sm font-black text-slate-950 shadow-[0_10px_30px_rgba(103,232,249,0.3)]">
                      {item.badge}
                    </div>
                    <div>
                      <p className="text-lg font-bold text-white">{item.title}</p>
                      <p className="mt-1 text-sm leading-7 text-slate-200/90">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <AuthShellCard />
          <DirectAccessCard />
        </div>
      </div>
    </div>
  );
}
