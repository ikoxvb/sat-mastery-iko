import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export type UserProfile = {
  id: string;
  email: string;
  first_name: string;
  latest_sat_score: number;
  streak_count: number;
  last_solved_on: string | null;
};

function getFirstNameFromUser(user: User) {
  const meta = user.user_metadata ?? {};
  const fullName =
    meta.first_name ??
    meta.given_name ??
    meta.name ??
    meta.full_name ??
    (typeof user.email === "string" ? user.email.split("@")[0] : "Student");

  return typeof fullName === "string" ? fullName.split(" ")[0] : "Student";
}

export async function ensureProfile(user: User) {
  const supabase = createClient();
  if (!supabase) {
    return null;
  }

  const payload = {
    id: user.id,
    email: user.email ?? "",
    first_name: getFirstNameFromUser(user),
  };

  await supabase.from("profiles").upsert(payload, { onConflict: "id" });

  const { data } = await supabase
    .from("profiles")
    .select("id, email, first_name, latest_sat_score, streak_count, last_solved_on")
    .eq("id", user.id)
    .single();

  return (data ?? null) as UserProfile | null;
}

export async function getProfile(userId: string) {
  const supabase = createClient();
  if (!supabase) {
    return null;
  }

  const { data } = await supabase
    .from("profiles")
    .select("id, email, first_name, latest_sat_score, streak_count, last_solved_on")
    .eq("id", userId)
    .maybeSingle();

  return (data ?? null) as UserProfile | null;
}
