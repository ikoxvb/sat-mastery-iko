"use client";

import { LogOut } from "lucide-react";

export function SignOutButton() {
  return (
    <form action="/auth/signout" method="post">
      <button className="inline-flex items-center gap-2 rounded-2xl bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-300">
        <LogOut className="h-4 w-4" />
        Sign out
      </button>
    </form>
  );
}
