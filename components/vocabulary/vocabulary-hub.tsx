"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Brain, Search, Sparkles, Swords, Trophy } from "lucide-react";
import { vocabularyWords, type VocabularyWord } from "@/src/data/vocabularyBank";

const modes = [
  {
    id: "learn",
    title: "Learn Mode",
    detail: "Flip through the PDF words as flashcards with definitions, synonyms, and usage examples.",
    icon: BookOpen,
  },
  {
    id: "quiz",
    title: "Quiz Mode",
    detail: "Answer multiple-choice questions built from the imported vocabulary bank.",
    icon: Brain,
  },
  {
    id: "sprint",
    title: "Speed Match",
    detail: "A fast game round where you match definitions to the correct word and build a streak.",
    icon: Swords,
  },
] as const;

function createOptions(words: VocabularyWord[], currentIndex: number) {
  const correct = words[currentIndex];
  const pool = [
    words[(currentIndex + 11) % words.length],
    words[(currentIndex + 37) % words.length],
    words[(currentIndex + 73) % words.length],
  ].filter((item) => item.id !== correct.id);

  const options = [correct, ...pool].slice(0, 4);
  const rotation = currentIndex % options.length;
  return Array.from({ length: options.length }, (_, index) => options[(index + rotation) % options.length]);
}

export function VocabularyHub() {
  const [mode, setMode] = useState<(typeof modes)[number]["id"]>("learn");
  const [learnIndex, setLearnIndex] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [sprintIndex, setSprintIndex] = useState(1);
  const [sprintScore, setSprintScore] = useState(0);
  const [sprintStreak, setSprintStreak] = useState(0);
  const [search, setSearch] = useState("");

  const currentLearn = vocabularyWords[learnIndex];
  const filteredWords = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return vocabularyWords;
    }

    return vocabularyWords.filter((entry) => {
      const inWord = entry.word.toLowerCase().includes(query);
      const inDefinition = entry.definition.toLowerCase().includes(query);
      const inSynonym = entry.synonyms.some((synonym) => synonym.toLowerCase().includes(query));
      return inWord || inDefinition || inSynonym;
    });
  }, [search]);

  const quizWord = vocabularyWords[quizIndex];
  const quizOptions = useMemo(() => createOptions(vocabularyWords, quizIndex), [quizIndex]);
  const quizCorrectIndex = quizOptions.findIndex((option) => option.id === quizWord.id);
  const quizCorrect = quizChoice === quizCorrectIndex;

  const sprintWord = vocabularyWords[sprintIndex];
  const sprintOptions = useMemo(() => createOptions(vocabularyWords, sprintIndex), [sprintIndex]);

  function nextLearn(step: number) {
    setLearnIndex((current) => (current + step + vocabularyWords.length) % vocabularyWords.length);
  }

  function submitQuiz(choiceIndex: number) {
    setQuizChoice(choiceIndex);
    setQuizSubmitted(true);
  }

  function nextQuiz() {
    setQuizIndex((current) => (current + 1) % vocabularyWords.length);
    setQuizChoice(null);
    setQuizSubmitted(false);
  }

  function answerSprint(choice: VocabularyWord) {
    const isCorrect = choice.id === sprintWord.id;
    setSprintScore((current) => current + (isCorrect ? 10 : 0));
    setSprintStreak((current) => (isCorrect ? current + 1 : 0));
    setSprintIndex((current) => (current + 1) % vocabularyWords.length);
  }

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-7 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.45),transparent_35%),linear-gradient(135deg,rgba(15,23,42,0.98),rgba(29,78,216,0.8),rgba(8,47,73,0.95))]" />
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-100">Vocabulary Practice</p>
            <h1 className="mt-3 text-4xl font-bold text-white">PDF word bank is now live inside the platform</h1>
            <p className="mt-3 max-w-3xl text-sky-50/85">
              Imported all 297 words from your “MUST KNOW VOCABULARY” PDF and turned them into study cards, quiz rounds, and a speed game.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.5rem] bg-white/10 p-4 backdrop-blur">
                <p className="text-sm uppercase tracking-[0.18em] text-sky-100">Words Loaded</p>
                <p className="mt-2 text-4xl font-bold">297</p>
              </div>
              <div className="rounded-[1.5rem] bg-white/10 p-4 backdrop-blur">
                <p className="text-sm uppercase tracking-[0.18em] text-sky-100">Quiz Ready</p>
                <p className="mt-2 text-4xl font-bold">100%</p>
              </div>
              <div className="rounded-[1.5rem] bg-white/10 p-4 backdrop-blur">
                <p className="text-sm uppercase tracking-[0.18em] text-sky-100">Current Streak</p>
                <p className="mt-2 text-4xl font-bold">{sprintStreak}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            {modes.map((item) => (
              <button
                key={item.id}
                onClick={() => setMode(item.id)}
                className={`rounded-[1.75rem] border p-5 text-left transition ${
                  mode === item.id
                    ? "border-slate-950 bg-slate-950 text-white shadow-lg"
                    : "border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:shadow-sm"
                }`}
              >
                <item.icon className={`h-6 w-6 ${mode === item.id ? "text-sky-200" : "text-slate-500"}`} />
                <p className="mt-4 text-xl font-bold">{item.title}</p>
                <p className={`mt-2 text-sm leading-6 ${mode === item.id ? "text-slate-200" : "text-slate-600"}`}>{item.detail}</p>
              </button>
            ))}
          </div>

          {mode === "learn" ? (
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Flashcard</p>
                  <h2 className="mt-2 text-3xl font-bold text-slate-950">{currentLearn.word}</h2>
                </div>
                <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">
                  {currentLearn.id} / {vocabularyWords.length}
                </div>
              </div>

              <div className="mt-6 rounded-[1.75rem] border border-sky-100 bg-sky-50 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">Definition</p>
                <p className="mt-3 text-lg leading-8 text-slate-800">{currentLearn.definition}</p>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-[1.5rem] bg-slate-50 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Synonyms</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {currentLearn.synonyms.map((synonym) => (
                      <span key={synonym} className="rounded-full bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                        {synonym}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-[1.5rem] bg-slate-50 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Usage</p>
                  <div className="mt-3 space-y-3 text-sm leading-7 text-slate-700">
                    {currentLearn.sentences.map((sentence) => (
                      <p key={sentence} className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                        {sentence}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => nextLearn(-1)}
                  className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  Previous word
                </button>
                <button
                  onClick={() => nextLearn(1)}
                  className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Next word
                </button>
              </div>
            </div>
          ) : null}

          {mode === "quiz" ? (
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Multiple Choice Quiz</p>
                  <h2 className="mt-2 text-3xl font-bold text-slate-950">Which word matches this definition?</h2>
                </div>
                <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">
                  Round {quizIndex + 1}
                </div>
              </div>

              <div className="mt-6 rounded-[1.75rem] bg-slate-950 p-6 text-white">
                <p className="text-lg leading-8">{quizWord.definition}</p>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {quizOptions.map((option, index) => {
                  const selected = quizChoice === index;
                  const showCorrect = quizSubmitted && index === quizCorrectIndex;
                  const showIncorrect = quizSubmitted && selected && index !== quizCorrectIndex;

                  return (
                    <button
                      key={option.id}
                      onClick={() => !quizSubmitted && submitQuiz(index)}
                      className={`rounded-[1.5rem] border p-5 text-left transition ${
                        showCorrect
                          ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                          : showIncorrect
                            ? "border-rose-500 bg-rose-50 text-rose-700"
                            : selected
                              ? "border-slate-950 bg-slate-50 text-slate-950"
                              : "border-slate-200 bg-white text-slate-900 hover:border-slate-300"
                      }`}
                    >
                      <p className="text-xl font-bold">{option.word}</p>
                      <p className="mt-2 text-sm text-inherit/80">{option.synonyms.join(", ")}</p>
                    </button>
                  );
                })}
              </div>

              {quizSubmitted ? (
                <div className={`mt-5 rounded-[1.5rem] border px-5 py-4 ${quizCorrect ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50"}`}>
                  <p className={`text-sm font-semibold uppercase tracking-[0.15em] ${quizCorrect ? "text-emerald-700" : "text-rose-700"}`}>
                    {quizCorrect ? "Correct" : `Correct answer: ${quizWord.word}`}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{quizWord.sentences[0]}</p>
                  <button
                    onClick={nextQuiz}
                    className="mt-4 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    Next quiz question
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}

          {mode === "sprint" ? (
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Speed Match</p>
                  <h2 className="mt-2 text-3xl font-bold text-slate-950">Pick the word that matches the clue</h2>
                </div>
                <div className="flex gap-3">
                  <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">Score {sprintScore}</div>
                  <div className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800">Streak {sprintStreak}</div>
                </div>
              </div>

              <div className="mt-6 rounded-[1.75rem] bg-gradient-to-r from-amber-400 to-orange-500 p-6 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-100">Clue</p>
                <p className="mt-3 text-lg leading-8">{sprintWord.synonyms.join(", ")}</p>
                <p className="mt-4 text-sm text-amber-50/90">{sprintWord.definition}</p>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {sprintOptions.map((option) => (
                  <button
                    key={`${sprintWord.id}-${option.id}`}
                    onClick={() => answerSprint(option)}
                    className="rounded-[1.5rem] border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm"
                  >
                    <p className="text-xl font-bold text-slate-950">{option.word}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{option.sentences[0]}</p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-slate-950 p-3 text-white">
                <Search className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Searchable Bank</p>
                <h2 className="text-2xl font-bold text-slate-950">Browse imported words</h2>
              </div>
            </div>

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search word, definition, or synonym..."
              className="mt-5 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400"
            />

            <div className="mt-5 max-h-[540px] space-y-3 overflow-auto pr-1">
              {filteredWords.slice(0, 36).map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => {
                    setLearnIndex(entry.id - 1);
                    setMode("learn");
                  }}
                  className="w-full rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-slate-300 hover:bg-white"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-lg font-bold text-slate-950">{entry.word}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{entry.definition}</p>
                    </div>
                    <span className="rounded-full bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 shadow-sm">
                      #{entry.id}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Quick Start</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950">Move from words to SAT practice</h2>
            <p className="mt-3 text-slate-600">
              Build vocabulary here, then jump directly into Reading & Writing or Math practice without leaving the dashboard.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/dashboard/question-bank" className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white">
                Open Question Bank
              </Link>
              <Link href="/dashboard/take-test" className="rounded-2xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white">
                Take a Test
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-amber-100 p-3 text-amber-700">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Imported Source</p>
                <h3 className="text-2xl font-bold text-slate-950">MUST KNOW VOCABULARY PDF</h3>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Each entry includes the word, a definition, up to three synonyms, and example sentences pulled from the PDF so we can keep building more advanced drills on top of it next.
            </p>
            <div className="mt-5 flex items-center gap-3 text-sm font-semibold text-slate-600">
              <Trophy className="h-4 w-4 text-amber-500" />
              297 entries ready for the next features
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
