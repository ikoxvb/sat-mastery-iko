"use client";

import { Flame } from "lucide-react";
import { useDailyStreak } from "./use-daily-streak";

export function StreakCard({ initialStreak = 0 }: { initialStreak?: number }) {
  const { streak, completeDailyQuestion } = useDailyStreak(initialStreak);

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Daily Streak</p>
          <h3 className="mt-3 text-3xl font-bold text-slate-950">Stay consistent</h3>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
          <Flame className="h-4 w-4" />
          {streak} days
        </div>
      </div>
      <p className="mt-4 text-slate-600">Your streak goes up by 1 whenever you solve at least one question that day.</p>
      <button
        onClick={() => void completeDailyQuestion()}
        className="mt-5 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800"
      >
        Complete Daily Question
      </button>
    </div>
  );
}
