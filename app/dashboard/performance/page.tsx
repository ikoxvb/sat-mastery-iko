export default function PerformancePage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Performance</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Track your SAT growth</h1>
        <p className="mt-3 text-slate-600">
          Review recent momentum, accuracy, pacing, and section-level readiness in one place.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          { label: "Solved today", value: "12" },
          { label: "Average accuracy", value: "78%" },
          { label: "Weekly sessions", value: "5" },
        ].map((item) => (
          <div key={item.label} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-2 text-4xl font-bold text-slate-950">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Section Snapshot</p>
          <div className="mt-6 space-y-5">
            {[
              { label: "Reading & Writing", value: "610", width: "76%" },
              { label: "Math", value: "680", width: "85%" },
              { label: "Vocabulary Mastery", value: "21%", width: "21%" },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-slate-200">
                  <div className="h-3 rounded-full bg-slate-900" style={{ width: item.width }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Next Priorities</p>
          <div className="mt-5 space-y-4">
            {[
              "Finish one timed math session in focus mode.",
              "Review 10 advanced vocabulary words in context.",
              "Raise weekly accuracy above 80 percent.",
              "Complete 1 full mixed test this week.",
            ].map((item) => (
              <div key={item} className="rounded-2xl bg-slate-50 px-4 py-4 text-sm font-medium text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
