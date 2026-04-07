import { useEffect, useMemo, useState } from "react";
import { Check, Pause, Play, TimerReset } from "lucide-react";
import { formatMathHtml } from "../lib/format";
import type { Question } from "../types";
import { DesmosModal } from "./DesmosModal";
import { Badge, Button, Card, SecondaryButton } from "./ui";

type Props = {
  mode: "question-bank" | "test";
  title: string;
  questions: Question[];
  initialIndex?: number;
};

function normalize(text: string) {
  return text.replace(/\s+/g, "").toLowerCase().replace(/\^2/g, "²");
}

function deriveCorrectInput(question: Question) {
  return question.choices[question.answerIndex];
}

export function ExamWorkspace({ mode, title, questions, initialIndex = 0 }: Props) {
  const [index, setIndex] = useState(initialIndex);
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(120);
  const [desmosOpen, setDesmosOpen] = useState(false);
  const current = questions[index];

  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (!timerRunning) {
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((value) => (value > 0 ? value - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    setAnswer("");
    setStatus("idle");
    setSecondsLeft(mode === "test" ? 120 : 90);
    setTimerRunning(false);
  }, [index, mode]);

  const timerLabel = useMemo(() => {
    const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
    const seconds = String(secondsLeft % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  }, [secondsLeft]);

  const correctText = deriveCorrectInput(current);

  return (
    <>
      <DesmosModal open={desmosOpen} onClose={() => setDesmosOpen(false)} />
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
              {mode === "question-bank" ? "Question Bank" : "Take a Test"}
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold text-slate-950">{title}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-lg font-bold shadow-sm">
              {timerLabel}
            </div>
            <Button onClick={() => { setSecondsLeft(mode === "test" ? 120 : 90); setTimerRunning(true); }} className="bg-slate-900">
              <TimerReset className="mr-2 h-4 w-4" />
              Start
            </Button>
            <SecondaryButton onClick={() => setTimerRunning(false)}>
              <Pause className="mr-2 h-4 w-4" />
              Pause
            </SecondaryButton>
            <SecondaryButton onClick={() => setTimerRunning(true)}>
              <Play className="mr-2 h-4 w-4" />
              Resume
            </SecondaryButton>
            <Button onClick={() => setDesmosOpen(true)} className="bg-brand-600 hover:bg-brand-700">
              Open Desmos
            </Button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
          <Card className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <Badge>{current.subject}</Badge>
                <h3 className="mt-3 font-display text-3xl font-bold text-slate-950">
                  Question {index + 1}
                </h3>
              </div>
              <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                {current.domain} • {current.difficulty}
              </div>
            </div>

            {current.passage && (
              <div className="rounded-3xl bg-slate-50 p-5 text-sm leading-7 text-slate-600">
                {current.passage}
              </div>
            )}

            <div
              className="text-3xl font-bold leading-tight text-slate-950"
              dangerouslySetInnerHTML={{ __html: formatMathHtml(current.prompt) }}
            />

            <div className="space-y-3">
              <div className="relative max-w-xl">
                <input
                  value={answer}
                  onChange={(event) => {
                    setAnswer(event.target.value);
                    setStatus("idle");
                  }}
                  placeholder="Type your answer or expression"
                  className={`w-full rounded-2xl border-2 px-4 py-4 pr-12 text-lg outline-none transition ${
                    status === "correct"
                      ? "border-green-500 text-green-600"
                      : status === "wrong"
                        ? "border-red-500 text-red-600"
                        : "border-slate-300"
                  }`}
                />
                {status === "correct" && <Check className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-green-600" />}
                {status === "wrong" && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xl font-bold text-red-600">×</span>}
              </div>
              <p className={`min-h-6 text-sm font-semibold ${status === "correct" ? "text-green-600" : "text-red-600"}`}>
                {status === "correct"
                  ? "Correct answer"
                  : status === "wrong"
                    ? `Incorrect. Expected ${correctText}.`
                    : ""}
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {current.choices.map((choice, choiceIndex) => (
                <button
                  key={`${current.id}-${choiceIndex}`}
                  onClick={() => {
                    setAnswer(choice);
                    setStatus(normalize(choice) === normalize(correctText) ? "correct" : "wrong");
                  }}
                  className="rounded-2xl border border-slate-200 p-4 text-left text-slate-700 transition hover:border-slate-300"
                >
                  <span className="font-semibold">{String.fromCharCode(65 + choiceIndex)}.</span>{" "}
                  <span dangerouslySetInnerHTML={{ __html: formatMathHtml(choice) }} />
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => setStatus(normalize(answer) === normalize(correctText) ? "correct" : "wrong")}
                className="bg-green-600 hover:bg-green-700"
              >
                Submit Answer
              </Button>
              <SecondaryButton onClick={() => { setAnswer(""); setStatus("idle"); }}>Clear</SecondaryButton>
            </div>

            <div className="flex items-center justify-between gap-4">
              <SecondaryButton onClick={() => setIndex((value) => Math.max(0, value - 1))}>
                Previous
              </SecondaryButton>
              <Button onClick={() => setIndex((value) => Math.min(questions.length - 1, value + 1))} className="bg-slate-900">
                Next
              </Button>
            </div>
          </Card>

          <Card className="space-y-5">
            <div>
              <Badge>Navigator</Badge>
              <h3 className="mt-3 font-display text-3xl font-bold text-slate-950">Question map</h3>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {questions.map((question, questionIndex) => (
                <button
                  key={question.id}
                  onClick={() => setIndex(questionIndex)}
                  className={`rounded-2xl px-3 py-3 text-sm font-semibold ${
                    questionIndex === index
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {questionIndex + 1}
                </button>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
