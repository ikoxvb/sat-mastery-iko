"use client";

import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, Pause, Play, TimerReset } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { MathText } from "@/src/components/MathText";
import type { Question } from "@/src/types";
import { DesmosApiWindow } from "./desmos-api-window";
import { useDailyStreak } from "@/components/dashboard/use-daily-streak";

function normalize(value: string) {
  return value.replace(/\s+/g, "").toLowerCase().replace(/\^2/g, "²");
}

export function ExamInterface({
  title,
  questions,
  initialIndex = 0,
  bankHref = "/dashboard/question-bank",
}: {
  title: string;
  questions: Question[];
  initialIndex?: number;
  bankHref?: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [input, setInput] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(120);
  const [timerRunning, setTimerRunning] = useState(false);
  const [desmosOpen, setDesmosOpen] = useState(false);
  const { completeDailyQuestion } = useDailyStreak();
  const current = questions[currentIndex];
  const correctValue = current.choices[current.answerIndex];
  const normalizedInput = normalize(input);
  const normalizedCorrect = normalize(correctValue);
  const status =
    input.length === 0 ? "idle" : normalizedInput === normalizedCorrect ? "correct" : "wrong";

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((value) => (value > 0 ? value - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    setInput("");
    setSecondsLeft(120);
    setTimerRunning(false);
  }, [currentIndex]);

  useEffect(() => {
    if (status === "correct") {
      void completeDailyQuestion();
    }
  }, [status, completeDailyQuestion]);

  const timerText = useMemo(() => {
    const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
    const seconds = String(secondsLeft % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  }, [secondsLeft]);

  return (
    <>
      <DesmosApiWindow open={desmosOpen} onClose={() => setDesmosOpen(false)} />

      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Math Workspace</p>
            <h1 className="mt-2 text-4xl font-bold text-slate-950">{title}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-lg font-bold shadow-sm">
              {timerText}
            </div>
            <button
              onClick={() => {
                setSecondsLeft(120);
                setTimerRunning(true);
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <TimerReset className="h-4 w-4" />
              Start
            </button>
            <button
              onClick={() => setTimerRunning(false)}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-300"
            >
              <Pause className="h-4 w-4" />
              Pause
            </button>
            <button
              onClick={() => setTimerRunning(true)}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-300"
            >
              <Play className="h-4 w-4" />
              Resume
            </button>
            <button
              onClick={() => setDesmosOpen(true)}
              className="rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Open Desmos
            </button>
            <Link
              href={bankHref}
              className="rounded-2xl bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-300"
            >
              Back to Bank
            </Link>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Question {currentIndex + 1} of {questions.length}
                </p>
                <div className="mt-4 text-3xl font-bold leading-tight text-slate-950">
                  <MathText text={current.prompt} />
                </div>
              </div>
              <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                {current.domain} • {current.difficulty}
              </div>
            </div>

            <div className="mt-8 relative max-w-2xl">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Type the correct expression"
                className={`w-full rounded-2xl border-2 px-4 py-4 pr-12 text-lg outline-none transition ${
                  status === "correct"
                    ? "border-green-500 text-green-600"
                    : status === "wrong"
                      ? "border-red-500 text-red-600"
                      : "border-slate-300"
                }`}
              />
              {status === "correct" && <Check className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-green-600" />}
              {status === "wrong" && (
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xl font-bold text-red-600">
                  ×
                </span>
              )}
            </div>

            <p
              className={`mt-3 min-h-6 text-sm font-semibold ${
                status === "correct" ? "text-green-600" : status === "wrong" ? "text-red-600" : "text-slate-400"
              }`}
            >
              {status === "correct"
                ? "Correct answer"
                : status === "wrong"
                  ? "Incorrect answer"
                  : "Validation updates as you type."}
            </p>

            <div className="mt-8 grid gap-3 md:grid-cols-2">
              {current.choices.map((choice, index) => (
                <button
                  key={`${current.id}-${index}`}
                  onClick={() => setInput(choice)}
                  className="rounded-2xl border border-slate-200 p-4 text-left text-slate-700 hover:border-slate-300"
                >
                  <span className="font-semibold">{String.fromCharCode(65 + index)}.</span>{" "}
                  <MathText text={choice} />
                </button>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <button
                onClick={() => setCurrentIndex((value) => Math.max(0, value - 1))}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-300"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              <button
                onClick={() => setCurrentIndex((value) => Math.min(questions.length - 1, value + 1))}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Navigation</p>
            <h3 className="mt-3 text-2xl font-bold text-slate-950">Question map</h3>
            <div className="mt-5 grid grid-cols-4 gap-3">
              {questions.map((question, index) => (
                <button
                  key={question.id}
                  onClick={() => setCurrentIndex(index)}
                  className={`rounded-2xl px-3 py-3 text-sm font-semibold ${
                    index === currentIndex
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
