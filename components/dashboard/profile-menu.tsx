"use client";

import { useState } from "react";
import { LogOut, Save, Settings2, UserRound } from "lucide-react";

type Props = {
  initialFirstName: string;
  email: string | null;
};

export function ProfileMenu({ initialFirstName, email }: Props) {
  const [open, setOpen] = useState(false);
  const [firstName, setFirstName] = useState(initialFirstName);
  const [draft, setDraft] = useState(initialFirstName);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSave() {
    const next = draft.trim();
    if (!next) {
      setMessage("Enter a valid name.");
      return;
    }

    setSaving(true);
    setMessage("");

    const response = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ first_name: next }),
    });

    const result = await response.json();

    if (!response.ok) {
      setSaving(false);
      setMessage(result.error ?? "Could not update your name.");
      return;
    }

    setFirstName(result.profile.first_name);
    setDraft(result.profile.first_name);
    setSaving(false);
    setMessage("Name updated.");
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
      >
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 to-indigo-400 text-slate-950">
          <UserRound className="h-5 w-5" />
        </span>
        <span className="text-left">
          <span className="block text-xs uppercase tracking-[0.2em] text-slate-300">Profile</span>
          <span className="block text-base">{firstName}</span>
        </span>
      </button>

      {open ? (
        <div className="absolute right-0 top-[calc(100%+0.75rem)] z-30 w-[22rem] rounded-[1.75rem] border border-slate-200 bg-white p-5 text-slate-900 shadow-[0_30px_80px_rgba(15,23,42,0.18)]">
          <div className="flex items-start gap-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">
              <Settings2 className="h-5 w-5 text-slate-700" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Account</p>
              <p className="mt-1 text-lg font-bold text-slate-950">{firstName}</p>
              <p className="text-sm text-slate-500">{email ?? "No email address"}</p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Username</span>
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400"
                placeholder="Enter your name"
              />
            </label>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save username"}
            </button>
          </div>

          {message ? <p className="mt-3 text-sm font-semibold text-slate-600">{message}</p> : null}

          <form action="/auth/signout" method="post" className="mt-5">
            <button className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-200">
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
