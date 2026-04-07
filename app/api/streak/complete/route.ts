import { NextResponse } from "next/server";
import { createClient, hasSupabaseEnv } from "@/lib/supabase/server";
import { ensureProfile } from "@/lib/supabase/profile";

function todayUtcDate() {
  return new Date().toISOString().slice(0, 10);
}

export async function POST() {
  if (!hasSupabaseEnv()) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 400 });
  }

  const supabase = createClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 500 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profile = await ensureProfile(user);
  const today = todayUtcDate();

  if (profile?.last_solved_on === today) {
    return NextResponse.json({ streak: profile.streak_count, alreadyCounted: true });
  }

  const nextStreak = (profile?.streak_count ?? 0) + 1;
  const { data, error } = await supabase
    .from("profiles")
    .update({
      streak_count: nextStreak,
      last_solved_on: today,
    })
    .eq("id", user.id)
    .select("streak_count")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ streak: data.streak_count, alreadyCounted: false });
}
