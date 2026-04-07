import type { AttemptRecord, UserProfile } from "../types";

const USER_KEY = "score-sprint-user";
const ATTEMPT_KEY = "score-sprint-attempts";
const STREAK_KEY = "sat-mastery-streak";
const STREAK_DATE_KEY = "sat-mastery-streak-date";

export function loadUser() {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) {
    return null;
  }

  const parsed = JSON.parse(raw) as Partial<UserProfile>;
  return {
    name: parsed.name ?? "Student",
    email: parsed.email ?? "student@email.com",
    provider: parsed.provider ?? "email",
    role: parsed.role ?? "student",
  } satisfies UserProfile;
}

export function saveUser(user: UserProfile) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearUser() {
  localStorage.removeItem(USER_KEY);
}

export function loadAttempts() {
  const raw = localStorage.getItem(ATTEMPT_KEY);
  return raw ? (JSON.parse(raw) as AttemptRecord[]) : [];
}

export function saveAttempt(attempt: AttemptRecord) {
  const attempts = [attempt, ...loadAttempts()].slice(0, 20);
  localStorage.setItem(ATTEMPT_KEY, JSON.stringify(attempts));
}

export function loadStreak() {
  return Number(localStorage.getItem(STREAK_KEY) ?? "0");
}

export function completeDailyQuestion() {
  const today = new Date().toDateString();
  const lastDate = localStorage.getItem(STREAK_DATE_KEY);
  const streak = loadStreak();
  if (lastDate === today) {
    return streak;
  }

  const next = streak + 1;
  localStorage.setItem(STREAK_KEY, String(next));
  localStorage.setItem(STREAK_DATE_KEY, today);
  return next;
}
