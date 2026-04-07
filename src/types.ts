export type Subject = "reading" | "math";
export type Difficulty = "easy" | "medium" | "hard";

export type Question = {
  id: string;
  subject: Subject;
  domain: string;
  difficulty: Difficulty;
  prompt: string;
  passage?: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
};

export type UserProfile = {
  name: string;
  email: string;
  provider: "email" | "google" | "apple";
  role: "student" | "admin";
};

export type AttemptRecord = {
  id: string;
  label: string;
  subject: Subject | "mixed";
  correct: number;
  total: number;
  score: number;
  createdAt: string;
};
