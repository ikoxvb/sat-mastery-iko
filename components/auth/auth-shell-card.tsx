"use client";
import { useMemo, useState } from "react";
import { Apple, CheckCircle2, Chrome, Lock, Mail, UserRound } from "lucide-react";
import { createClient, hasSupabaseEnv } from "@/lib/supabase/client";

type AuthMode = "login" | "signup";
type SignupStep = "form" | "verify";

export function AuthShellCard({ initialMode = "login" }: { initialMode?: AuthMode }) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [signupStep, setSignupStep] = useState<SignupStep>("form");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [oauthBusy, setOauthBusy] = useState<"google" | "apple" | null>(null);

  const supabaseReady = hasSupabaseEnv();
  const title = useMemo(() => {
    if (mode === "login") {
      return "Log in to your account";
    }
    return signupStep === "form" ? "Create your account" : "Verify your email";
  }, [mode, signupStep]);

  const subtitle = useMemo(() => {
    if (mode === "login") {
      return "Use your email and password to continue to the dashboard.";
    }
    if (signupStep === "form") {
      return "Create your SAT account, then verify your email with the 6-digit code sent to your inbox.";
    }
    return "Enter the 6-digit verification code from your email to unlock the dashboard.";
  }, [mode, signupStep]);

  async function handleLogin() {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const supabase = createClient();
      if (!supabase) {
        setError("Auth is not configured yet. Add your project keys to .env.local.");
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
        return;
      }

      window.location.href = "/dashboard";
    } finally {
      setBusy(false);
    }
  }

  async function handleSignup() {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      if (!fullName.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      const supabase = createClient();
      if (!supabase) {
        setError("Auth is not configured yet. Add your project keys to .env.local.");
        return;
      }

      const origin = window.location.origin;
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
          data: {
            first_name: fullName.split(" ")[0],
            full_name: fullName,
          },
        },
      });

      if (error) {
        setError(error.message);
        return;
      }

      setSignupStep("verify");
      setMessage("Verification email sent. Enter the 6-digit code from your email to finish signup.");
    } finally {
      setBusy(false);
    }
  }

  async function handleVerify() {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const supabase = createClient();
      if (!supabase) {
        setError("Auth is not configured yet. Add your project keys to .env.local.");
        return;
      }

      const { error } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: "signup",
      });

      if (error) {
        setError(error.message);
        return;
      }

      window.location.href = "/dashboard";
    } finally {
      setBusy(false);
    }
  }

  async function handleResend() {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const supabase = createClient();
      if (!supabase) {
        setError("Auth is not configured yet. Add your project keys to .env.local.");
        return;
      }

      const origin = window.location.origin;
      const { error } = await supabase.auth.resend({
        type: "signup",
        email,
        options: {
          emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
        },
      });

      if (error) {
        setError(error.message);
        return;
      }

      setMessage("A new verification email has been sent.");
    } finally {
      setBusy(false);
    }
  }

  async function handleOAuth(provider: "google" | "apple") {
    setOauthBusy(provider);
    setError("");
    setMessage("");
    try {
      const supabase = createClient();
      if (!supabase) {
        setError("Auth is not configured yet. Add your project keys to .env.local.");
        return;
      }

      const origin = window.location.origin;
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${origin}/auth/complete?next=${encodeURIComponent("/dashboard")}`,
        },
      });

      if (error) {
        setError(error.message);
      }
    } finally {
      setOauthBusy(null);
    }
  }

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_80px_rgba(15,23,42,0.08)] sm:p-8">
      <div className="flex gap-3 rounded-2xl bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setSignupStep("form");
            setError("");
            setMessage("");
          }}
          className={`relative z-10 flex-1 cursor-pointer rounded-2xl px-4 py-3 text-sm font-semibold transition ${
            mode === "login" ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"
          }`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setSignupStep("form");
            setError("");
            setMessage("");
          }}
          className={`relative z-10 flex-1 cursor-pointer rounded-2xl px-4 py-3 text-sm font-semibold transition ${
            mode === "signup" ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"
          }`}
        >
          Sign Up
        </button>
      </div>

      <div className="mt-6">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Authentication</p>
        <h2 className="mt-3 text-3xl font-bold text-slate-950">{title}</h2>
        <p className="mt-3 text-slate-600">{subtitle}</p>
      </div>

      {!supabaseReady && (
        <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
          Auth keys are missing. Add the required environment variables before production sign-in works.
        </div>
      )}

      {mode === "signup" && signupStep === "verify" && (
        <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm leading-6 text-sky-900">
          Make sure your email template sends a real 6-digit verification code instead of only a magic link.
        </div>
      )}

      <div className="mt-6 space-y-4">
        {mode === "signup" && signupStep === "form" ? (
          <>
            <label className="block">
              <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
                <UserRound className="h-4 w-4" />
                Full Name
              </span>
              <input
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Maya Collins"
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400"
              />
            </label>
          </>
        ) : null}

        {mode === "signup" && signupStep === "verify" ? (
          <label className="block">
            <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
              <CheckCircle2 className="h-4 w-4" />
              6-Digit Verification Code
            </span>
            <input
              value={otp}
              onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
              inputMode="numeric"
              placeholder="123456"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 tracking-[0.35em] outline-none transition focus:border-slate-400"
            />
          </label>
        ) : (
          <>
            <label className="block">
              <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Mail className="h-4 w-4" />
                Email
              </span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="student@email.com"
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400"
              />
            </label>

            <label className="block">
              <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Lock className="h-4 w-4" />
                Password
              </span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400"
              />
            </label>

            {mode === "signup" ? (
              <label className="block">
                <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Lock className="h-4 w-4" />
                  Confirm Password
                </span>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Repeat your password"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400"
                />
              </label>
            ) : null}
          </>
        )}
      </div>

      <button
        onClick={mode === "login" ? handleLogin : signupStep === "form" ? handleSignup : handleVerify}
        disabled={busy || !supabaseReady}
        className="mt-6 w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
      >
        {busy
          ? "Please wait..."
          : mode === "login"
            ? "Login"
            : signupStep === "form"
              ? "Create Account"
              : "Verify Email"}
      </button>

      {mode === "signup" && signupStep === "verify" ? (
        <button
          onClick={handleResend}
          disabled={busy || !supabaseReady}
          className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-400"
        >
          Resend verification code
        </button>
      ) : null}

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Or continue with</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => handleOAuth("google")}
          disabled={oauthBusy === "apple" || oauthBusy === "google" || !supabaseReady}
          className="relative z-10 inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-400"
        >
          <Chrome className="h-4 w-4" />
          {oauthBusy === "google" ? "Opening Google..." : "Google"}
        </button>
        <button
          type="button"
          onClick={() => handleOAuth("apple")}
          disabled={oauthBusy === "apple" || oauthBusy === "google"}
          className="relative z-10 inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
        >
          <Apple className="h-4 w-4" />
          {oauthBusy === "apple" ? "Opening Apple..." : "Apple"}
        </button>
      </div>

      {message ? <p className="mt-4 text-sm font-semibold text-emerald-600">{message}</p> : null}
      {error ? <p className="mt-4 text-sm font-semibold text-rose-600">{error}</p> : null}
    </div>
  );
}
