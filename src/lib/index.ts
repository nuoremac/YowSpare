import { getAgencyId, getAuthToken, getOrganizationId, getTenantId } from "./api";

export type JsonObject = Record<string, unknown>;

export const USER_PLAN = {
  FREE_TIER: "FREE_TIER",
  FREELANCE: "FREELANCE",
  PROFESSIONAL: "PROFESSIONAL",
} as const;

export type UserPlan = (typeof USER_PLAN)[keyof typeof USER_PLAN];

export interface User extends JsonObject {
  id?: string;
  tenantId?: string;
  organizationId?: string;
  businessActorId?: string;
  email?: string;
  roles?: string[];
  firstName?: string;
  lastName?: string;
  plan?: UserPlan | string;
  active?: boolean;
  profilePhotoFileId?: string;
  profilePhotoUrl?: string;
  onboardingPayload?: unknown;
  onboardingStatus?: unknown;
  onboardingStep?: unknown;
  accountType?: string;
  businessType?: string;
}

export type Organization = JsonObject & {
  id?: string;
  businessActorId?: string;
  code?: string;
  name?: string;
  shortName?: string;
  longName?: string;
  displayName?: string;
  legalName?: string;
  service?: string;
  organizationType?: string;
  serviceType?: string;
  email?: string;
  description?: string;
  legalForm?: string;
  taxNumber?: string;
  businessRegistrationNumber?: string;
  ceoName?: string;
  yearFounded?: string | number;
  numberOfEmployees?: string | number;
  websiteUrl?: string;
  socialNetwork?: string;
  logoId?: string;
  logoUri?: string;
};

export type Agency = JsonObject & {
  id?: string;
  code?: string;
  name?: string;
  shortName?: string;
  type?: string;
  address?: string;
  city?: string;
  country?: string;
  timezone?: string;
  headquarter?: boolean;
  isHeadquarter?: boolean;
};

export type AgencyRequest = JsonObject & {
  code?: string;
  name?: string;
  type?: string;
  address?: string;
  city?: string;
  timezone?: string;
  headquarter?: boolean;
};

export type BusinessActor = JsonObject & {
  id?: string;
  name?: string;
  niu?: string;
  tradeRegistryNumber?: string;
  website?: string;
  contactPhone?: string;
  privateAddress?: string;
  businessAddress?: string;
  businessProfile?: string;
  currency?: string;
};

export type BusinessActorRequest = JsonObject & {
  name?: string;
  niu?: string;
  tradeRegistryNumber?: string;
  website?: string;
  contactPhone?: string;
  privateAddress?: string;
  businessAddress?: string;
  businessProfile?: string;
  currency?: string;
};

export type CreateOrganizationRequest = JsonObject & {
  businessActorId?: string;
  name?: string;
  longName?: string;
  service?: string;
  serviceType?: string;
  email?: string;
  description?: string;
  logoUri?: string;
  logoId?: string;
};

export type OrganizationMember = JsonObject & {
  id?: string;
  userId?: string;
  userEmail?: string;
  userFirstName?: string;
  userLastName?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  roles?: string[];
  roleId?: string;
  roleName?: string;
  agencyId?: string;
  agencyName?: string;
  joinedAt?: string;
  active?: boolean;
};

export type Role = JsonObject & {
  id?: string;
  name?: string;
  description?: string;
  permissions?: Array<{ authority?: string }>;
};

export type SystemAudit = JsonObject & {
  id?: string;
  action?: string;
  actor?: string;
  createdAt?: string;
};

export type EnterprisePermission = JsonObject & {
  code: string;
  name: string;
  description?: string;
  module: string;
  scope: string;
  system: boolean;
  assignable: boolean;
  deprecated: boolean;
};

export type CreateEmployeeRequest = JsonObject & {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  roleId?: string;
  agencyId?: string;
  permissionIds?: string[];
};

export type AppBusinessSettings = JsonObject & {
  defaultCurrency?: string;
  organizationPrefix?: string;
  negotiateSellingPrice?: boolean;
  sellingPriceIncludeVat?: boolean;
  authorizeExceptionalDiscount?: boolean;
  grantableDiscountRate?: number | string;
  printLogo?: boolean;
  paperFormat?: string;
  lengthOfVatInvoiceNumber?: number | string;
  prefixOfVatInvoiceNumber?: string;
  lowStockAlert?: boolean;
  preventiveMaintenanceAlert?: boolean;
  legalIdentity?: string;
  taxIdentifier?: string;
  requireSalesOrderApproval?: boolean;
  requireReturnApproval?: boolean;
};

export type AppBusinessSettingsRequest = Partial<AppBusinessSettings> & JsonObject;

type ApiEnvelope<T> = {
  success?: boolean;
  data?: T;
  message?: string;
  errorCode?: string;
};

export type AuthPayload = {
  token?: string;
  user?: User;
};

export type MfaLoginChallenge = {
  nextStep: "CONFIRM_MFA";
  mfaToken: string;
  channel?: string;
  codePreview?: string;
  expiresInSeconds?: number;
  tenantId?: string;
  organizationId?: string;
};

export type AuthLoginResult = AuthPayload | MfaLoginChallenge;

export type StoredFile = JsonObject & {
  id?: string;
  fileId?: string;
  publicUrl?: string;
  url?: string;
  filename?: string;
  originalFilename?: string;
  contentType?: string;
  mimeType?: string;
};

const unwrap = <T,>(payload: ApiEnvelope<T> | T | null): T => {
  if (
    payload &&
    typeof payload === "object" &&
    !Array.isArray(payload) &&
    "data" in payload
  ) {
    return (payload as ApiEnvelope<T>).data as T;
  }
  return payload as T;
};

const appendContextHeaders = (headers: Headers) => {
  const token = getAuthToken();
  const tenantId = getTenantId();
  const organizationId = getOrganizationId();
  const agencyId = getAgencyId();

  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (tenantId) headers.set("X-Tenant-Id", tenantId);
  if (organizationId) headers.set("X-Organization-Id", organizationId);
  if (agencyId) headers.set("X-Agency-Id", agencyId);
};

const parseResponsePayload = async (response: Response) => {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.toLowerCase().includes("application/json")) {
    return response.json().catch(() => null);
  }
  return response.text().catch(() => "");
};

const createApiError = <T,>(
  response: Response,
  payload: ApiEnvelope<T> | null,
) => {
  const error = new Error(payload?.message || response.statusText);
  (error as Error & { body?: ApiEnvelope<T>; status?: number }).body =
    payload || undefined;
  (error as Error & { status?: number }).status = response.status;
  return error;
};

const request = async <T,>(
  path: string,
  init: RequestInit = {},
): Promise<T> => {
  const headers = new Headers(init.headers);
  appendContextHeaders(headers);

  const body = init.body;
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  const isBinary =
    (typeof Blob !== "undefined" && body instanceof Blob) ||
    body instanceof ArrayBuffer;

  if (body !== undefined && !isForm && !isBinary && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(path, {
    ...init,
    headers,
    body,
  });
  const payload = (await parseResponsePayload(response)) as ApiEnvelope<T> | T | null;

  if (!response.ok) {
    throw createApiError(response, payload as ApiEnvelope<T> | null);
  }

  return unwrap<T>(payload);
};

const requestJson = async <T,>(
  path: string,
  body: unknown,
  method = "POST",
): Promise<T> =>
  request<T>(path, {
    method,
    body: JSON.stringify(body),
  });

const requestBlob = async (path: string): Promise<Blob> => {
  const headers = new Headers();
  appendContextHeaders(headers);
  const response = await fetch(path, { headers });
  if (!response.ok) {
    const payload = (await parseResponsePayload(response)) as ApiEnvelope<unknown> | null;
    throw createApiError(response, payload);
  }
  return response.blob();
};

const kernelPath = (path: string) => `/api/kernel${path}`;

const requireOrganizationId = () => {
  const organizationId = getOrganizationId();
  if (!organizationId) {
    const error = new Error("No active organization is selected.");
    (error as Error & { status?: number; body?: ApiEnvelope<null> }).status = 400;
    (error as Error & { body?: ApiEnvelope<null> }).body = {
      success: false,
      data: null,
      message: "No active organization is selected.",
      errorCode: "ORGANIZATION_REQUIRED",
    };
    throw error;
  }
  return organizationId;
};

export const AuthenticationService = {
  register: (requestBody: unknown) =>
    requestJson<AuthPayload>("/api/auth/signup", requestBody),
  login: (requestBody: unknown) =>
    requestJson<AuthLoginResult>("/api/auth/login", requestBody),
  confirmLoginMfa: (requestBody: unknown) =>
    requestJson<AuthPayload>("/api/auth/login/mfa/confirm", requestBody),
  enableMfa: (requestBody: { channel: string }) =>
    requestJson<{
      deliveryMode?: string;
      challengeToken?: string;
      token?: string;
      codePreview?: string;
      expiresInSeconds?: number;
    }>("/api/auth/mfa/enable", requestBody),
  confirmMfa: (requestBody: { challengeToken: string; code: string }) =>
    requestJson<User>("/api/auth/mfa/confirm", requestBody),
  acceptInvitation: (requestBody: unknown) =>
    requestJson<AuthPayload>("/api/auth/accept-invitation", requestBody),
};

export const UsersService = {
  getMe: () => request<User>(kernelPath("/api/users/me")),
  updateMyPlan: (requestBody: { plan: string }) =>
    requestJson<User>(kernelPath("/api/users/me/plan"), requestBody, "PUT"),
  updateOnboarding: (requestBody: JsonObject) =>
    requestJson<User>(kernelPath("/api/users/me/onboarding"), requestBody, "PUT"),
  updateIdentityOnboarding: (requestBody: JsonObject) =>
    requestJson<User>(
      kernelPath("/api/users/me/identity-onboarding"),
      requestBody,
      "PUT",
    ),
  updateMyAvatar: (requestBody: JsonObject) =>
    requestJson<User>(kernelPath("/api/users/me/avatar"), requestBody, "PUT"),
};

export const BusinessActorsService = {
  getMyProfile: () => request<BusinessActor>(kernelPath("/api/actors/me")),
  onboardUser: (requestBody: BusinessActorRequest) =>
    requestJson<BusinessActor>(
      kernelPath("/api/actors/onboarding"),
      requestBody,
    ),
  updateProfile: (requestBody: BusinessActorRequest) =>
    requestJson<BusinessActor>(kernelPath("/api/actors/me"), requestBody, "PUT"),
  reactivateProfile: () =>
    request<BusinessActor>(kernelPath("/api/actors/me/reactivate"), {
      method: "POST",
    }),
};

export const OrganizationsService = {
  createOrganization: (requestBody: JsonObject) =>
    requestJson<Organization>(kernelPath("/api/organizations"), requestBody),
  getOrganizationById: (organizationId: string) =>
    request<Organization>(
      kernelPath(`/api/organizations/${encodeURIComponent(organizationId)}`),
    ),
  getMyOrganizations: () =>
    request<Organization[]>(kernelPath("/api/organizations/my")),
  updateOrganization: (organizationId: string, requestBody: JsonObject) =>
    requestJson<Organization>(
      kernelPath(`/api/organizations/${encodeURIComponent(organizationId)}`),
      requestBody,
      "PATCH",
    ),
  transferOwnership: (organizationId: string, newOwnerId: string) =>
    request<Organization>(
      kernelPath(
        `/api/organizations/${encodeURIComponent(organizationId)}/transfer/${encodeURIComponent(newOwnerId)}`,
      ),
      { method: "POST" },
    ),
};

export const AgenciesService = {
  getAgencies: async () => {
    const organizationId = getOrganizationId();
    if (!organizationId) return [] as Agency[];
    return request<Agency[]>(
      kernelPath(
        `/api/organizations/${encodeURIComponent(organizationId)}/agencies`,
      ),
    );
  },
  createAgency: (requestBody: JsonObject) => {
    const organizationId = requireOrganizationId();
    return requestJson<Agency>(
      kernelPath(
        `/api/organizations/${encodeURIComponent(organizationId)}/agencies`,
      ),
      requestBody,
    );
  },
  updateAgency: (agencyId: string, requestBody: JsonObject) => {
    const organizationId = requireOrganizationId();
    return requestJson<Agency>(
      kernelPath(
        `/api/organizations/${encodeURIComponent(organizationId)}/agencies/${encodeURIComponent(agencyId)}`,
      ),
      requestBody,
      "PATCH",
    );
  },
  deleteAgency: (agencyId: string) => {
    const organizationId = requireOrganizationId();
    return request<unknown>(
      kernelPath(
        `/api/organizations/${encodeURIComponent(organizationId)}/agencies/${encodeURIComponent(agencyId)}`,
      ),
      { method: "DELETE" },
    );
  },
};

export const FilesService = {
  uploadFile: (
    input:
      | { file: Blob; documentType?: string }
      | Blob,
    documentType?: string,
  ) => {
    const file = input instanceof Blob ? input : input.file;
    const resolvedDocumentType =
      documentType || (input instanceof Blob ? undefined : input.documentType);
    const formData = new FormData();
    formData.append("file", file);
    if (resolvedDocumentType) {
      formData.append("documentType", resolvedDocumentType);
    }
    const query = resolvedDocumentType
      ? `?documentType=${encodeURIComponent(resolvedDocumentType)}`
      : "";
    return request<StoredFile>(kernelPath(`/api/files${query}`), {
      method: "POST",
      body: formData,
    });
  },
  downloadFile: (fileId: string) =>
    requestBlob(kernelPath(`/api/files/${encodeURIComponent(fileId)}`)),
  getMetadata: (fileId: string) =>
    request<StoredFile>(
      kernelPath(`/api/files/${encodeURIComponent(fileId)}/metadata`),
    ),
};

export const EmployeesRolesService = {
  getEmployees: () =>
    request<OrganizationMember[]>("/api/tiers/employees"),
  createEmployee: (requestBody: CreateEmployeeRequest) =>
    requestJson<OrganizationMember>("/api/tiers/employees", requestBody),
  getRoles: () =>
    request<Role[]>("/api/tiers/employees/roles"),
  createRole: (requestBody: JsonObject) =>
    requestJson<Role>("/api/tiers/employees/roles", requestBody),
  getEmployeeById: (id: string) =>
    request<OrganizationMember>(
      `/api/tiers/employees/${encodeURIComponent(id)}`,
    ),
  removeEmployee: (id: string) =>
    request<unknown>(`/api/tiers/employees/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),
};

export const SettingsService = {
  getGlobalOptions: () =>
    request<AppBusinessSettings>("/api/tiers/settings/global"),
  updateGlobalOptions: (requestBody: AppBusinessSettingsRequest) =>
    requestJson<AppBusinessSettings>(
      "/api/tiers/settings/global",
      requestBody,
      "PUT",
    ),
  getAgencyOptions: (agencyId: string) =>
    request<JsonObject>(
      `/api/tiers/settings/agency/${encodeURIComponent(agencyId)}`,
    ),
  updateAgencyOptions: (agencyId: string, requestBody: JsonObject) =>
    requestJson<JsonObject>(
      `/api/tiers/settings/agency/${encodeURIComponent(agencyId)}`,
      requestBody,
      "PUT",
    ),
};

export const SystemAuditsService = {
  getOrganizationActivity: (limit = 50) =>
    request<SystemAudit[]>(
      kernelPath(`/api/system-audits/organization?limit=${encodeURIComponent(limit)}`),
    ),
  getMyActivity: (limit = 50) =>
    request<SystemAudit[]>(
      kernelPath(`/api/system-audits/me?limit=${encodeURIComponent(limit)}`),
    ),
};

type AdministrationRoleResponse = {
  id?: string;
  code?: string;
  name?: string;
  scopeType?: string;
  permissions?: string[];
};

export type CreateEnterpriseRoleInput = {
  code: string;
  name: string;
  permissions: string[];
};

export type UpdateEnterpriseRoleInput = {
  name: string;
  permissions: string[];
};

const SPARE_PERMISSION_CODES = new Set([
  "administration:roles:read",
  "administration:roles:write",
  "administration:permissions:read",
  "administration:assignments:write",
  "organizations:read",
  "organizations:write",
  "third-parties:read",
  "third-parties:write",
  "products:read",
  "products:write",
  "inventory:read",
  "inventory:write",
  "procurement:read",
  "procurement:write",
  "resources:read",
  "resources:write",
  "settings:read",
  "settings:write",
  "hrm:employee:create",
  "hrm:employee:read",
  "hrm:employee:update",
  "hrm:employee:terminate",
  "hrm:employee:suspend",
  "hrm:employee:reactivate",
]);

const toRole = (role: AdministrationRoleResponse): Role => ({
  id: role.id,
  name: role.name,
  description: role.code,
  permissions: (role.permissions || []).map((authority) => ({ authority })),
});

export const EnterpriseRolesService = {
  listPermissions: async () => {
    const permissions = await request<EnterprisePermission[]>(
      kernelPath("/api/administration/permissions"),
    );
    return (permissions || []).filter(
      (permission) =>
        permission.assignable &&
        !permission.system &&
        !permission.deprecated &&
        SPARE_PERMISSION_CODES.has(permission.code),
    );
  },
  create: async (input: CreateEnterpriseRoleInput) => {
    const role = await requestJson<AdministrationRoleResponse>(
      kernelPath("/api/administration/roles"),
      {
        code: input.code,
        name: input.name,
        scopeType: "ORGANIZATION",
        permissions: input.permissions,
      },
    );
    return toRole(role);
  },
  update: async (roleId: string, input: UpdateEnterpriseRoleInput) => {
    await requestJson<AdministrationRoleResponse>(
      kernelPath(`/api/administration/roles/${encodeURIComponent(roleId)}`),
      { name: input.name },
      "PATCH",
    );

    const role = await requestJson<AdministrationRoleResponse>(
      kernelPath(
        `/api/administration/roles/${encodeURIComponent(roleId)}/permissions`,
      ),
      { permissions: input.permissions },
      "PUT",
    );
    return toRole(role);
  },
  delete: (roleId: string) =>
    request<void>(
      kernelPath(`/api/administration/roles/${encodeURIComponent(roleId)}`),
      { method: "DELETE" },
    ),
};
