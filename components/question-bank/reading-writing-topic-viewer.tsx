"use client";

import Link from "next/link";
import { ArrowLeft, Bookmark, ChevronDown, ChevronUp, CircleSlash } from "lucide-react";
import { useMemo, useState } from "react";
import type { ReadingWritingTopic } from "@/src/data/readingWritingBank";

type GeneratedQuestion = {
  id: string;
  label: string;
  difficulty: "easy" | "medium" | "hard";
  prompt: string;
  stimulusTitle: string;
  stimulus: string;
  textOne?: string;
  textTwo?: string;
  choices: string[];
  correctIndex?: number;
  explanation?: string;
};

function buildQuestions(topic: ReadingWritingTopic): GeneratedQuestion[] {
  if (topic.count === 0 || topic.samples.length === 0) {
    return [];
  }

  return Array.from({ length: topic.count }, (_, index) => {
    const sample = topic.samples[index % topic.samples.length];
    const baseStimulus =
      "Researchers studying how students improve on the SAT often find that gains come not just from repetition, but from targeted review of patterns, wording, and evidence. Strong readers slow down enough to compare ideas carefully before choosing an answer.";
    const choiceSet = [
      "It directly supports the central claim made in the passage.",
      "It introduces a detail that weakens the passage’s reasoning.",
      "It shifts the focus to an unrelated historical example.",
      "It repeats an idea already stated without adding meaning.",
    ];

    return {
      id: sample.id || `${topic.slug}-${index + 1}`,
      label: sample.label,
      difficulty: sample.difficulty,
      prompt: sample.prompt,
      stimulusTitle:
        sample.textOne || topic.slug === "cross-text-connections"
          ? "Text Pair"
          : sample.stimulus || topic.slug === "rhetorical-synthesis"
            ? "Student Notes"
            : "Passage",
      stimulus:
        sample.stimulus ??
        (topic.slug === "rhetorical-synthesis"
          ? "• Researchers tracked student score growth over 8 weeks.\n• Students who reviewed mistakes weekly improved more than students who only took new tests.\n• The strongest gains appeared in Reading and Writing.\n• The student wants to emphasize the value of reviewing past errors."
          : baseStimulus),
      textOne: sample.textOne,
      textTwo: sample.textTwo,
      choices: sample.choices ?? choiceSet,
      correctIndex: sample.correctIndex,
      explanation: sample.explanation,
    };
  });
}

export function ReadingWritingTopicViewer({
  topic,
  focusMode = false,
  goBackHref = "/dashboard/question-bank",
}: {
  topic: ReadingWritingTopic;
  focusMode?: boolean;
  goBackHref?: string;
}) {
  const questions = useMemo(() => buildQuestions(topic), [topic]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [navOpen, setNavOpen] = useState(true);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [eliminatedChoices, setEliminatedChoices] = useState<number[]>([]);
  const activeQuestion = questions[activeIndex];
  const hasQuestions = questions.length > 0;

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

  function selectChoice(index: number) {
    setSelectedChoice(index);
    setSubmitted(false);
  }

  const hasAnswerKey = hasQuestions && typeof activeQuestion.correctIndex === "number";
  const isCorrect = hasAnswerKey && selectedChoice === activeQuestion.correctIndex;
  const canCheck = selectedChoice !== null;

  return (
    <div className={focusMode ? "min-h-screen bg-white" : "space-y-6"}>
      {focusMode ? (
        <div className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-[1700px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <Link
                href={goBackHref}
                className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                <ArrowLeft className="h-4 w-4" />
                Go back
              </Link>
              <span className="hidden text-sm font-semibold text-slate-400 sm:inline">Directions</span>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-950">{hasQuestions ? String(activeIndex + 1).padStart(2, "0") : "--"}</p>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{topic.title}</p>
            </div>
            <div className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">
              {hasQuestions ? `${activeIndex + 1} / ${topic.count}` : `0 / ${topic.count}`}
            </div>
          </div>
        </div>
      ) : (
        <div className={`rounded-[2.25rem] bg-gradient-to-r ${topic.accent} p-8 text-white shadow-lg`}>
          <Link
            href={goBackHref}
            className="inline-flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-3 text-sm font-semibold text-white backdrop-blur-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Bank
          </Link>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-white/80">{topic.category}</p>
          <h1 className="mt-3 text-4xl font-bold">{topic.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-white/85">{topic.description}</p>
        </div>
      )}

      <div className={focusMode ? "mx-auto max-w-[1700px] px-4 py-5 sm:px-6" : ""}>
        {!hasQuestions ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">No Questions Yet</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950">{topic.title} is currently empty</h2>
            <p className="mt-3 text-slate-600">
              This topic has been cleared so we can re-import the full question set cleanly.
            </p>
          </div>
        ) : (
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <div className="grid xl:grid-cols-[0.92fr_1.08fr]">
            <div className="border-b border-slate-200 p-5 xl:min-h-[720px] xl:border-b-0 xl:border-r xl:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">{activeQuestion.stimulusTitle}</p>
              {activeQuestion.textOne && (
                <div className="mt-6 rounded-[1.5rem] bg-slate-50 p-6 text-[1.12rem] leading-10 text-slate-900">
                  <p className="mb-3 text-2xl font-semibold text-slate-950">Text 1</p>
                  <p>{activeQuestion.textOne}</p>
                </div>
              )}
              {activeQuestion.textTwo && (
                <div className="mt-5 rounded-[1.5rem] bg-slate-50 p-6 text-[1.12rem] leading-10 text-slate-900">
                  <p className="mb-3 text-2xl font-semibold text-slate-950">Text 2</p>
                  <p>{activeQuestion.textTwo}</p>
                </div>
              )}
              {!activeQuestion.textOne && !activeQuestion.textTwo && (
                <div className="mt-6 rounded-[1.5rem] bg-slate-50 p-6 text-[1.12rem] leading-10 whitespace-pre-line text-slate-900">
                  {activeQuestion.stimulus}
                </div>
              )}
            </div>

            <div className="p-5 xl:min-h-[720px] xl:p-8">
              <div className="flex items-center justify-between gap-4 rounded-[1.5rem] bg-slate-50 px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-slate-950 text-lg font-bold text-white">
                    {activeIndex + 1}
                  </div>
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Bookmark className="h-4 w-4" />
                    Mark for Review
                  </div>
                </div>
                <div className="text-sm font-semibold text-slate-500">{activeQuestion.label}</div>
              </div>

              <p className="mt-6 text-[1.85rem] font-semibold leading-[1.4] text-slate-950">{activeQuestion.prompt}</p>

              <div className="mt-6 space-y-4">
                {activeQuestion.choices.map((choice, index) => {
                  const choiceLetter = String.fromCharCode(65 + index);
                  const isEliminated = eliminatedChoices.includes(index);
                  const showCorrect = submitted && hasAnswerKey && index === activeQuestion.correctIndex;
                  const showIncorrect = submitted && selectedChoice === index && !isCorrect;

                  return (
                    <div key={`${activeQuestion.id}-${index}`} className="flex items-center gap-4">
                      <button
                        onClick={() => selectChoice(index)}
                        className={`flex-1 rounded-[1.5rem] border p-5 text-left transition ${
                          showCorrect
                            ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                            : showIncorrect
                              ? "border-red-500 bg-red-50 text-red-700"
                              : selectedChoice === index
                                ? "border-slate-900 bg-slate-50 text-slate-950"
                                : "border-slate-300 bg-white text-slate-900 hover:border-slate-400"
                        } ${isEliminated ? "opacity-40" : ""}`}
                      >
                        <div className="flex items-start gap-4">
                          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-current text-2xl font-bold">
                            {choiceLetter}
                          </span>
                          <span className={`flex-1 text-[1.05rem] leading-9 ${isEliminated ? "line-through" : ""}`}>
                            {choice}
                          </span>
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

              {submitted && (
                <div
                  className={`mt-5 rounded-[1.5rem] border px-5 py-4 ${
                    hasAnswerKey ? (isCorrect ? "border-emerald-200 bg-emerald-50" : "border-red-200 bg-red-50") : "border-sky-200 bg-sky-50"
                  }`}
                >
                  <p
                    className={`text-sm font-semibold uppercase tracking-[0.15em] ${
                      hasAnswerKey ? (isCorrect ? "text-emerald-700" : "text-red-700") : "text-sky-700"
                    }`}
                  >
                    {hasAnswerKey ? (isCorrect ? "Correct" : "Incorrect") : "Imported PDF Question"}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    {hasAnswerKey
                      ? activeQuestion.explanation
                      : "This Cross-Text question came directly from the PDF bank. The answer key and explanation will be attached in the next pass, but elimination and navigation are ready now."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
        )}

        {hasQuestions && (
        <div className="mt-5 rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setNavOpen((value) => !value)}
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white"
              >
                {activeIndex + 1} of {topic.count}
                {navOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              <span className="text-sm text-slate-500">Navigation map</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => openQuestion(Math.max(0, activeIndex - 1))}
                disabled={activeIndex === 0}
                className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 disabled:opacity-40"
              >
                Previous
              </button>
              <button
                onClick={() => setSubmitted(true)}
                disabled={!canCheck}
                className="rounded-2xl bg-sky-100 px-5 py-3 text-sm font-semibold text-sky-700 disabled:opacity-40"
              >
                Check
              </button>
              <button
                onClick={() => openQuestion(Math.min(topic.count - 1, activeIndex + 1))}
                disabled={activeIndex === topic.count - 1}
                className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>

          {navOpen && (
            <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-10 xl:grid-cols-12">
              {questions.map((question, index) => (
                <button
                  key={question.id}
                  onClick={() => openQuestion(index)}
                  className={`rounded-2xl px-3 py-3 text-sm font-semibold transition ${
                    index === activeIndex ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          )}
        </div>
        )}
      </div>
    </div>
  );
}
