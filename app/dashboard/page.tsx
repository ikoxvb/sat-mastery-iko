import Link from "next/link";
import { BookOpen, LineChart, Target } from "lucide-react";
import { CountdownCard } from "@/components/dashboard/countdown-card";
import { LatestScoreCard } from "@/components/dashboard/latest-score-card";
import { ProfileMenu } from "@/components/dashboard/profile-menu";
import { StreakCard } from "@/components/dashboard/streak-card";
import { createClient, hasSupabaseEnv } from "@/lib/supabase/server";
import { ensureProfile } from "@/lib/supabase/profile";
import { mathQuestions, questionBank, readingQuestions } from "@/src/data/questions";

function getFirstName(user: any) {
  const meta = user?.user_metadata ?? {};
  const fullName =
    meta.first_name ??
    meta.given_name ??
    meta.name ??
    meta.full_name ??
    (typeof user?.email === "string" ? user.email.split("@")[0] : null);

  return typeof fullName === "string" ? fullName.split(" ")[0] : "Student";
}

export default async function DashboardPage() {
  const supabase = createClient();
  const user =
    supabase && hasSupabaseEnv()
      ? (await supabase.auth.getUser()).data.user
      : null;
  const profile = user ? await ensureProfile(user) : null;
  const firstName = profile?.first_name ?? getFirstName(user);

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-300">Dashboard</p>
            <h1 className="mt-3 text-5xl font-bold leading-tight">Hello, {firstName}</h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-300">
              Professional SAT preparation workspace inspired by modern prep products, with question bank access, exam focus mode, and real-time solving tools.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/dashboard/question-bank" className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900">
                Open Question Bank
              </Link>
              <Link href="/dashboard/take-test" className="rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white">
                Take a Test
              </Link>
            </div>
          </div>
          {user ? <ProfileMenu initialFirstName={firstName} email={user.email ?? null} /> : null}
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <CountdownCard />
        <StreakCard initialStreak={profile?.streak_count ?? 0} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <LatestScoreCard initialScore={profile?.latest_sat_score ?? 1310} />
        <div className="grid gap-6 md:grid-cols-3">
        {[
          { label: "Reading Questions", value: `${readingQuestions.length}+`, icon: BookOpen },
          { label: "Math Questions", value: `${mathQuestions.length}+`, icon: LineChart },
          { label: "Total Question Bank", value: `${questionBank.length}+`, icon: Target },
        ].map((item) => (
          <div key={item.label} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="inline-flex rounded-2xl bg-slate-100 p-3">
              <item.icon className="h-5 w-5 text-slate-700" />
            </div>
            <p className="mt-4 text-sm text-slate-500">{item.label}</p>
            <p className="mt-2 text-4xl font-bold text-slate-950">{item.value}</p>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}
