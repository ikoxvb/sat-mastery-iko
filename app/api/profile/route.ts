import { NextResponse } from "next/server";
import { createClient, hasSupabaseEnv } from "@/lib/supabase/server";
import { ensureProfile } from "@/lib/supabase/profile";

export async function GET() {
  if (!hasSupabaseEnv()) {
    return NextResponse.json({ profile: null }, { status: 200 });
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
  return NextResponse.json({ profile });
}

export async function PUT(request: Request) {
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

  const body = await request.json();
  await ensureProfile(user);
  const latestScore = Number(body.latest_sat_score);
  const firstName = typeof body.first_name === "string" ? body.first_name.trim() : undefined;

  const updates: Record<string, unknown> = {};

  if (Number.isFinite(latestScore)) {
    updates.latest_sat_score = Math.max(400, Math.min(1600, Math.round(latestScore / 10) * 10));
  }

  if (firstName) {
    updates.first_name = firstName;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "No valid updates." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", user.id)
    .select("id, email, first_name, latest_sat_score, streak_count, last_solved_on")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ profile: data });
}
