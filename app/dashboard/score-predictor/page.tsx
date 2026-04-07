"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";
import { accuracy, digitalSatSectionScore } from "@/src/lib/scoring";

const verbalModuleOne = 27;
const verbalModuleTwo = 27;
const mathModuleOne = 22;
const mathModuleTwo = 22;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function CounterCard({
  label,
  value,
  total,
  onDecrease,
  onIncrease,
}: {
  label: string;
  value: number;
  total: number;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  return (
    <div className="rounded-[1.5rem] border border-slate-200 p-5">
      <div className="flex items-center justify-between gap-4">
        <p className="text-lg font-semibold text-slate-900">{label}</p>
        <div className="flex items-center gap-3">
          <button
            onClick={onDecrease}
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200"
          >
            <Minus className="h-4 w-4" />
          </button>
          <p className="min-w-24 text-center text-3xl font-bold text-slate-950">
            {value}
            <span className="text-xl text-slate-400">/{total}</span>
          </p>
          <button
            onClick={onIncrease}
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="mt-4 h-3 rounded-full bg-slate-200">
        <div
          className="h-3 rounded-full bg-slate-900"
          style={{ width: `${(value / total) * 100}%` }}
        />
      </div>
    </div>
  );
}

export default function ScorePredictorPage() {
  const [rwModuleOne, setRwModuleOne] = React.useState(20);
  const [rwModuleTwo, setRwModuleTwo] = React.useState(20);
  const [mathOne, setMathOne] = React.useState(16);
  const [mathTwo, setMathTwo] = React.useState(16);

  const readingWritingScore = digitalSatSectionScore(
    clamp(rwModuleOne, 0, verbalModuleOne),
    clamp(rwModuleTwo, 0, verbalModuleTwo),
    verbalModuleOne,
    verbalModuleTwo,
    true,
  );

  const mathScore = digitalSatSectionScore(
    clamp(mathOne, 0, mathModuleOne),
    clamp(mathTwo, 0, mathModuleTwo),
    mathModuleOne,
    mathModuleTwo,
    true,
  );

  const totalScore = readingWritingScore + mathScore;
  const rwRaw = rwModuleOne + rwModuleTwo;
  const mathRaw = mathOne + mathTwo;
  const scoreProgress = (totalScore - 400) / 1200;
  const radius = 112;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scoreProgress);

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Score Predictor</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Digital SAT score estimate</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Adjust each module with the plus and minus buttons. Scores stay in SAT-style 10-point steps and never drop below 200 per section.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Estimated Total Score</p>
          <div className="mt-6 flex items-center justify-center">
            <div className="relative flex h-72 w-72 items-center justify-center">
              <svg className="-rotate-90 h-72 w-72" viewBox="0 0 260 260">
                <circle
                  cx="130"
                  cy="130"
                  r={radius}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="14"
                />
                <circle
                  cx="130"
                  cy="130"
                  r={radius}
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-300"
                />
              </svg>
              <div className="absolute text-center">
                <p className="text-6xl font-bold text-slate-950">{totalScore}</p>
                <p className="mt-2 text-sm font-semibold text-slate-500">out of 1600</p>
              </div>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-[1.5rem] bg-slate-50 p-5 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">R&W</p>
              <p className="mt-2 text-4xl font-bold text-slate-950">{readingWritingScore}</p>
              <p className="mt-1 text-sm text-slate-500">200-800</p>
            </div>
            <div className="rounded-[1.5rem] bg-slate-50 p-5 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Math</p>
              <p className="mt-2 text-4xl font-bold text-slate-950">{mathScore}</p>
              <p className="mt-1 text-sm text-slate-500">200-800</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Reading & Writing</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <CounterCard
                label="Module 1"
                value={rwModuleOne}
                total={verbalModuleOne}
                onDecrease={() => setRwModuleOne((value) => clamp(value - 1, 0, verbalModuleOne))}
                onIncrease={() => setRwModuleOne((value) => clamp(value + 1, 0, verbalModuleOne))}
              />
              <CounterCard
                label="Module 2"
                value={rwModuleTwo}
                total={verbalModuleTwo}
                onDecrease={() => setRwModuleTwo((value) => clamp(value - 1, 0, verbalModuleTwo))}
                onIncrease={() => setRwModuleTwo((value) => clamp(value + 1, 0, verbalModuleTwo))}
              />
            </div>
            <p className="mt-4 text-sm font-semibold text-red-600">
              If Module 1 is 18 or higher, Module 2 is more likely to be the harder route.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Math</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <CounterCard
                label="Module 1"
                value={mathOne}
                total={mathModuleOne}
                onDecrease={() => setMathOne((value) => clamp(value - 1, 0, mathModuleOne))}
                onIncrease={() => setMathOne((value) => clamp(value + 1, 0, mathModuleOne))}
              />
              <CounterCard
                label="Module 2"
                value={mathTwo}
                total={mathModuleTwo}
                onDecrease={() => setMathTwo((value) => clamp(value - 1, 0, mathModuleTwo))}
                onIncrease={() => setMathTwo((value) => clamp(value + 1, 0, mathModuleTwo))}
              />
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Raw Score Summary</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.5rem] bg-slate-50 p-5">
                <p className="text-sm text-slate-500">R&W Raw Total</p>
                <p className="mt-2 text-3xl font-bold text-slate-950">{rwRaw} / 54</p>
                <p className="mt-2 text-sm text-slate-500">Accuracy: {accuracy(rwRaw, 54)}%</p>
              </div>
              <div className="rounded-[1.5rem] bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Math Raw Total</p>
                <p className="mt-2 text-3xl font-bold text-slate-950">{mathRaw} / 44</p>
                <p className="mt-2 text-sm text-slate-500">Accuracy: {accuracy(mathRaw, 44)}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
