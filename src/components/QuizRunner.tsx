import { useState } from "react";
import { ArrowRight, Calculator } from "lucide-react";
import { MathText } from "./MathText";
import type { Question, Subject } from "../types";
import { Badge, Button, Card, SecondaryButton } from "./ui";

type Props = {
  title: string;
  subject: Subject | "mixed";
  questions: Question[];
  onFinish: (correct: number, total: number, subject: Subject | "mixed", label: string) => void;
  onClose: () => void;
};

export function QuizRunner({ title, subject, questions, onFinish, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const current = questions[index];

  if (index === questions.length) {
    const correct = questions.filter((question) => answers[question.id] === question.answerIndex).length;

    return (
      <Card className="space-y-5">
        <Badge>Results</Badge>
        <h3 className="font-display text-3xl font-bold text-slate-950">{title} complete</h3>
        <p className="text-slate-600">
          You answered {correct} of {questions.length} correctly. Save this attempt to update your score history.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {questions.slice(0, 6).map((question) => (
            <div key={question.id} className="rounded-2xl border border-slate-200 p-4">
              <p className="text-sm font-semibold text-slate-900"><MathText text={question.prompt} /></p>
              <p className="mt-2 text-sm text-slate-500">
                {answers[question.id] === question.answerIndex ? "Correct" : <><span>Correct answer: </span><MathText text={question.choices[question.answerIndex]} /></>}
              </p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() => {
              onFinish(correct, questions.length, subject, title);
              onClose();
            }}
            className="bg-brand-600 hover:bg-brand-700"
          >
            Save result
          </Button>
          <SecondaryButton onClick={onClose}>Back to page</SecondaryButton>
        </div>
      </Card>
    );
  }

  return (
    <Card className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge>{title}</Badge>
          <h3 className="mt-3 font-display text-3xl font-bold text-slate-950">
            Question {index + 1} / {questions.length}
          </h3>
        </div>
        <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
          {current.subject.toUpperCase()} • {current.domain}
        </div>
      </div>

      {current.subject === "math" && (
        <div className="flex justify-start">
          <SecondaryButton
            onClick={() => window.open("https://www.desmos.com/calculator", "_blank", "noopener,noreferrer")}
          >
            <Calculator className="mr-2 h-4 w-4" />
            Open Desmos in parallel
          </SecondaryButton>
        </div>
      )}

      {current.passage && <div className="rounded-3xl bg-slate-50 p-5 text-sm leading-7 text-slate-600">{current.passage}</div>}

      <div className="grid gap-3">
        <p className="text-xl font-semibold text-slate-900"><MathText text={current.prompt} /></p>
        {current.choices.map((choice, choiceIndex) => {
          const selected = answers[current.id] === choiceIndex;
          return (
            <button
              key={`${current.id}-${choiceIndex}`}
              onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: choiceIndex }))}
              className={`rounded-2xl border p-4 text-left transition ${
                selected ? "border-brand-500 bg-brand-50 text-brand-900" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}
            >
              {String.fromCharCode(65 + choiceIndex)}. <MathText text={choice} />
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="h-2 flex-1 rounded-full bg-slate-100">
          <div className="h-2 rounded-full bg-brand-500 transition" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
        </div>
        <Button disabled={answers[current.id] === undefined} onClick={() => setIndex((value) => value + 1)} className="bg-brand-600 hover:bg-brand-700">
          Next <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
