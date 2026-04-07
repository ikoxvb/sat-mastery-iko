"use client";

import { useCallback, useEffect, useState } from "react";
import { hasSupabaseEnv } from "@/lib/supabase/client";

const STREAK_KEY = "sat-mastery-next-streak";
const STREAK_DATE_KEY = "sat-mastery-next-streak-date";

export function useDailyStreak(initialStreak = 0) {
  const [streak, setStreak] = useState(initialStreak);

  useEffect(() => {
    if (hasSupabaseEnv()) {
      setStreak(initialStreak);
      return;
    }

    setStreak(Number(window.localStorage.getItem(STREAK_KEY) ?? "0"));
  }, [initialStreak]);

  const completeDailyQuestion = useCallback(async () => {
    if (hasSupabaseEnv()) {
      const response = await fetch("/api/streak/complete", { method: "POST" });
      const result = await response.json();
      if (response.ok && typeof result.streak === "number") {
        setStreak(result.streak);
        return result.streak;
      }
      return streak;
    }

    const today = new Date().toDateString();
    const lastDate = window.localStorage.getItem(STREAK_DATE_KEY);
    const current = Number(window.localStorage.getItem(STREAK_KEY) ?? "0");

    if (lastDate === today) {
      setStreak(current);
      return current;
    }

    const next = current + 1;
    window.localStorage.setItem(STREAK_KEY, String(next));
    window.localStorage.setItem(STREAK_DATE_KEY, today);
    setStreak(next);
    return next;
  }, [streak]);

  return { streak, completeDailyQuestion };
}
