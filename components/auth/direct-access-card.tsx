"use client";

import { useSearchParams } from "next/navigation";

export function DirectAccessCard() {
  const searchParams = useSearchParams();
  const invalid = searchParams?.get("direct") === "invalid";

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Direct Access</p>
      <h2 className="mt-3 text-3xl font-bold text-slate-950">Enter now</h2>
      <p className="mt-3 text-slate-600">
        Use the temporary live access code to enter the dashboard right away while email delivery is rate-limited.
      </p>
      <form action="/auth/direct" method="post" className="mt-5 space-y-4">
        <input
          name="code"
          type="text"
          placeholder="Enter access code"
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-400"
        />
        <button className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">
          Enter Dashboard
        </button>
      </form>
      <p className="mt-4 text-sm text-slate-500">
        Direct access is private and not shown publicly on the page.
      </p>
      {invalid && <p className="mt-4 text-sm font-semibold text-red-600">Incorrect access code.</p>}
    </div>
  );
}
