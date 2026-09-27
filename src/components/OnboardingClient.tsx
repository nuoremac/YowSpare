"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import { useT } from "@/components/i18n/useT";
import {
  AgenciesService,
  AuthenticationService,
  BusinessActorsService,
  OrganizationsService,
  UsersService,
  type BusinessActor,
  type Organization,
  type TenantMembership,
} from "@/lib";
import {
  getTenantId,
  setOrganizationId,
  setTenantId,
} from "@/lib/api";
import { withAppBasePath } from "@/lib/basePath";
import { useSession } from "@/store/session";

type Stage =
  | "loading"
  | "space"
  | "actor"
  | "actor-review"
  | "organization"
  | "organization-review"
  | "agency"
  | "ready";

type OnboardingDraft = {
  firstName?: string;
  lastName?: string;
  company?: string;
  email?: string;
  hqLocation?: string;
};

const DRAFT_KEY = "yowspare.onboardingDraft";

const errorStatus = (error: unknown) =>
  typeof error === "object" && error && "status" in error
    ? Number((error as { status?: unknown }).status)
    : 0;

const errorMessage = (error: unknown) => {
  if (typeof error === "object" && error && "body" in error) {
    const body = (error as { body?: { message?: string } }).body;
    if (body?.message) return body.message;
  }
  return error instanceof Error ? error.message : "";
};

const normalizedStatus = (value: unknown) => String(value || "").trim().toUpperCase();
const approved = (value: unknown, legacyFallback = false) => {
  const status = normalizedStatus(value);
  if (!status) return legacyFallback;
  return status === "APPROVED" || status === "ACTIVE";
};

const makeCode = (value: string) =>
  value
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32) || `YOWSPARE-${Date.now().toString().slice(-6)}`;

export default function OnboardingClient() {
  const router = useRouter();
  const { lang } = useT();
  const {
    logout,
    setActiveAgencyId,
    setAuthSession,
    setRoles,
    setTenant,
    setUser,
    refreshToken,
    token,
    user,
  } = useSession();
  const [stage, setStage] = useState<Stage>("loading");
  const [memberships, setMemberships] = useState<TenantMembership[]>([]);
  const [actor, setActor] = useState<BusinessActor | null>(null);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [draft, setDraft] = useState<OnboardingDraft>({});
  const [companyName, setCompanyName] = useState("");
  const [headquarters, setHeadquarters] = useState("");
  const [agencyName, setAgencyName] = useState("");
  const [agencyCity, setAgencyCity] = useState("");
  const [loadingAction, setLoadingAction] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const copy = useMemo(
    () =>
      lang === "fr"
        ? {
            title: "Configuration de votre espace YowSpare",
            subtitle: "KernelCore contrôle chaque étape de gouvernance avant l'activation opérationnelle.",
            refresh: "Actualiser le statut",
            signOut: "Se déconnecter",
            spaceTitle: "Choisissez l'espace actif",
            spaceBody: "Vous avez choisi le contexte actuel lors de la connexion. Vous pouvez le conserver ou créer un nouvel espace tenant.",
            current: "Espace actif",
            continue: "Continuer dans cet espace",
            createSpace: "Créer un nouvel espace",
            spaceCreated: "L'espace a été créé. Reconnectez-vous pour le sélectionner comme nouveau contexte.",
            actorTitle: "Créer le profil propriétaire",
            actorBody: "Ce profil représente le propriétaire métier de l'organisation. Sa création ne donne pas encore les permissions RBAC.",
            company: "Nom de l'entreprise",
            headquarters: "Adresse du siège",
            submitActor: "Soumettre pour validation",
            actorReviewTitle: "BusinessActor en attente de validation",
            actorReviewBody: "La demande a été transmise à la gouvernance de la plateforme. L'organisation ne peut pas être créée avant son approbation.",
            organizationTitle: "Créer l'organisation",
            organizationBody: "Votre BusinessActor est approuvé. Le propriétaire sera dérivé de votre session ; aucun identifiant propriétaire n'est envoyé par le navigateur.",
            submitOrganization: "Créer et soumettre l'organisation",
            organizationReviewTitle: "Organisation en attente de validation",
            organizationReviewBody: "La gouvernance doit approuver cette organisation avant l'activation des agences et des services.",
            agencyTitle: "Configurer le premier site",
            agencyBody: "Ajoutez le siège opérationnel. Vous pourrez créer d'autres agences depuis l'administration.",
            agencyName: "Nom du site",
            agencyCity: "Ville",
            submitAgency: "Créer le site",
            readyTitle: "Votre espace est prêt",
            readyBody: "Le tenant, le propriétaire, l'organisation et le premier site sont actifs.",
            enter: "Ouvrir YowSpare",
            pending: "Statut",
            reason: "Motif",
            working: "Traitement...",
            refreshed: "Statut actualisé depuis KernelCore.",
          }
        : {
            title: "Set up your YowSpare workspace",
            subtitle: "KernelCore validates each governance stage before operational access is enabled.",
            refresh: "Refresh status",
            signOut: "Sign out",
            spaceTitle: "Choose the active workspace",
            spaceBody: "You selected the current context during sign-in. Keep it or create a new tenant workspace.",
            current: "Active workspace",
            continue: "Continue in this workspace",
            createSpace: "Create a new workspace",
            spaceCreated: "The workspace was created. Sign in again to select it as the new context.",
            actorTitle: "Create the owner profile",
            actorBody: "This profile represents the organization's business owner. Creating it does not grant RBAC permissions yet.",
            company: "Company name",
            headquarters: "Headquarter address",
            submitActor: "Submit for review",
            actorReviewTitle: "BusinessActor pending review",
            actorReviewBody: "The request was sent to platform governance. An organization cannot be created until it is approved.",
            organizationTitle: "Create the organization",
            organizationBody: "Your BusinessActor is approved. KernelCore derives the owner from your session; the browser does not send an owner identifier.",
            submitOrganization: "Create and submit organization",
            organizationReviewTitle: "Organization pending review",
            organizationReviewBody: "Governance must approve this organization before agencies and services are activated.",
            agencyTitle: "Configure the first site",
            agencyBody: "Add the operational headquarter. More agencies can be created later in administration.",
            agencyName: "Site name",
            agencyCity: "City",
            submitAgency: "Create site",
            readyTitle: "Your workspace is ready",
            readyBody: "The tenant, owner, organization, and first site are active.",
            enter: "Open YowSpare",
            pending: "Status",
            reason: "Reason",
            working: "Working...",
            refreshed: "Status refreshed from KernelCore.",
          },
    [lang],
  );

  const refreshPermissions = useCallback(
    async (key: string) => {
      if (!refreshToken) return;
      const storageKey = `yowspare.permissionRefresh.${key}`;
      if (window.sessionStorage.getItem(storageKey)) return;
      const refreshed = await AuthenticationService.refresh(refreshToken);
      if (!refreshed.accessToken) return;
      setAuthSession({
        token: refreshed.accessToken,
        refreshToken: refreshed.refreshToken || refreshToken,
        expiresInSeconds: refreshed.accessExpiresInSeconds,
        refreshExpiresInSeconds: refreshed.refreshExpiresInSeconds,
        refreshExpiresAt: refreshed.refreshExpiresAt,
      });
      window.sessionStorage.setItem(storageKey, "1");
    },
    [refreshToken, setAuthSession],
  );

  const loadOnboardingState = useCallback(
    async (showNotice = false) => {
      if (!token) {
        router.replace("/signin");
        return;
      }
      setError("");
      if (showNotice) {
        setLoadingAction(true);
        setNotice("");
      } else {
        setStage("loading");
      }

      const markRefreshed = () => {
        if (showNotice) setNotice(copy.refreshed);
      };

      try {
        const me = await UsersService.getMe();
        setUser(me);
        setRoles(me.roles || []);
        if (me.tenantId) setTenantId(me.tenantId);

        let availableMemberships: TenantMembership[] = [];
        try {
          availableMemberships = await AuthenticationService.getMemberships();
        } catch {
          availableMemberships = [];
        }
        setMemberships(availableMemberships);

        let currentActor: BusinessActor | null = null;
        try {
          currentActor = await BusinessActorsService.getMyProfile();
          setActor(currentActor);
        } catch (actorError) {
          if (![403, 404].includes(errorStatus(actorError))) throw actorError;
        }

        const actorStatus =
          currentActor?.governanceStatus || me.businessActorStatus || null;
        if (!currentActor && !me.businessActorId) {
          setStage("space");
          markRefreshed();
          return;
        }
        if (!approved(actorStatus)) {
          setStage("actor-review");
          markRefreshed();
          return;
        }
        await refreshPermissions(`actor.${currentActor?.id || me.businessActorId || "approved"}`);

        let ownedOrganizations: Organization[] = [];
        try {
          ownedOrganizations = await OrganizationsService.getMyOrganizations();
        } catch (organizationError) {
          if (![403, 404].includes(errorStatus(organizationError))) {
            throw organizationError;
          }
        }
        let currentOrganization: Organization | null = ownedOrganizations[0] || null;
        if (!currentOrganization && me.organizationId) {
          try {
            currentOrganization = await OrganizationsService.getOrganizationById(
              me.organizationId,
            );
          } catch {
            currentOrganization = null;
          }
        }
        if (!currentOrganization) {
          setStage("organization");
          markRefreshed();
          return;
        }

        setOrganization(currentOrganization);
        setOrganizationId(currentOrganization.id || null);
        setTenant(currentOrganization);
        const organizationStatus =
          currentOrganization.governanceStatus || currentOrganization.status;
        if (!approved(organizationStatus)) {
          setStage("organization-review");
          markRefreshed();
          return;
        }
        await refreshPermissions(`organization.${currentOrganization.id || "approved"}`);

        const agencies = await AgenciesService.getAgencies();
        const primaryAgency = agencies[0];
        if (!primaryAgency?.id) {
          setStage("agency");
          markRefreshed();
          return;
        }
        setActiveAgencyId(primaryAgency.id);
        setStage("ready");
        markRefreshed();
      } catch (loadError) {
        if (errorStatus(loadError) === 401) {
          await logout();
          router.replace("/signin");
          return;
        }
        setError(errorMessage(loadError) || "Could not load onboarding status.");
      } finally {
        if (showNotice) setLoadingAction(false);
      }
    },
    [
      copy.refreshed,
      logout,
      refreshPermissions,
      router,
      setActiveAgencyId,
      setRoles,
      setTenant,
      setUser,
      token,
    ],
  );

  useEffect(() => {
    try {
      const saved = JSON.parse(
        window.sessionStorage.getItem(DRAFT_KEY) || "{}",
      ) as OnboardingDraft;
      setDraft(saved);
      setCompanyName(saved.company || "");
      setHeadquarters(saved.hqLocation || "");
      setAgencyName(saved.company ? `${saved.company} Headquarters` : "Headquarters");
      setAgencyCity(saved.hqLocation || "");
    } catch {
      setDraft({});
    }
    void loadOnboardingState();
  }, [loadOnboardingState]);

  const handleContinueSpace = () => {
    if (!getTenantId() && !user?.tenantId) {
      setError("No active tenant was returned by KernelCore.");
      return;
    }
    setStage("actor");
  };

  const handleCreateSpace = async () => {
    setLoadingAction(true);
    setError("");
    try {
      const space = await AuthenticationService.createSpace();
      if (space.accessToken) {
        setAuthSession({
          token: space.accessToken,
          refreshToken: space.refreshToken,
          user: user || undefined,
        });
        setTenantId(space.tenantId || space.id || null);
        setStage("actor");
        return;
      }
      setNotice(copy.spaceCreated);
      window.setTimeout(async () => {
        await logout();
        router.replace(`/signin?email=${encodeURIComponent(user?.email || draft.email || "")}`);
      }, 1500);
    } catch (actionError) {
      setError(errorMessage(actionError) || "Could not create the workspace.");
    } finally {
      setLoadingAction(false);
    }
  };

  const handleCreateActor = async () => {
    if (!companyName.trim() || !headquarters.trim()) return;
    setLoadingAction(true);
    setError("");
    try {
      const created = await BusinessActorsService.onboardUser({
        name: companyName.trim(),
        businessAddress: headquarters.trim(),
        businessProfile: `${companyName.trim()} inventory operations`,
        role: "OWNER",
      });
      setActor(created);
      setStage("actor-review");
    } catch (actionError) {
      setError(errorMessage(actionError) || "Could not submit the owner profile.");
    } finally {
      setLoadingAction(false);
    }
  };

  const handleCreateOrganization = async () => {
    if (!companyName.trim()) return;
    if (!actor?.id || !approved(actor.governanceStatus)) {
      setError("The BusinessActor must be approved before creating an organization.");
      setStage("actor-review");
      return;
    }
    setLoadingAction(true);
    setError("");
    try {
      const created = await OrganizationsService.createOrganization({
        businessActorId: actor.id,
        code: makeCode(companyName),
        service: "ORGANIZATION",
        shortName: companyName.trim(),
        longName: companyName.trim(),
        email: user?.email || draft.email,
        description: `${companyName.trim()} inventory workspace`,
      });
      setOrganization(created);
      setOrganizationId(created.id || null);
      setTenant(created);
      setStage(
        approved(created.governanceStatus || created.status, false)
          ? "agency"
          : "organization-review",
      );
    } catch (actionError) {
      if (
        errorStatus(actionError) === 409 ||
        errorMessage(actionError).includes("BUSINESS_ACTOR_NOT_APPROVED")
      ) {
        setStage("actor-review");
      }
      setError(errorMessage(actionError) || "Could not create the organization.");
    } finally {
      setLoadingAction(false);
    }
  };

  const handleCreateAgency = async () => {
    if (!organization?.id || !agencyName.trim() || !agencyCity.trim()) return;
    setLoadingAction(true);
    setError("");
    try {
      const created = await AgenciesService.createAgency({
        code: makeCode(agencyName),
        name: agencyName.trim(),
        location: headquarters.trim() || agencyCity.trim(),
        city: agencyCity.trim(),
        agencyType: "HEADQUARTERS",
        isHeadquarter: true,
        active: true,
      });
      setActiveAgencyId(created.id || null);
      setStage("ready");
      window.sessionStorage.removeItem(DRAFT_KEY);
    } catch (actionError) {
      setError(errorMessage(actionError) || "Could not create the first site.");
    } finally {
      setLoadingAction(false);
    }
  };

  const statusPanel = (
    title: string,
    body: string,
    status: unknown,
    reason: unknown,
  ) => (
    <div className="py-4">
      <div className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-200">
        {copy.pending}: {normalizedStatus(status) || "PENDING_REVIEW"}
      </div>
      <h2 className="mt-5 text-2xl font-semibold">{title}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">{body}</p>
      {reason ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200">
          {copy.reason}: {String(reason)}
        </p>
      ) : null}
      <button
        type="button"
        disabled={loadingAction}
        aria-busy={loadingAction}
        onClick={() => void loadOnboardingState(true)}
        className="mt-6 rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-wait disabled:opacity-60 dark:bg-white dark:text-black"
      >
        {loadingAction ? copy.working : copy.refresh}
      </button>
    </div>
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Image src={withAppBasePath("/icons/yowspare-pwa-v5-192.png")} alt="YowSpare" width={36} height={36} className="rounded-full" />
            <span className="font-semibold">YowSpare</span>
          </div>
          <button type="button" onClick={() => void logout().then(() => router.replace("/"))} className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            {copy.signOut}
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-xs font-semibold uppercase text-blue-700 dark:text-blue-300">Onboarding</p>
        <h1 className="mt-3 text-3xl font-semibold">{copy.title}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">{copy.subtitle}</p>

        <section className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {stage === "loading" && <p className="text-sm text-slate-500">{copy.working}</p>}

          {stage === "space" && (
            <div>
              <h2 className="text-2xl font-semibold">{copy.spaceTitle}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{copy.spaceBody}</p>
              <div className="mt-5 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-900 dark:bg-blue-950/30">
                <p className="text-xs font-semibold uppercase text-blue-700 dark:text-blue-300">{copy.current}</p>
                <p className="mt-1 break-all text-sm font-semibold">{getTenantId() || user?.tenantId || "—"}</p>
              </div>
              {memberships.length > 0 && (
                <div className="mt-4 text-xs text-slate-500">
                  {memberships.length} accessible workspace{memberships.length > 1 ? "s" : ""}
                </div>
              )}
              <button type="button" onClick={handleContinueSpace} className="mt-5 rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white dark:bg-white dark:text-black">
                {copy.continue}
              </button>
              <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
                <button type="button" disabled={loadingAction} onClick={handleCreateSpace} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold disabled:opacity-40 dark:border-slate-700">
                  {loadingAction ? copy.working : copy.createSpace}
                </button>
              </div>
            </div>
          )}

          {stage === "actor" && (
            <div>
              <h2 className="text-2xl font-semibold">{copy.actorTitle}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{copy.actorBody}</p>
              <label className="mt-6 block text-sm font-medium">{copy.company}</label>
              <input value={companyName} onChange={(event) => setCompanyName(event.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 bg-transparent px-3 py-2 text-sm dark:border-slate-700" />
              <label className="mt-4 block text-sm font-medium">{copy.headquarters}</label>
              <input value={headquarters} onChange={(event) => setHeadquarters(event.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 bg-transparent px-3 py-2 text-sm dark:border-slate-700" />
              <button type="button" disabled={loadingAction || !companyName.trim() || !headquarters.trim()} onClick={handleCreateActor} className="mt-6 rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-black">
                {loadingAction ? copy.working : copy.submitActor}
              </button>
            </div>
          )}

          {stage === "actor-review" && statusPanel(copy.actorReviewTitle, copy.actorReviewBody, actor?.governanceStatus || user?.businessActorStatus, actor?.governanceReason)}

          {stage === "organization" && (
            <div>
              <h2 className="text-2xl font-semibold">{copy.organizationTitle}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{copy.organizationBody}</p>
              <label className="mt-6 block text-sm font-medium">{copy.company}</label>
              <input value={companyName} onChange={(event) => setCompanyName(event.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 bg-transparent px-3 py-2 text-sm dark:border-slate-700" />
              <button type="button" disabled={loadingAction || !companyName.trim()} onClick={handleCreateOrganization} className="mt-6 rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-black">
                {loadingAction ? copy.working : copy.submitOrganization}
              </button>
            </div>
          )}

          {stage === "organization-review" && statusPanel(copy.organizationReviewTitle, copy.organizationReviewBody, organization?.governanceStatus || organization?.status, organization?.governanceReason)}

          {stage === "agency" && (
            <div>
              <h2 className="text-2xl font-semibold">{copy.agencyTitle}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{copy.agencyBody}</p>
              <label className="mt-6 block text-sm font-medium">{copy.agencyName}</label>
              <input value={agencyName} onChange={(event) => setAgencyName(event.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 bg-transparent px-3 py-2 text-sm dark:border-slate-700" />
              <label className="mt-4 block text-sm font-medium">{copy.agencyCity}</label>
              <input value={agencyCity} onChange={(event) => setAgencyCity(event.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 bg-transparent px-3 py-2 text-sm dark:border-slate-700" />
              <button type="button" disabled={loadingAction || !agencyName.trim() || !agencyCity.trim()} onClick={handleCreateAgency} className="mt-6 rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-black">
                {loadingAction ? copy.working : copy.submitAgency}
              </button>
            </div>
          )}

          {stage === "ready" && (
            <div className="py-4">
              <div className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">ACTIVE</div>
              <h2 className="mt-5 text-2xl font-semibold">{copy.readyTitle}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{copy.readyBody}</p>
              <button type="button" onClick={() => router.push("/app")} className="mt-6 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white">
                {copy.enter}
              </button>
            </div>
          )}

          {notice && <p className="mt-5 text-sm text-emerald-700 dark:text-emerald-300">{notice}</p>}
          {error && <p className="mt-5 text-sm text-red-600">{error}</p>}
        </section>
      </div>
    </main>
  );
}
