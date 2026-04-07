import { useState } from "react";
import { Apple, Chrome, Shield, X } from "lucide-react";
import type { UserProfile } from "../types";
import { Button, Card, SecondaryButton } from "./ui";

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (user: UserProfile) => void;
};

export function AuthModal({ open, onClose, onSubmit }: Props) {
  const [mode, setMode] = useState<"login" | "register">("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [adminMode, setAdminMode] = useState(false);

  const submitProfile = (provider: UserProfile["provider"]) => {
    const normalizedEmail =
      email || (provider === "google" ? "student@google.com" : provider === "apple" ? "student@icloud.com" : "student@email.com");

    onSubmit({
      name: name || "Student",
      email: normalizedEmail,
      provider,
      role: adminMode ? "admin" : "student",
    });
    onClose();
  };

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <Card className="w-full max-w-md space-y-5 p-7">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">
              Secure Access
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">
              {mode === "login" ? "Log in to your prep space" : "Create your SAT account"}
            </h2>
          </div>
          <button onClick={onClose} className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 rounded-full bg-slate-100 p-1">
          <button
            onClick={() => setMode("login")}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === "login" ? "bg-white text-slate-900 shadow" : "text-slate-500"}`}
          >
            Login
          </button>
          <button
            onClick={() => setMode("register")}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === "register" ? "bg-white text-slate-900 shadow" : "text-slate-500"}`}
          >
            Register
          </button>
        </div>

        <div className="grid gap-3">
          <button
            onClick={() => submitProfile("google")}
            className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            <Chrome className="h-5 w-5" />
            Continue with Google
          </button>
          <button
            onClick={() => submitProfile("apple")}
            className="flex items-center justify-center gap-3 rounded-2xl bg-slate-950 px-4 py-3 font-semibold text-white transition hover:bg-black"
          >
            <Apple className="h-5 w-5" />
            Continue with Apple
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">or</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            submitProfile("email");
          }}
        >
          {mode === "register" && (
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Full name</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0 transition focus:border-brand-400"
                placeholder="Student name"
              />
            </label>
          )}
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0 transition focus:border-brand-400"
              placeholder="student@email.com"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
            <input
              type="password"
              required
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0 transition focus:border-brand-400"
              placeholder="••••••••"
            />
          </label>

          <div className="flex gap-3">
            <Button type="submit" className="flex-1 bg-brand-600 hover:bg-brand-700">
              {mode === "login" ? "Login" : "Create account"}
            </Button>
            <SecondaryButton type="button" onClick={onClose}>
              Close
            </SecondaryButton>
          </div>
        </form>

        <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={adminMode}
              onChange={(event) => setAdminMode(event.target.checked)}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
            <div>
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <Shield className="h-4 w-4" />
                Enable admin mode for this device
              </div>
              <p className="mt-1">
                Leave this off for normal student login. Turn it on only for your own local admin preview.
              </p>
            </div>
          </label>
        </div>
      </Card>
    </div>
  );
}
