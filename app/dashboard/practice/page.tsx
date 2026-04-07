import Link from "next/link";

export default function PracticePage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Practice</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Build your daily SAT routine</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Move between targeted math questions, mixed practice, and timed sessions without leaving the workspace.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {[
          {
            title: "Question Bank",
            text: "Browse individual math questions and open each one in its own timed solving page.",
            href: "/dashboard/question-bank",
            cta: "Open Bank",
          },
          {
            title: "Timed Test",
            text: "Launch a focused exam workspace with timer, answer validation, and Desmos support.",
            href: "/dashboard/take-test",
            cta: "Start Test",
          },
          {
            title: "Vocabulary Review",
            text: "Pair verbal drilling with math practice to build a complete SAT study workflow.",
            href: "/dashboard/vocabulary",
            cta: "Open Vocab",
          },
        ].map((item) => (
          <div key={item.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-950">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
            <Link href={item.href} className="mt-6 inline-flex rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white">
              {item.cta}
            </Link>
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          { label: "Recommended daily questions", value: "20" },
          { label: "Suggested study block", value: "45 min" },
          { label: "Focus mode sessions", value: "3" },
        ].map((item) => (
          <div key={item.label} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-2 text-4xl font-bold text-slate-950">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
