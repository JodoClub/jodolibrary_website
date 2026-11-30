"use client";

import { useRef, useState } from "react";
import { AlertCircle, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";

interface AdminLoginCardProps {
  onLogin: (email: string, password: string) => Promise<void>;
  externalError?: string | null;
}

export function AdminLoginCard({ onLogin, externalError }: AdminLoginCardProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  function validateEmailValue(value: string): string | null {
    const trimmed = value.trim();
    if (!trimmed) return "Enter your company admin email.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Enter a valid email address (for example, admin@jodolibrary.in).";
    }
    return null;
  }

  function validatePasswordValue(value: string): string | null {
    if (!value) return "Enter your admin password.";
    return null;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);

    const eErr = validateEmailValue(email);
    const pErr = validatePasswordValue(password);
    setEmailError(eErr);
    setPasswordError(pErr);

    if (eErr) {
      emailRef.current?.focus();
      return;
    }
    if (pErr) {
      passwordRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      await onLogin(email.trim(), password);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Unable to sign in. Please verify your credentials.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const bannerError = submitError || externalError;

  return (
    <section
      aria-labelledby="admin-signin-title"
      className="mx-auto my-8 max-w-md rounded-3xl border border-line bg-surface p-6 shadow-pop sm:my-14 sm:p-8"
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-200 bg-brand-50 text-brand-700">
          <ShieldCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <p className="text-xs font-semibold tracking-wider text-brand-700 uppercase">
            Company Command Console
          </p>
          <h1 id="admin-signin-title" className="font-display text-2xl font-bold text-ink">
            JodoLibrary Admin Sign In
          </h1>
        </div>
      </div>

      <p className="mb-6 text-sm leading-relaxed text-muted">
        Sign in with your JodoLibrary company admin email and password to view live library owners,
        students, revenue collections, and growth analytics.
      </p>

      {bannerError && (
        <div
          role="status"
          aria-live="polite"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-danger-200 bg-danger-50 p-3.5 text-sm text-danger-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{bannerError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="admin-email" className="mb-1.5 block text-xs font-semibold text-ink">
            Admin Email
          </label>
          <input
            ref={emailRef}
            id="admin-email"
            name="email"
            type="email"
            autoComplete="username"
            inputMode="email"
            spellCheck={false}
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError(null);
              if (submitError) setSubmitError(null);
            }}
            onBlur={() => {
              if (email.length > 0) setEmailError(validateEmailValue(email));
            }}
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? "admin-email-error" : undefined}
            placeholder="admin@jodolibrary.in"
            className="w-full rounded-xl border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-brand-600 focus:outline-none"
          />
          {emailError && (
            <p id="admin-email-error" className="mt-1.5 text-xs font-medium text-danger-600">
              {emailError}
            </p>
          )}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="current-password" className="block text-xs font-semibold text-ink">
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-pressed={showPassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-semibold text-brand-700 hover:bg-brand-50"
            >
              {showPassword ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hide</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Show</span>
                </>
              )}
            </button>
          </div>
          <input
            ref={passwordRef}
            id="current-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (passwordError) setPasswordError(null);
              if (submitError) setSubmitError(null);
            }}
            onBlur={() => {
              if (password.length > 0) setPasswordError(validatePasswordValue(password));
            }}
            aria-invalid={Boolean(passwordError)}
            aria-describedby={passwordError ? "admin-password-error" : undefined}
            placeholder="Enter company password"
            className="w-full rounded-xl border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-brand-600 focus:outline-none"
          />
          {passwordError && (
            <p id="admin-password-error" className="mt-1.5 text-xs font-medium text-danger-600">
              {passwordError}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-65"
        >
          <Lock className="h-4 w-4" aria-hidden="true" />
          <span>{isSubmitting ? "Signing in..." : "Sign In to Admin Dashboard"}</span>
        </button>
      </form>
    </section>
  );
}
