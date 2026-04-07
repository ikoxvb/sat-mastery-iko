"use client";

import { useEffect, useMemo, useState } from "react";

export function CountdownCard() {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const examDate = useMemo(() => {
    const current = new Date();
    let year = current.getFullYear();
    const maySecond = new Date(`${year}-05-02T00:00:00`);
    if (current > maySecond) year += 1;
    return new Date(`${year}-05-02T00:00:00`);
  }, []);

  const countdown = useMemo(() => {
    const diff = Math.max(0, examDate.getTime() - now);
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }, [examDate, now]);

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">May 2 Exam</p>
      <h3 className="mt-3 text-3xl font-bold text-slate-950">SAT Countdown</h3>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Days", value: countdown.days },
          { label: "Hours", value: countdown.hours },
          { label: "Minutes", value: countdown.minutes },
          { label: "Seconds", value: countdown.seconds },
        ].map((item) => (
          <div key={item.label} className="rounded-3xl bg-slate-50 p-5 text-center">
            <p className="text-4xl font-bold text-slate-950">{item.value}</p>
            <p className="mt-2 text-sm text-slate-500">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
