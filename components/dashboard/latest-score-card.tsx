"use client";

import { useEffect, useState } from "react";
import { hasSupabaseEnv } from "@/lib/supabase/client";

const SCORE_KEY = "sat-mastery-latest-score";

export function LatestScoreCard({ initialScore = 1310 }: { initialScore?: number }) {
  const [editing, setEditing] = useState(false);
  const [score, setScore] = useState(initialScore);
  const [draft, setDraft] = useState(String(initialScore));
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (hasSupabaseEnv()) {
      setScore(initialScore);
      setDraft(String(initialScore));
      return;
    }

    const saved = window.localStorage.getItem(SCORE_KEY);
    if (saved) {
      setScore(Number(saved));
      setDraft(saved);
    }
  }, [initialScore]);

  const save = async () => {
    const next = Math.max(400, Math.min(1600, Number(draft) || initialScore));
    setSaving(true);
    setMessage("");

    if (hasSupabaseEnv()) {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ latest_sat_score: next }),
      });

      const result = await response.json();
      if (!response.ok) {
        setSaving(false);
        setMessage(result.error ?? "Could not save your score.");
        return;
      }

      setScore(result.profile.latest_sat_score);
      setDraft(String(result.profile.latest_sat_score));
      setEditing(false);
      setSaving(false);
      setMessage("Saved to your profile.");
      return;
    }

    setScore(next);
    setDraft(String(next));
    setEditing(false);
    window.localStorage.setItem(SCORE_KEY, String(next));
    setSaving(false);
    setMessage("Saved on this device.");
  };

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Latest SAT Score</p>
      {editing ? (
        <div className="mt-4 space-y-3">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-400"
          />
          <div className="flex gap-3">
            <button onClick={save} disabled={saving} className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white disabled:opacity-60">
              {saving ? "Saving..." : "Save"}
            </button>
            <button onClick={() => setEditing(false)} className="rounded-2xl bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-800">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className="mt-3 text-5xl font-bold text-slate-950">{score}</p>
          <button onClick={() => setEditing(true)} className="mt-4 rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-200">
            Edit Score
          </button>
        </>
      )}
      {message && <p className="mt-3 text-sm font-semibold text-slate-600">{message}</p>}
    </div>
  );
}
