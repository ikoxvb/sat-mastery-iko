import Link from "next/link";
import { Calculator } from "lucide-react";
import { readingWritingGroups } from "@/src/data/readingWritingBank";
import { mathGroups } from "@/src/data/mathQuestionBank";

export default function QuestionBankRoute() {
  const totalReadingWriting = readingWritingGroups.reduce((sum, group) => sum + group.total, 0);
  const totalMath = mathGroups.reduce((sum, group) => sum + group.total, 0);

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Question Bank</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">SAT topic library</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Reading & Writing and Math are now separated into their own banks so you can jump straight into the exact SAT skill you want to practice.
        </p>
      </div>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-[2.25rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="rounded-[2rem] bg-gradient-to-r from-fuchsia-600 via-violet-500 to-sky-500 px-7 py-7 text-white shadow-lg">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-4xl font-bold">Reading & Writing</p>
                <p className="mt-2 text-lg text-fuchsia-50">{totalReadingWriting} questions</p>
              </div>
              <div className="rounded-2xl bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm">
                {readingWritingGroups.length} topic groups ready
              </div>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-4 rounded-[1.75rem] bg-slate-50 px-5 py-4">
            <p className="text-sm leading-6 text-slate-600">Passage-based verbal drills organized by official SAT skill categories.</p>
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">Review topics</span>
          </div>
        </div>

        <div className="rounded-[2.25rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-slate-950 px-7 py-7 text-white shadow-lg">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(34,211,238,0.25),rgba(59,130,246,0.5),rgba(15,23,42,0.95))]" />
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:34px_34px]" />
            <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-4xl font-bold">Math</p>
                <p className="mt-2 text-lg text-sky-100">{totalMath} questions</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-2xl bg-white/12 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm">
                <Calculator className="h-4 w-4" />
                Desmos enabled
              </div>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-4 rounded-[1.75rem] border border-sky-100 bg-sky-50/70 px-5 py-4">
            <p className="text-sm leading-6 text-slate-600">
              SAT Math domains split into separate topic banks with built-in Desmos support and answer explanations.
            </p>
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-sky-700 shadow-sm">Graph + solve</span>
          </div>
        </div>
      </section>

      <section className="rounded-[2.25rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-fuchsia-500">Section One</p>
            <h2 className="mt-2 text-4xl font-bold text-slate-950">Reading & Writing</h2>
            <p className="mt-2 max-w-3xl text-slate-600">Choose a verbal topic bank and open its full focus-mode question set.</p>
          </div>
          <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">
            {totalReadingWriting} total questions
          </div>
        </div>

        <div className="mt-8 space-y-8">
          {readingWritingGroups.map((group) => (
            <div key={group.title}>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-3xl font-bold text-slate-950">{group.title}</h3>
                <div className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-500">
                  <span>{group.total} questions</span>
                </div>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {group.topics.map((topic) => (
                  <Link
                    key={topic.slug}
                    href={`/question-bank/topics/${topic.slug}`}
                    className="group rounded-[1.75rem] border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                  >
                    <div className={`h-2 w-full rounded-full bg-gradient-to-r ${topic.accent}`} />
                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xl font-bold text-slate-950">{topic.title}</p>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{topic.description}</p>
                      </div>
                      <div className="rounded-2xl bg-slate-100 px-4 py-3 text-right">
                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Questions</p>
                        <p className="mt-1 text-2xl font-bold text-slate-950">{topic.count}</p>
                      </div>
                    </div>
                    <div className="mt-5 flex items-center justify-between text-sm font-semibold text-slate-500">
                      <span>{topic.completed} completed</span>
                      <span className="text-slate-900 transition group-hover:translate-x-1">Open topic →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[2.25rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600">Section Two</p>
            <h2 className="mt-2 text-4xl font-bold text-slate-950">Math</h2>
            <p className="mt-2 max-w-3xl text-slate-600">
              Practice SAT Math by domain and subtopic, then keep Desmos open beside the question while you solve.
            </p>
          </div>
          <div className="rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">{totalMath} total questions</div>
        </div>

        <div className="mt-8 space-y-8">
          {mathGroups.map((group) => (
            <div key={group.title}>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-3xl font-bold text-slate-950">{group.title}</h3>
                <div className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-500">
                  <span>{group.total} questions</span>
                </div>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {group.topics.map((topic) => (
                  <Link
                    key={topic.slug}
                    href={`/question-bank/math/${topic.slug}`}
                    className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                  >
                    <div className={`h-2 w-full rounded-t-[1.75rem] bg-gradient-to-r ${topic.accent}`} />
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xl font-bold text-slate-950">{topic.title}</p>
                          <p className="mt-2 text-sm leading-6 text-slate-600">{topic.description}</p>
                        </div>
                        <div className="rounded-2xl bg-sky-50 px-4 py-3 text-right">
                          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-sky-700">Questions</p>
                          <p className="mt-1 text-2xl font-bold text-slate-950">{topic.count}</p>
                        </div>
                      </div>
                      <div className="mt-5 flex items-center justify-between text-sm font-semibold text-slate-500">
                        <span className="inline-flex items-center gap-2 text-sky-700">
                          <Calculator className="h-4 w-4" />
                          Desmos ready
                        </span>
                        <span className="text-slate-900 transition group-hover:translate-x-1">Open topic →</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
