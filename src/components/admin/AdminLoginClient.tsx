"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

export interface EvaluatorDemoHint {
  email: string;
  password: string;
  modeNote: string;
}

export interface AdminLoginClientProps {
  mode: "supabase" | "local-sandbox";
  evaluatorDemoHint?: EvaluatorDemoHint | null;
}

export function AdminLoginClient({
  mode,
  evaluatorDemoHint = null,
}: AdminLoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showHintPassword, setShowHintPassword] = useState(false);
  const [copiedField, setCopiedField] = useState<"email" | "password" | null>(
    null
  );
  const [autoFilledNotice, setAutoFilledNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function copyToClipboard(
    value: string,
    field: "email" | "password"
  ): Promise<void> {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      // Fallback for older/restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopiedField(field);
        window.setTimeout(() => {
          setCopiedField((current) => (current === field ? null : current));
        }, 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  }

  async function performLogin(targetEmail: string, targetPassword: string) {
    setError(null);

    const trimmedEmail = targetEmail.trim();
    if (!trimmedEmail || !targetPassword) {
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
          password: targetPassword,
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

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await performLogin(email, password);
  }

  function handleAutoFill() {
    if (!evaluatorDemoHint) return;
    setEmail(evaluatorDemoHint.email);
    setPassword(evaluatorDemoHint.password);
    setError(null);
    setAutoFilledNotice(true);
    window.setTimeout(() => setAutoFilledNotice(false), 2500);
  }

  async function handleOneClickSignIn() {
    if (!evaluatorDemoHint || isSubmitting) return;
    setEmail(evaluatorDemoHint.email);
    setPassword(evaluatorDemoHint.password);
    await performLogin(evaluatorDemoHint.email, evaluatorDemoHint.password);
  }

  const maskedPassword = evaluatorDemoHint
    ? "•".repeat(Math.min(Math.max(evaluatorDemoHint.password.length, 10), 18))
    : "";

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#FAF8F4] text-[#141414] flex flex-col justify-between px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Top Bar with Return Link */}
      <div
        className={`mx-auto w-full ${
          evaluatorDemoHint ? "max-w-5xl" : "max-w-xl"
        } flex flex-wrap items-center justify-between gap-3`}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#141414]/10 bg-white px-4 py-2 text-sm font-semibold text-[#141414] shadow-sm transition-colors hover:border-[#FF5A36] hover:text-[#FF5A36]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>View Live Website</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CFE3FF] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#141414]">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Protected Owner Studio
        </span>
      </div>

      {/* Main Content Container */}
      <div
        className={`mx-auto my-8 w-full ${
          evaluatorDemoHint
            ? "max-w-5xl grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 items-start"
            : "max-w-xl"
        }`}
      >
        {/* Test Portal Quick-Access Credentials Card (Runtime Env-Controlled) */}
        {evaluatorDemoHint && (
          <section
            aria-label="Test Portal Quick-Access Credentials"
            className="rounded-[28px] border-2 border-[#141414] bg-white p-6 sm:p-8 shadow-card relative overflow-hidden"
          >
            {/* Top Accent Strip */}
            <div
              className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#141414]/10"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#141414]">
                <Sparkles className="h-3.5 w-3.5 text-[#FF5A36]" aria-hidden="true" />
                Evaluator Quick-Access
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F4] border border-[#141414]/10 px-3 py-1 text-[11px] font-semibold text-[#4A4640]">
                <KeyRound className="h-3 w-3 text-[#141414]" aria-hidden="true" />
                <span>{evaluatorDemoHint.modeNote}</span>
              </span>
            </div>

            <h2 className="mt-4 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#141414]">
              Test Portal Quick-Access Credentials
            </h2>
            <p className="mt-1.5 text-sm text-[#4A4640] leading-relaxed">
              Evaluating the Webnova Owner Control Panel &amp; Blog Publishing
              Studio? Copy, auto-fill, or jump straight into{" "}
              <code className="rounded bg-[#FAF8F4] px-1.5 py-0.5 font-mono text-xs text-[#141414]">
                /admin
              </code>{" "}
              in one click.
            </p>

            {/* Credentials Badges */}
            <div className="mt-5 space-y-3">
              {/* Portal Email Row */}
              <div className="rounded-2xl border border-[#141414]/12 bg-[#FAF8F4] p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6E6960]">
                    Portal Email
                  </span>
                  <span className="mt-0.5 inline-block max-w-full truncate font-mono text-sm font-bold text-[#141414]">
                    {evaluatorDemoHint.email}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(evaluatorDemoHint.email, "email")
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-white px-3.5 py-1.5 text-xs font-bold text-[#141414] shadow-sm transition-colors hover:border-[#FF5A36] hover:text-[#FF5A36]"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#1F8A5B]"
                        aria-hidden="true"
                      />
                      <span className="text-[#1F8A5B]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Portal Password Row */}
              <div className="rounded-2xl border border-[#141414]/12 bg-[#FAF8F4] p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6E6960]">
                    Portal Password
                  </span>
                  <span className="mt-0.5 inline-block max-w-full truncate font-mono text-sm font-bold text-[#141414]">
                    {showHintPassword
                      ? evaluatorDemoHint.password
                      : maskedPassword}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowHintPassword((prev) => !prev)}
                    aria-label={
                      showHintPassword
                        ? "Mask quick-access password"
                        : "Reveal quick-access password"
                    }
                    aria-pressed={showHintPassword}
                    className="inline-flex items-center gap-1 rounded-full border border-[#141414]/12 bg-white px-3 py-1.5 text-xs font-semibold text-[#4A4640] transition-colors hover:text-[#141414]"
                  >
                    {showHintPassword ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Hide</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reveal</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      copyToClipboard(evaluatorDemoHint.password, "password")
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-white px-3.5 py-1.5 text-xs font-bold text-[#141414] shadow-sm transition-colors hover:border-[#FF5A36] hover:text-[#FF5A36]"
                  >
                    {copiedField === "password" ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[#1F8A5B]"
                          aria-hidden="true"
                        />
                        <span className="text-[#1F8A5B]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Password</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Prominent Action Buttons */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleAutoFill}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#141414] bg-[#FAF8F4] px-4 py-3 text-xs sm:text-sm font-bold text-[#141414] transition-all hover:bg-[#FFE27A] disabled:opacity-60"
              >
                {autoFilledNotice ? (
                  <>
                    <Check className="h-4 w-4 text-[#1F8A5B]" aria-hidden="true" />
                    <span>Inputs Filled!</span>
                  </>
                ) : (
                  <>
                    <KeyRound className="h-4 w-4" aria-hidden="true" />
                    <span>Auto-Fill Credentials</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleOneClickSignIn}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A36] px-4 py-3 text-xs sm:text-sm font-extrabold text-white shadow-badge transition-all hover:bg-[#141414] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Signing In…</span>
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4" aria-hidden="true" />
                    <span>1-Click Fill &amp; Sign In</span>
                  </>
                )}
              </button>
            </div>

            {/* Runtime Security Transparency Note */}
            <p className="mt-5 rounded-2xl border border-[#141414]/10 bg-[#CDEFD9]/45 p-3.5 text-xs text-[#141414]/85 leading-relaxed">
              Demo evaluator card is controlled via runtime environment config
              (zero secrets stored in Git source). Unauthenticated visitors
              remain blocked from{" "}
              <code className="font-mono text-[11px]">/admin</code> and private
              APIs via session auth &amp; PostgreSQL RLS.
            </p>
          </section>
        )}

        {/* Owner Sign-In Form Card */}
        <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-9 shadow-card">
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
                <span>Local Evaluation Sandbox</span>
              </span>
            )}
          </div>

          {/* Header */}
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414] leading-tight">
            Webnova Aura Enterprises — Owner Control Panel
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#4A4640] leading-relaxed">
            Sign in to publish blog posts, edit services &amp; inner blueprints,
            manage demo concepts, triage enquiries, and update live SEO
            metadata.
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
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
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
          <div className="mt-6 rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-4 text-xs text-[#4A4640] leading-relaxed">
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
      <footer className="mx-auto w-full max-w-5xl text-center text-xs text-[#8C877E]">
        Webnova Aura Enterprises · Demonstration Owner Control Panel
      </footer>
    </main>
  );
}

export default AdminLoginClient;
