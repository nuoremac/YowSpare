"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AgenciesService,
  AuthenticationService,
  BusinessActorsService,
  OrganizationsService,
  UsersService,
} from "@/lib";
import type { AuthLoginResult, AuthPayload, MfaLoginChallenge, Organization, User } from "@/lib";
import { useSession } from "@/store/session";
import { useT } from "@/components/i18n/useT";
import { setOrganizationId, setTenantId } from "@/lib/api";
import { withAppBasePath } from "@/lib/basePath";
import { splitPersonName } from "@/lib/personName";

export default function SignInClient() {
  const router = useRouter();
  const { setTenant, setUser, setRoles, setActiveAgencyId, setToken } = useSession();
  const { t } = useT();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  type PendingMfaStep =
    | ({ kind: "login" } & MfaLoginChallenge)
    | {
        kind: "enroll";
        challengeToken: string;
        channel?: string;
        codePreview?: string;
        expiresInSeconds?: number;
      };

  const [pendingMfa, setPendingMfa] = useState<PendingMfaStep | null>(null);
  const [mfaCode, setMfaCode] = useState("");

  const getErrorMessage = (err: unknown) => {
    if (typeof err === "object" && err && "body" in err) {
      const body = (err as { body?: { message?: string } }).body;
      if (body?.message) return body.message;
    }
    if (typeof err === "object" && err && "message" in err) {
      return String((err as { message?: string }).message || "");
    }
    return "";
  };

  const isMfaChallenge = (value: AuthLoginResult): value is MfaLoginChallenge => {
    const candidate = value as Partial<MfaLoginChallenge>;
    return candidate.nextStep === "CONFIRM_MFA" && typeof candidate.mfaToken === "string";
  };

  const isPrivilegedAuthority = (authority: string) => {
    const normalized = authority.trim().toUpperCase();
    return (
      normalized === "ROLE_SYSTEM_ADMIN" ||
      normalized === "ROLE_TENANT_ADMIN" ||
      normalized === "ROLE_GENERAL_ADMIN" ||
      normalized === "ROLE_IAM_ADMIN" ||
      normalized === "SYSTEM_ADMIN" ||
      normalized === "TENANT_ADMIN" ||
      normalized === "GENERAL_ADMIN" ||
      normalized === "IAM_ADMIN" ||
      normalized.startsWith("ROLE_SYSTEM_ADMIN#") ||
      normalized.startsWith("ROLE_TENANT_ADMIN#") ||
      normalized.startsWith("ROLE_GENERAL_ADMIN#") ||
      normalized.startsWith("ROLE_IAM_ADMIN#") ||
      normalized === "SYSTEM:ADMIN" ||
      normalized === "TENANT:ADMIN" ||
      normalized === "IAM:ADMIN" ||
      normalized.endsWith(":ADMIN")
    );
  };

  const requiresMfaEnrollment = (user: User | undefined) =>
    user?.mfaEnabled === false && (user.roles || []).some(isPrivilegedAuthority);

  async function beginMfaEnrollment() {
    const challenge = await AuthenticationService.enableMfa({ channel: "EMAIL" });
    const challengeToken = challenge.challengeToken || challenge.token;
    if (!challengeToken) {
      setAuthError(t("auth.error.invalidPassword"));
      return false;
    }

    setPendingMfa({
      kind: "enroll",
      challengeToken,
      channel: challenge.deliveryMode,
      codePreview: challenge.codePreview,
      expiresInSeconds: challenge.expiresInSeconds,
    });
    setMfaCode(challenge.codePreview || "");
    return true;
  }

  async function completeLogin(res: AuthPayload) {
    setLoading(true);
    try {
      if (!res?.token) {
        setAuthError(t("auth.error.invalidPassword"));
        return;
      }
      setToken(res.token);

      const baseUser = res.user || (await UsersService.getMe());
      setTenantId(baseUser.tenantId || null);

      if (requiresMfaEnrollment(baseUser)) {
        await beginMfaEnrollment();
        return;
      }

      let me = baseUser;

      if (!baseUser.firstName) {
        try {
          const actor = await BusinessActorsService.getMyProfile();
          const personName = splitPersonName(actor?.name);
          if (personName.firstName) {
            me = {
              ...baseUser,
              ...personName,
            };
          }
        } catch {
          // Some employee accounts do not have a personal Business Actor profile.
        }
      }

      setUser(me);
      setRoles(me?.roles || []);

      // For employees, `/organizations/my` can be empty/forbidden because it returns only organizations you OWN.
      // Prefer the organizationId attached to the user profile, and fetch the organization details from there.
      let orgId = me?.organizationId || null;
      let org: Organization | null = null;

      if (orgId) {
        setOrganizationId(orgId);
        try {
          org = await OrganizationsService.getOrganizationById(orgId);
        } catch {
          org = { id: orgId };
        }
      } else {
        // Owner/admin fallback (legacy behavior).
        const orgs = await OrganizationsService.getMyOrganizations();
        org = orgs?.[0] || null;
        orgId = org?.id || null;
        setOrganizationId(orgId);
      }

      if (!orgId) {
        setAuthError(t("auth.error.noOrganization"));
        setTenant(null);
        setActiveAgencyId(null);
        setRoles([]);
        setUser(null);
        setToken(null);
        setTenantId(null);
        setOrganizationId(null);
        return;
      }

      setTenant(org);

      const agencies = await AgenciesService.getAgencies();
      const primaryAgencyId = agencies?.[0]?.id || null;
      if (!primaryAgencyId) {
        setAuthError(t("auth.error.noAgency"));
        setTenant(null);
        setActiveAgencyId(null);
        setRoles([]);
        setUser(null);
        setToken(null);
        setTenantId(null);
        setOrganizationId(null);
        return;
      }
      setActiveAgencyId(primaryAgencyId);

      router.push("/app");
    } catch (err: unknown) {
      setAuthError(getErrorMessage(err) || t("auth.error.invalidPassword"));
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin() {
    setAuthError("");
    if (!email.trim() || !password.trim()) {
      setAuthError(t("auth.error.invalidPassword"));
      return;
    }

    setLoading(true);
    try {
      const res = await AuthenticationService.login({
        email: email.trim().toLowerCase(),
        password: password.trim(),
      });

      if (isMfaChallenge(res)) {
        setPendingMfa({ kind: "login", ...res });
        setMfaCode(res.codePreview || "");
        return;
      }

      await completeLogin(res);
    } catch (err: unknown) {
      setAuthError(getErrorMessage(err) || t("auth.error.invalidPassword"));
    } finally {
      setLoading(false);
    }
  }

  async function handleConfirmMfa() {
    setAuthError("");
    if (!pendingMfa || !mfaCode.trim()) {
      setAuthError(t("auth.error.invalidPassword"));
      return;
    }

    setLoading(true);
    try {
      if (pendingMfa.kind === "login") {
        const res = await AuthenticationService.confirmLoginMfa({
          mfaToken: pendingMfa.mfaToken,
          code: mfaCode.trim(),
          tenantId: pendingMfa.tenantId,
          organizationId: pendingMfa.organizationId,
        });
        setPendingMfa(null);
        setMfaCode("");
        await completeLogin(res);
        return;
      }

      await AuthenticationService.confirmMfa({
        challengeToken: pendingMfa.challengeToken,
        code: mfaCode.trim(),
      });
      setPendingMfa(null);
      setMfaCode("");

      const nextLogin = await AuthenticationService.login({
        email: email.trim().toLowerCase(),
        password: password.trim(),
      });
      if (isMfaChallenge(nextLogin)) {
        setPendingMfa({ kind: "login", ...nextLogin });
        setMfaCode(nextLogin.codePreview || "");
        return;
      }
      await completeLogin(nextLogin);
    } catch (err: unknown) {
      setAuthError(getErrorMessage(err) || t("auth.error.invalidPassword"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 bg-cover bg-center text-slate-900 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 dark:text-slate-100"
      style={{ backgroundImage: "url(/icons/bgsignin1.webp)" }}
    >
      <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-6 py-16">
        <div className="grid w-full gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] leading-tight text-white">
              {t("auth.signin.label")}
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-white">
              {t("auth.signin.title")}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-tight text-white">
              {t("auth.signin.subtitle")}
            </p>
            <div className="mt-6">
              <Link
                href="/"
                className="inline-flex items-center text-white hover:text-[var(--brand)]"
                aria-label={t("auth.signin.back")}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-center gap-2 text-center">
              <div className="h-9 w-9 overflow-hidden rounded-xl shadow-sm border border-slate-200/50 dark:border-slate-700/50">
                <img src={withAppBasePath("/icons/yowspareicon.png")} alt="YowSpare icon" className="h-full w-full object-cover" />
              </div>
              <div className="text-sm font-semibold tracking-wide text-slate-900 dark:text-slate-100">
                YowSpare
              </div>
            </div>

            {pendingMfa ? (
              <>
                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {t("auth.signin.mfa.title")}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                    {t("auth.signin.mfa.subtitle")}
                  </p>
                  {pendingMfa.codePreview && (
                    <p className="mt-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {t("auth.signin.mfa.preview", { code: pendingMfa.codePreview })}
                    </p>
                  )}
                </div>

                <label className="mt-4 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("auth.signin.mfa.code")}
                </label>
                <input
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value)}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950"
                  placeholder="123456"
                />
              </>
            ) : (
              <>
                <label className="mt-6 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("auth.signin.email")}
                </label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950"
                  placeholder="you@company.com"
                />

                <label className="mt-4 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("auth.signin.password")}
                </label>
                <div className="relative mt-2">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? t("auth.signin.hide") : t("auth.signin.show")}
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M3 3l18 18" strokeLinecap="round" />
                        <path d="M10.6 10.6a2.5 2.5 0 0 0 3.3 3.3" strokeLinecap="round" />
                        <path d="M9.3 5.7A10.6 10.6 0 0 1 12 5c6 0 9.5 7 9.5 7a18.4 18.4 0 0 1-4 4.9" strokeLinecap="round" />
                        <path d="M6.2 6.2A18.6 18.6 0 0 0 2.5 12s3.5 7 9.5 7a10.6 10.6 0 0 0 4.2-.9" strokeLinecap="round" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" strokeLinecap="round" />
                        <circle cx="12" cy="12" r="3.5" strokeLinecap="round" />
                      </svg>
                    )}
                  </button>
                </div>
              </>
            )}

            {authError && <p className="mt-4 text-sm text-red-600">{authError}</p>}

            <button
              type="button"
              disabled={
                loading ||
                (pendingMfa ? !mfaCode.trim() : !email.trim() || !password.trim())
              }
              onClick={pendingMfa ? handleConfirmMfa : handleLogin}
              className="mt-6 w-full rounded-xl bg-black px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-black"
            >
              {loading
                ? pendingMfa
                  ? t("auth.signin.mfa.loading")
                  : t("auth.signin.loading")
                : pendingMfa
                  ? t("auth.signin.mfa.button")
                  : t("auth.signin.button")}
            </button>

            {pendingMfa && (
              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  setPendingMfa(null);
                  setMfaCode("");
                  setAuthError("");
                }}
                className="mt-3 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-800 dark:text-slate-200"
              >
                {t("auth.signin.mfa.cancel")}
              </button>
            )}

            <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400">
              {t("auth.signin.noAccount")}{" "}
              <Link href="/register" className="font-semibold text-slate-900 underline dark:text-slate-100">
                {t("auth.signin.register")}
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
