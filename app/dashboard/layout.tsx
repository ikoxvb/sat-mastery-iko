import { createClient, hasSupabaseEnv } from "@/lib/supabase/server";
import { ensureProfile } from "@/lib/supabase/profile";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { PresenceHeartbeat } from "@/components/dashboard/presence-heartbeat";
import { SidebarShell } from "@/components/dashboard/sidebar-shell";
import { isAdminEmail } from "@/lib/supabase/admin";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

function getFirstName(user: Awaited<ReturnType<typeof createClient>> extends never ? never : any) {
  const meta = user?.user_metadata ?? {};
  const fullName =
    meta.first_name ??
    meta.given_name ??
    meta.name ??
    meta.full_name ??
    (typeof user?.email === "string" ? user.email.split("@")[0] : null);

  return typeof fullName === "string" ? fullName.split(" ")[0] : null;
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = cookies();
  const hasDirectAccess = cookieStore.get("sat_direct_access")?.value === "1";
  const supabase = createClient();
  const user =
    supabase && hasSupabaseEnv()
      ? (await supabase.auth.getUser()).data.user
      : null;

  if (!user && !hasDirectAccess) {
    redirect("/auth");
  }

  const profile = user ? await ensureProfile(user) : null;
  const firstName = profile?.first_name ?? getFirstName(user) ?? (hasDirectAccess ? "Ilgar" : null);
  const isAdmin = isAdminEmail(user?.email);

  return (
    <SidebarShell
      userName={firstName}
      isAdmin={isAdmin}
      authSlot={
        user ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">Signed in as</p>
            <p className="mt-1 font-semibold text-slate-900">{user.email}</p>
            <div className="mt-4">
              <SignOutButton />
            </div>
          </div>
        ) : hasDirectAccess ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">Direct access mode</p>
            <p className="mt-1 font-semibold text-slate-900">Temporary live session</p>
            <div className="mt-4">
              <SignOutButton />
            </div>
          </div>
        ) : null
      }
    >
      {user ? <PresenceHeartbeat /> : null}
      {children}
    </SidebarShell>
  );
}
