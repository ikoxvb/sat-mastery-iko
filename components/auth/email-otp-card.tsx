"use client";

import { useState } from "react";
import { createClient, hasSupabaseEnv } from "@/lib/supabase/client";

export function EmailOtpCard() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "otp">("email");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const sendCode = async () => {
    setError("");
    setMessage("");
    const supabase = createClient();
    if (!supabase) {
      setError("Supabase is not configured yet. Add your keys to .env.local.");
      return;
    }

    const origin = window.location.origin;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
        emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
      },
    });

    if (error) {
      setError(error.message);
      return;
    }

    setStep("otp");
    setMessage("Verification code sent. Check your email and enter the OTP.");
  };

  const verifyCode = async () => {
    setError("");
    setMessage("");
    const supabase = createClient();
    if (!supabase) {
      setError("Supabase is not configured yet. Add your keys to .env.local.");
      return;
    }

    const { error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: "email",
    });

    if (error) {
      setError(error.message);
      return;
    }

    window.location.href = "/dashboard";
  };

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Email Verification</p>
      <h2 className="mt-3 text-3xl font-bold text-slate-950">
        {step === "email" ? "Create account with email" : "Verify your account"}
      </h2>
      <p className="mt-3 text-slate-600">
        {step === "email"
          ? "Enter your email to receive a one-time verification code."
          : "Enter the verification code sent to your email to continue."}
      </p>

      {!hasSupabaseEnv() && (
        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Supabase setup required for OTP login. Add keys to `.env.local`.
        </div>
      )}

      <div className="mt-5 space-y-4">
        <input
          type={step === "email" ? "email" : "text"}
          value={step === "email" ? email : code}
          onChange={(event) => (step === "email" ? setEmail(event.target.value) : setCode(event.target.value))}
          placeholder={step === "email" ? "student@email.com" : "Enter verification code"}
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-400"
        />

        <button
          onClick={step === "email" ? sendCode : verifyCode}
          className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800"
        >
          {step === "email" ? "Send Verification Code" : "Verify & Continue"}
        </button>
      </div>

      {message && <p className="mt-4 text-sm font-semibold text-green-600">{message}</p>}
      {error && <p className="mt-4 text-sm font-semibold text-red-600">{error}</p>}
    </div>
  );
}
