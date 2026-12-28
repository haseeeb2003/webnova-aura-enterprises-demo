"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";

export interface AdminLoginClientProps {
  mode: "supabase" | "local-sandbox";
}

export function AdminLoginClient({ mode }: AdminLoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError("Please enter both your administrator email and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: trimmedEmail,
          password,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        email?: string;
        mode?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setError(
          payload.error ||
            "Sign-in failed. Please verify your owner email and password."
        );
        setIsSubmitting(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError(
        "Unable to reach the authentication endpoint. Please check your connection and try again."
      );
      setIsSubmitting(false);
    }
  }

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#FAF8F4] text-[#141414] flex flex-col justify-between px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Top Bar with Return Link */}
      <div className="mx-auto w-full max-w-xl flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#141414]/10 bg-white px-4 py-2 text-sm font-semibold text-[#141414] shadow-sm transition-colors hover:border-[#FF5A36] hover:text-[#FF5A36]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>← View Live Website</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CFE3FF] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#141414]">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Protected Route
        </span>
      </div>

      {/* Centered Owner Sign-In Card */}
      <div className="mx-auto my-10 w-full max-w-xl">
        <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-10 shadow-card">
          {/* Eyebrow & Security Mode Pill */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFD0E4] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#141414]">
              <span
                className="h-2 w-2 rounded-full bg-[#FF5A36]"
                aria-hidden="true"
              />
              Authenticated CMS
            </span>

            {mode === "supabase" ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CDEFD9] px-3.5 py-1 text-xs font-semibold text-[#141414]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Supabase Cloud Auth + RLS</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] px-3.5 py-1 text-xs font-semibold text-[#141414]">
                <KeyRound className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Local Evaluation Sandbox — credentials stored in{" "}
                  <code className="rounded bg-[#141414]/10 px-1 py-0.5 font-mono text-[11px]">
                    .local-data/LOCAL_OWNER_CREDENTIALS.txt
                  </code>
                </span>
              </span>
            )}
          </div>

          {/* Header */}
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414] leading-tight">
            Webnova Aura Enterprises — Owner Control Panel
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#4A4640] leading-relaxed">
            Sign in to update brand identity, page copy, services, demo
            portfolio concepts, enquiries, and live SEO metadata without
            editing code.
          </p>

          {/* Error Banner */}
          {error && (
            <div
              role="alert"
              aria-live="assertive"
              className="mt-6 flex items-start gap-3 rounded-2xl border border-[#FF5A36]/40 bg-[#FFF2EE] p-4 text-sm text-[#8F2009]"
            >
              <AlertCircle
                className="h-5 w-5 shrink-0 text-[#FF5A36] mt-0.5"
                aria-hidden="true"
              />
              <div className="font-medium leading-relaxed">{error}</div>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
            <div>
              <label
                htmlFor="admin-login-email"
                className="block text-sm font-bold text-[#141414] mb-2"
              >
                Owner Email Address
              </label>
              <input
                id="admin-login-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@webnovaaura.demo"
                disabled={isSubmitting}
                className="w-full rounded-2xl border border-[#141414]/15 bg-[#FAF8F4] px-4 py-3.5 text-sm sm:text-base text-[#141414] placeholder:text-[#8C877E] transition-colors focus:border-[#FF5A36] focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="admin-login-password"
                className="block text-sm font-bold text-[#141414] mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your owner password"
                  disabled={isSubmitting}
                  className="w-full rounded-2xl border border-[#141414]/15 bg-[#FAF8F4] pl-4 pr-12 py-3.5 text-sm sm:text-base text-[#141414] placeholder:text-[#8C877E] transition-colors focus:border-[#FF5A36] focus:bg-white focus:outline-none disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#4A4640] transition-colors hover:bg-[#141414]/5 hover:text-[#141414]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#141414] px-6 py-4 text-sm sm:text-base font-bold text-[#FAF8F4] shadow-badge transition-all hover:bg-[#FF5A36] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  <span>Verifying Owner Session…</span>
                </>
              ) : (
                <>
                  <span>Sign In to Owner Control Panel</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          {/* Subtle security guidance footer inside card */}
          <div className="mt-7 rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-4 text-xs text-[#4A4640] leading-relaxed">
            <p className="font-semibold text-[#141414]">
              Zero-Lock-In Security Architecture
            </p>
            <p className="mt-1">
              Unauthenticated visitors cannot read enquiry records or modify
              site content. Sessions use HTTP-only server cookies verified on
              every request.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <footer className="mx-auto w-full max-w-xl text-center text-xs text-[#8C877E]">
        Webnova Aura Enterprises · Demonstration Owner Control Panel
      </footer>
    </main>
  );
}

export default AdminLoginClient;
