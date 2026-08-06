"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { useT } from "@/components/i18n/useT";
import {
  AuthenticationService,
  type AuthSignupResult,
  type EmailVerificationRequired,
} from "@/lib";
import { setTenantId } from "@/lib/api";
import { withAppBasePath } from "@/lib/basePath";
import { useSession } from "@/store/session";

const ONBOARDING_DRAFT_KEY = "yowspare.onboardingDraft";

const isEmailVerificationRequired = (
  value: AuthSignupResult,
): value is EmailVerificationRequired =>
  "status" in value && value.status === "EMAIL_VERIFICATION_REQUIRED";

export default function RegisterClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lang, t } = useT();
  const { setAuthSession, setRoles, setUser } = useSession();
  const [step, setStep] = useState<1 | 2>(1);
  const [awaitingVerification, setAwaitingVerification] = useState(
    Boolean(searchParams.get("verificationToken")),
  );
  const [hqLocation, setHqLocation] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState(searchParams.get("email") || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [verificationToken, setVerificationToken] = useState(
    searchParams.get("verificationToken") || "",
  );
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const verificationCopy =
    lang === "fr"
      ? {
          title: "Vérifiez votre adresse email",
          body: "KernelCore a créé votre compte, mais aucune session ne sera émise avant la validation de votre email.",
          token: "Jeton de vérification",
          placeholder: "Collez le jeton reçu par email",
          confirm: "Vérifier l'email",
          confirming: "Vérification...",
          resend: "Renvoyer l'email",
          resending: "Envoi...",
          resent: "Un nouvel email de vérification a été demandé.",
          success: "Email vérifié. Connectez-vous pour choisir votre espace.",
          signIn: "Continuer vers la connexion",
          change: "Modifier les informations du compte",
        }
      : {
          title: "Verify your email address",
          body: "KernelCore created your account, but no session is issued until your email address is verified.",
          token: "Verification token",
          placeholder: "Paste the token received by email",
          confirm: "Verify email",
          confirming: "Verifying...",
          resend: "Resend email",
          resending: "Sending...",
          resent: "A new verification email has been requested.",
          success: "Email verified. Sign in to choose your workspace.",
          signIn: "Continue to sign in",
          change: "Change account details",
        };

  useEffect(() => {
    setError("");
    setFieldErrors({});
  }, [firstName, lastName, company, email, password, confirmPassword, hqLocation, step]);

  const getErrorMessage = (err: unknown) => {
    if (typeof err === "object" && err && "body" in err) {
      const body = (err as { body?: { message?: string } }).body;
      if (body?.message) return body.message;
    }
    return err instanceof Error ? err.message : "";
  };

  const validateStep = (targetStep = step) => {
    const nextErrors: Record<string, string> = {};
    if (targetStep === 1) {
      if (!firstName.trim()) nextErrors.firstName = t("auth.register.error.required");
      if (!lastName.trim()) nextErrors.lastName = t("auth.register.error.required");
      if (!company.trim()) nextErrors.company = t("auth.register.error.required");
      if (!email.trim()) nextErrors.email = t("auth.register.error.required");
      if (!password.trim()) nextErrors.password = t("auth.register.error.required");
      if (!confirmPassword.trim()) {
        nextErrors.confirmPassword = t("auth.register.error.required");
      }
      const pwd = password.trim();
      if (pwd && (pwd.length < 6 || !/[A-Z]/.test(pwd) || !/[0-9]/.test(pwd))) {
        nextErrors.password = t("auth.register.error.passwordRules");
      }
      if (pwd && confirmPassword.trim() && pwd !== confirmPassword.trim()) {
        nextErrors.confirmPassword = t("auth.register.error.mismatch");
      }
    } else if (!hqLocation.trim()) {
      nextErrors.hqLocation = t("auth.register.error.required");
    }
    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const saveOnboardingDraft = () => {
    window.sessionStorage.setItem(
      ONBOARDING_DRAFT_KEY,
      JSON.stringify({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        company: company.trim(),
        email: email.trim().toLowerCase(),
        hqLocation: hqLocation.trim(),
      }),
    );
  };

  async function handleRegister() {
    setError("");
    setNotice("");
    if (!validateStep(1) || !validateStep(2)) return;
    setLoading(true);
    try {
      saveOnboardingDraft();
      const result = await AuthenticationService.register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim().toLowerCase(),
        company: company.trim(),
        password: password.trim(),
      });

      if (isEmailVerificationRequired(result)) {
        setAwaitingVerification(true);
        return;
      }

      if (!result.token) {
        setError(t("auth.register.error.failed"));
        return;
      }
      setAuthSession(result);
      setTenantId(result.user?.tenantId || null);
      setUser(result.user || null);
      setRoles(result.user?.roles || []);
      router.push("/onboarding");
    } catch (err) {
      setError(getErrorMessage(err) || t("auth.register.error.failed"));
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyEmail() {
    if (!verificationToken.trim()) return;
    setLoading(true);
    setError("");
    setNotice("");
    try {
      await AuthenticationService.confirmEmailVerification(verificationToken.trim());
      setNotice(verificationCopy.success);
    } catch (err) {
      setError(getErrorMessage(err) || t("auth.register.error.failed"));
    } finally {
      setLoading(false);
    }
  }

  async function handleResendVerification() {
    if (!email.trim()) return;
    setResending(true);
    setError("");
    try {
      await AuthenticationService.resendEmailVerification(email.trim().toLowerCase());
      setNotice(verificationCopy.resent);
    } catch (err) {
      setError(getErrorMessage(err) || t("auth.register.error.failed"));
    } finally {
      setResending(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950";

  return (
    <div
      className="min-h-screen bg-cover bg-center text-slate-900 dark:text-slate-100"
      style={{ backgroundImage: "url(/icons/bgsignin1.webp)" }}
    >
      <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-6 py-16">
        <div className="grid w-full gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-semibold uppercase text-white">{t("auth.register.label")}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-white">
              {awaitingVerification ? verificationCopy.title : t("auth.register.title")}
            </h1>
            <p className="mt-4 max-w-xl text-base text-white">
              {awaitingVerification ? verificationCopy.body : t("auth.register.subtitle")}
            </p>
            <Link href="/" className="mt-6 inline-flex text-white" aria-label={t("auth.signin.back")}>
              <span aria-hidden="true">←</span>
            </Link>
          </div>

          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-center gap-2">
              <Image
                src={withAppBasePath("/icons/yowspare-pwa-v5-192.png")}
                alt="YowSpare"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover"
              />
              <span className="text-sm font-semibold">YowSpare</span>
            </div>

            {awaitingVerification ? (
              <>
                <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-100">
                  {email}
                </div>
                <label className="mt-5 block text-sm font-medium">{verificationCopy.token}</label>
                <input
                  value={verificationToken}
                  onChange={(event) => setVerificationToken(event.target.value)}
                  className={inputClass}
                  placeholder={verificationCopy.placeholder}
                  autoComplete="one-time-code"
                />
                {notice && <p className="mt-4 text-sm text-emerald-700 dark:text-emerald-300">{notice}</p>}
                {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
                <button
                  type="button"
                  onClick={handleVerifyEmail}
                  disabled={loading || !verificationToken.trim()}
                  className="mt-6 w-full rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-black"
                >
                  {loading ? verificationCopy.confirming : verificationCopy.confirm}
                </button>
                <button
                  type="button"
                  onClick={handleResendVerification}
                  disabled={resending || !email.trim()}
                  className="mt-3 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold disabled:opacity-40 dark:border-slate-800"
                >
                  {resending ? verificationCopy.resending : verificationCopy.resend}
                </button>
                {notice === verificationCopy.success ? (
                  <Link
                    href={`/signin?email=${encodeURIComponent(email)}&onboarding=1`}
                    className="mt-3 block w-full rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
                  >
                    {verificationCopy.signIn}
                  </Link>
                ) : null}
                <button
                  type="button"
                  onClick={() => setAwaitingVerification(false)}
                  className="mt-4 w-full text-center text-xs text-slate-500 underline"
                >
                  {verificationCopy.change}
                </button>
              </>
            ) : (
              <>
                <div className="mt-4 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                  <span>{step === 1 ? t("auth.register.step1") : t("auth.register.step2")}</span>
                  <span>{t("auth.register.stepTotal")}</span>
                </div>
                {step === 1 ? (
                  <>
                    {[
                      ["firstName", t("auth.register.firstName"), firstName, setFirstName, "Jamie", "text"],
                      ["lastName", t("auth.register.lastName"), lastName, setLastName, "Doe", "text"],
                      ["email", t("auth.register.email"), email, setEmail, "you@company.com", "email"],
                      ["company", t("auth.register.company"), company, setCompany, "YowSpare Industries", "text"],
                    ].map(([name, label, value, setter, placeholder, type]) => (
                      <div key={String(name)}>
                        <label className="mt-4 block text-sm font-medium">{String(label)}</label>
                        <input
                          type={String(type)}
                          value={String(value)}
                          onChange={(event) => (setter as (value: string) => void)(event.target.value)}
                          className={inputClass}
                          placeholder={String(placeholder)}
                        />
                        {fieldErrors[String(name)] && <p className="mt-1 text-xs text-red-600">{fieldErrors[String(name)]}</p>}
                      </div>
                    ))}
                    {[
                      ["password", t("auth.register.password"), password, setPassword, showPassword, setShowPassword],
                      ["confirmPassword", t("auth.register.confirmPassword"), confirmPassword, setConfirmPassword, showConfirm, setShowConfirm],
                    ].map(([name, label, value, setter, visible, setVisible]) => (
                      <div key={String(name)}>
                        <label className="mt-4 block text-sm font-medium">{String(label)}</label>
                        <div className="relative">
                          <input
                            type={visible ? "text" : "password"}
                            value={String(value)}
                            onChange={(event) => (setter as (value: string) => void)(event.target.value)}
                            className={`${inputClass} pr-12`}
                            placeholder="••••••••"
                          />
                          <button
                            type="button"
                            onClick={() => (setVisible as (value: boolean) => void)(!visible)}
                            className="absolute right-3 top-1/2 mt-1 -translate-y-1/2 text-xs text-slate-500"
                          >
                            {visible ? t("auth.register.hide") : t("auth.register.show")}
                          </button>
                        </div>
                        {fieldErrors[String(name)] && <p className="mt-1 text-xs text-red-600">{fieldErrors[String(name)]}</p>}
                      </div>
                    ))}
                  </>
                ) : (
                  <>
                    <label className="mt-6 block text-sm font-medium">{t("auth.register.hqLocation")}</label>
                    <input
                      value={hqLocation}
                      onChange={(event) => setHqLocation(event.target.value)}
                      className={inputClass}
                      placeholder="City, Country"
                    />
                    {fieldErrors.hqLocation && <p className="mt-1 text-xs text-red-600">{fieldErrors.hqLocation}</p>}
                  </>
                )}
                {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
                <div className="mt-6 flex gap-3">
                  {step === 2 && (
                    <button type="button" onClick={() => setStep(1)} className="w-1/3 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold dark:border-slate-800">
                      Back
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => {
                      if (step === 1 && validateStep(1)) setStep(2);
                      else if (step === 2) void handleRegister();
                    }}
                    className="w-full rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-black"
                  >
                    {loading
                      ? t("auth.register.loading")
                      : step === 1
                        ? t("auth.register.next")
                        : t("auth.register.button")}
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
