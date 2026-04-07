"use client";

import Link from "next/link";
import { ArrowLeft, Calculator, ChevronDown, ChevronUp, CircleSlash } from "lucide-react";
import { useMemo, useState } from "react";
import type { MathTopic } from "@/src/data/mathQuestionBank";

export function MathTopicViewer({
  topic,
  focusMode = false,
  goBackHref = "/dashboard/question-bank",
}: {
  topic: MathTopic;
  focusMode?: boolean;
  goBackHref?: string;
}) {
  const questions = useMemo(() => topic.samples, [topic]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [navOpen, setNavOpen] = useState(true);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [eliminatedChoices, setEliminatedChoices] = useState<number[]>([]);
  const [calculatorOpen, setCalculatorOpen] = useState(true);
  const activeQuestion = questions[activeIndex];

  function openQuestion(index: number) {
    setActiveIndex(index);
    setSelectedChoice(null);
    setSubmitted(false);
    setEliminatedChoices([]);
  }

  function toggleEliminate(index: number) {
    if (selectedChoice === index) {
      return;
    }

    setEliminatedChoices((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );
  }

  return (
    <div className={focusMode ? "min-h-screen bg-[radial-gradient(circle_at_top,_#e0f2fe,_#f8fafc_45%,_#eef2ff)]" : "space-y-6"}>
      {focusMode ? (
        <div className="sticky top-0 z-20 border-b border-sky-100 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-[1750px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <Link
                href={goBackHref}
                className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                <ArrowLeft className="h-4 w-4" />
                Go back
              </Link>
              <span className="hidden rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700 sm:inline">
                Math Practice
              </span>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-950">{String(activeIndex + 1).padStart(2, "0")}</p>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{topic.title}</p>
            </div>
            <button
              onClick={() => setCalculatorOpen((current) => !current)}
              className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 transition hover:border-sky-300 hover:bg-sky-100"
            >
              <Calculator className="h-4 w-4" />
              {calculatorOpen ? "Hide Desmos" : "Show Desmos"}
            </button>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[2.25rem] border border-slate-200 bg-white shadow-sm">
          <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-slate-950 px-8 py-8 text-white">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(34,211,238,0.25),rgba(59,130,246,0.45),rgba(15,23,42,0.9))]" />
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:36px_36px]" />
            <div className="relative">
              <Link
                href={goBackHref}
                className="inline-flex items-center gap-2 rounded-2xl bg-white/12 px-4 py-3 text-sm font-semibold text-white backdrop-blur-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Bank
              </Link>
              <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-100">{topic.category}</p>
                  <h1 className="mt-3 max-w-3xl text-4xl font-bold">{topic.title}</h1>
                  <p className="mt-4 max-w-3xl text-lg text-sky-50/85">{topic.description}</p>
                </div>
                <button
                  onClick={() => setCalculatorOpen((current) => !current)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5"
                >
                  <Calculator className="h-4 w-4" />
                  {calculatorOpen ? "Hide Desmos" : "Open Desmos"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={focusMode ? "mx-auto max-w-[1750px] px-4 py-5 sm:px-6" : ""}>
        <div className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
            <div className="grid border-b border-slate-200 bg-slate-50 px-5 py-4 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-lg font-bold text-white">
                {activeIndex + 1}
              </div>
              <div className="mt-3 lg:mt-0">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{activeQuestion.label}</p>
                <p className="mt-1 text-base font-semibold text-slate-900">{topic.title}</p>
              </div>
              <div className="mt-3 text-sm font-semibold text-slate-500 lg:mt-0 lg:text-right">
                {activeIndex + 1} / {questions.length}
              </div>
            </div>

            <div className="p-5 sm:p-7">
              {activeQuestion.stimulus ? (
                <div className="rounded-[1.5rem] border border-sky-100 bg-sky-50/80 p-5 text-base leading-8 text-slate-700">
                  {activeQuestion.stimulus}
                </div>
              ) : null}

              <p className="mt-6 text-[1.85rem] font-semibold leading-[1.35] text-slate-950">{activeQuestion.prompt}</p>

              <div className="mt-6 space-y-4">
                {activeQuestion.choices.map((choice, index) => {
                  const choiceLetter = String.fromCharCode(65 + index);
                  const isEliminated = eliminatedChoices.includes(index);
                  const showCorrect = submitted && index === activeQuestion.correctIndex;
                  const showIncorrect = submitted && selectedChoice === index && index !== activeQuestion.correctIndex;

                  return (
                    <div key={`${activeQuestion.id}-${index}`} className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          setSelectedChoice(index);
                          setSubmitted(false);
                        }}
                        className={`flex-1 rounded-[1.5rem] border p-5 text-left transition ${
                          showCorrect
                            ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                            : showIncorrect
                              ? "border-rose-500 bg-rose-50 text-rose-700"
                              : selectedChoice === index
                                ? "border-slate-900 bg-slate-50 text-slate-950"
                                : "border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50"
                        } ${isEliminated ? "opacity-40" : ""}`}
                      >
                        <div className="flex items-start gap-4">
                          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-current text-2xl font-bold">
                            {choiceLetter}
                          </span>
                          <span className={`flex-1 text-[1.02rem] leading-8 ${isEliminated ? "line-through" : ""}`}>{choice}</span>
                        </div>
                      </button>
                      <button
                        onClick={() => toggleEliminate(index)}
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition ${
                          isEliminated
                            ? "border-slate-900 bg-slate-900 text-white"
                            : "border-slate-300 bg-white text-slate-500 hover:border-slate-400"
                        }`}
                        title="Eliminate choice"
                      >
                        <CircleSlash className="h-5 w-5" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setSubmitted(true)}
                  disabled={selectedChoice === null}
                  className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
                >
                  Check answer
                </button>
                <button
                  onClick={() => openQuestion((activeIndex + 1) % questions.length)}
                  className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  Next question
                </button>
              </div>

              {submitted ? (
                <div
                  className={`mt-5 rounded-[1.5rem] border px-5 py-4 ${
                    selectedChoice === activeQuestion.correctIndex ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50"
                  }`}
                >
                  <p
                    className={`text-sm font-semibold uppercase tracking-[0.15em] ${
                      selectedChoice === activeQuestion.correctIndex ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {selectedChoice === activeQuestion.correctIndex ? "Correct" : "Try Again"}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{activeQuestion.explanation}</p>
                </div>
              ) : null}
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
              <button
                onClick={() => setNavOpen((current) => !current)}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Question Grid</p>
                  <p className="mt-1 text-xl font-bold text-slate-950">{questions.length} SAT-style math questions</p>
                </div>
                {navOpen ? <ChevronUp className="h-5 w-5 text-slate-500" /> : <ChevronDown className="h-5 w-5 text-slate-500" />}
              </button>

              {navOpen ? (
                <div className="grid grid-cols-3 gap-3 border-t border-slate-100 px-5 py-5 sm:grid-cols-4">
                  {questions.map((question, index) => (
                    <button
                      key={question.id}
                      onClick={() => openQuestion(index)}
                      className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                        index === activeIndex
                          ? "border-slate-950 bg-slate-950 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-4">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Calculator</p>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <p className="text-xl font-bold text-slate-950">Desmos graphing calculator</p>
                  <a
                    href="https://www.desmos.com/calculator"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-100"
                  >
                    Open full screen
                  </a>
                </div>
              </div>

              {calculatorOpen ? (
                <div className="h-[420px] bg-slate-950">
                  <iframe
                    title="Desmos Graphing Calculator"
                    src="https://www.desmos.com/calculator"
                    className="h-full w-full"
                  />
                </div>
              ) : (
                <div className="px-5 py-10 text-center text-sm leading-7 text-slate-500">
                  Desmos is hidden right now. Use the calculator toggle to bring it back beside the question set.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
