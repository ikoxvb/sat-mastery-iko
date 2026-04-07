import { Activity, Clock3, ShieldCheck, Users } from "lucide-react";
import { redirect } from "next/navigation";
import { createClient, hasSupabaseEnv } from "@/lib/supabase/server";
import { createAdminClient, hasAdminAccessEnv, isAdminEmail } from "@/lib/supabase/admin";

type AdminProfileRow = {
  id: string;
  email: string;
  first_name: string;
  latest_sat_score: number;
  streak_count: number;
  last_solved_on: string | null;
  created_at: string;
  updated_at: string;
};

function formatDate(value: string | null) {
  if (!value) {
    return "N/A";
  }

  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function getMinutesAgo(value: string) {
  const diffMs = Date.now() - new Date(value).getTime();
  return Math.max(0, Math.round(diffMs / 60000));
}

export default async function AdminDashboardPage() {
  const supabase = createClient();
  const user =
    supabase && hasSupabaseEnv()
      ? (await supabase.auth.getUser()).data.user
      : null;

  if (!user) {
    redirect("/auth");
  }

  if (!isAdminEmail(user.email)) {
    redirect("/dashboard");
  }

  const adminClient = createAdminClient();
  const hasAdminEnv = hasAdminAccessEnv();

  let profiles: AdminProfileRow[] = [];

  if (adminClient) {
    const { data } = await adminClient
      .from("profiles")
      .select("id, email, first_name, latest_sat_score, streak_count, last_solved_on, created_at, updated_at")
      .order("created_at", { ascending: false });

    profiles = (data ?? []) as AdminProfileRow[];
  }

  const now = Date.now();
  const fiveMinutesAgo = now - 5 * 60 * 1000;
  const onlineUsers = profiles.filter((profile) => new Date(profile.updated_at).getTime() >= fiveMinutesAgo);
  const joinedToday = profiles.filter((profile) => {
    const created = new Date(profile.created_at);
    const today = new Date();
    return (
      created.getFullYear() === today.getFullYear() &&
      created.getMonth() === today.getMonth() &&
      created.getDate() === today.getDate()
    );
  });

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-xl">
        <p className="text-sm uppercase tracking-[0.25em] text-slate-300">Admin Panel</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight">User activity and registration overview</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          Track every signup, monitor recent activity, and quickly understand how many students are inside the platform right now.
        </p>
      </section>

      {!hasAdminEnv && (
        <section className="rounded-[2rem] border border-amber-200 bg-amber-50 p-6 text-amber-950 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">Setup Needed</p>
          <p className="mt-3 text-lg font-semibold">Add `SUPABASE_SERVICE_ROLE_KEY` and `ADMIN_EMAILS` in Vercel.</p>
          <p className="mt-2 text-sm text-amber-800">
            The page is wired up, but full user visibility needs server-side admin access. `ADMIN_EMAILS` should include your login email.
          </p>
        </section>
      )}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total users", value: profiles.length, icon: Users },
          { label: "Online now", value: onlineUsers.length, icon: Activity },
          { label: "Joined today", value: joinedToday.length, icon: ShieldCheck },
          { label: "Avg. score", value: profiles.length ? Math.round(profiles.reduce((sum, row) => sum + row.latest_sat_score, 0) / profiles.length) : 0, icon: Clock3 },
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

      <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Users</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">Registered students</h2>
          </div>
          <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700">
            Online = active in the last 5 minutes
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead>
              <tr className="text-left text-xs uppercase tracking-[0.2em] text-slate-500">
                <th className="pb-4 pr-6">Student</th>
                <th className="pb-4 pr-6">Email</th>
                <th className="pb-4 pr-6">Joined</th>
                <th className="pb-4 pr-6">Last active</th>
                <th className="pb-4 pr-6">Score</th>
                <th className="pb-4 pr-6">Streak</th>
                <th className="pb-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {profiles.map((profile) => {
                const isOnline = new Date(profile.updated_at).getTime() >= fiveMinutesAgo;

                return (
                  <tr key={profile.id} className="align-top">
                    <td className="py-4 pr-6">
                      <p className="font-semibold text-slate-950">{profile.first_name}</p>
                      <p className="mt-1 text-xs text-slate-500">{profile.id.slice(0, 8)}...</p>
                    </td>
                    <td className="py-4 pr-6 text-sm text-slate-700">{profile.email || "No email"}</td>
                    <td className="py-4 pr-6 text-sm text-slate-700">{formatDate(profile.created_at)}</td>
                    <td className="py-4 pr-6 text-sm text-slate-700">
                      {formatDate(profile.updated_at)}
                      <span className="mt-1 block text-xs text-slate-500">{getMinutesAgo(profile.updated_at)} min ago</span>
                    </td>
                    <td className="py-4 pr-6 text-sm font-semibold text-slate-900">{profile.latest_sat_score}</td>
                    <td className="py-4 pr-6 text-sm font-semibold text-slate-900">{profile.streak_count}</td>
                    <td className="py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          isOnline ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {isOnline ? "Online" : "Offline"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {!profiles.length && (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center text-slate-500">
              No user profiles found yet.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
