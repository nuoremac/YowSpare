import {
  buildKernelUrl,
  DEFAULT_KERNEL_BASE_URL,
} from "@/lib/server/kernelUrl";

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

type JsonObject = Record<string, unknown>;

type KernelHeaderOverrides = {
  authorization?: string | null;
  tenantId?: string | null;
  organizationId?: string | null;
  agencyId?: string | null;
};

type KernelEnvelope<T = unknown> = JsonObject & {
  success?: boolean;
  data?: T;
  message?: string;
  errorCode?: string;
};

type LoginOrganization = {
  organizationId?: string;
};

type LoginContext = {
  contextId?: string;
  tenantId?: string;
  organizations?: LoginOrganization[];
};

type DiscoverLoginContextsResponse = {
  selectionToken?: string;
  contexts?: LoginContext[];
};

type ContextualLoginResponse = {
  selectedTenantId?: string | null;
  selectedOrganizationId?: string | null;
};

type LoginSession = JsonObject & {
  accessToken?: string;
  sessionToken?: string;
  sharedSession?: {
    token?: string;
  };
  organizations?: LoginOrganization[];
  id?: string;
  tenantId?: string;
  email?: string;
  actorId?: string;
  authorities?: string[];
  plan?: unknown;
  onboardingStatus?: unknown;
  onboardingStep?: unknown;
  accountType?: unknown;
  businessType?: unknown;
  onboardingPayload?: unknown;
  mfaEnabled?: boolean;
  mfaChannel?: string;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  status?: string;
};

class KernelHttpError extends Error {
  body: unknown;
  status: number;
  statusText: string;

  constructor(response: Response, body: unknown) {
    super(response.statusText || "KernelCore auth request failed.");
    this.name = "KernelHttpError";
    this.body = body;
    this.status = response.status;
    this.statusText = response.statusText;
  }
}

const isJsonObject = (value: unknown): value is JsonObject =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const getKernelConfiguration = () => {
  const baseUrl = (
    process.env.KERNEL_CORE_DEST ||
    process.env.KERNEL_CORE_API_DEST ||
    DEFAULT_KERNEL_BASE_URL
  ).replace(/\/+$/, "");
  const clientId = process.env.KERNEL_CORE_CLIENT_ID;
  const apiKey = process.env.KERNEL_CORE_API_KEY;
  const defaultTenantId = process.env.KERNEL_CORE_DEFAULT_TENANT_ID?.trim();

  if (!clientId || !apiKey) {
    throw new Error(
      "KERNEL_CORE_CLIENT_ID and KERNEL_CORE_API_KEY must be configured on the Next.js server.",
    );
  }

  return { apiKey, baseUrl, clientId, defaultTenantId };
};

const buildKernelHeaders = (
  request: Request,
  overrides: KernelHeaderOverrides = {},
) => {
  const { apiKey, clientId } = getKernelConfiguration();
  const headers = new Headers();
  const forwardedHeaders = [
    "accept",
    "accept-language",
    "authorization",
    "content-type",
    "x-agency-id",
    "x-organization-id",
    "x-request-id",
    "x-tenant-id",
  ];

  forwardedHeaders.forEach((name) => {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  });

  headers.set("X-Client-Id", clientId);
  headers.set("X-Api-Key", apiKey);

  const authorization =
    overrides.authorization ?? request.headers.get("authorization");
  const tenantId = overrides.tenantId ?? request.headers.get("x-tenant-id");
  const organizationId =
    overrides.organizationId ?? request.headers.get("x-organization-id");
  const agencyId = overrides.agencyId ?? request.headers.get("x-agency-id");

  if (authorization) headers.set("Authorization", authorization);
  if (tenantId) headers.set("X-Tenant-Id", tenantId);
  if (organizationId) headers.set("X-Organization-Id", organizationId);
  if (agencyId) headers.set("X-Agency-Id", agencyId);

  return headers;
};

const parseJsonBody = async (request: Request): Promise<JsonObject> => {
  const text = await request.text();
  if (!text.trim()) return {};
  const parsed = JSON.parse(text);
  return isJsonObject(parsed) ? parsed : {};
};

const readResponseBody = async (response: Response) => {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.toLowerCase().includes("application/json")) {
    return response.json().catch(() => null);
  }
  return response.text().catch(() => "");
};

const callKernelJson = async <T,>(
  request: Request,
  path: string,
  body?: unknown,
  overrides: KernelHeaderOverrides = {},
  method = "POST",
): Promise<{ payload: KernelEnvelope<T>; status: number }> => {
  const { baseUrl } = getKernelConfiguration();
  const headers = buildKernelHeaders(request, overrides);
  headers.set("Accept", "application/json");
  if (body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(buildKernelUrl(baseUrl, path), {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
    redirect: "manual",
  });
  const rawPayload = await readResponseBody(response);

  if (!response.ok) {
    throw new KernelHttpError(response, rawPayload);
  }

  const payload = isJsonObject(rawPayload)
    ? (rawPayload as KernelEnvelope<T>)
    : ({ success: true, data: rawPayload as T } satisfies KernelEnvelope<T>);

  return { payload, status: response.status };
};

const tokenFromSession = (session: LoginSession) =>
  session.accessToken || session.sessionToken || session.sharedSession?.token;

const organizationIdFromSession = (session: LoginSession) => {
  const organization = Array.isArray(session.organizations)
    ? session.organizations[0]
    : undefined;
  return organization?.organizationId;
};

const toLegacyUser = (
  session: LoginSession,
  context?: Pick<ContextualLoginResponse, "selectedTenantId" | "selectedOrganizationId">,
) => ({
  id: session.id,
  tenantId: context?.selectedTenantId || session.tenantId,
  organizationId:
    context?.selectedOrganizationId || organizationIdFromSession(session),
  email: session.email,
  businessActorId: session.actorId,
  roles: session.authorities || [],
  plan: session.plan,
  onboardingStatus: session.onboardingStatus,
  onboardingStep: session.onboardingStep,
  accountType: session.accountType,
  businessType: session.businessType,
  onboardingPayload: session.onboardingPayload,
  mfaEnabled: session.mfaEnabled,
  mfaChannel: session.mfaChannel,
  emailVerified: session.emailVerified,
  phoneVerified: session.phoneVerified,
  active: session.status === "ACTIVE",
});

const toLegacyAuthPayload = (
  session: LoginSession,
  context?: Pick<ContextualLoginResponse, "selectedTenantId" | "selectedOrganizationId">,
) => ({
  token: tokenFromSession(session),
  user: toLegacyUser(session, context),
});

const firstLoginContext = (data: DiscoverLoginContextsResponse) => {
  const context = data.contexts?.[0];
  if (!context?.contextId || !context.tenantId) return null;
  return {
    contextId: context.contextId,
    tenantId: context.tenantId,
    organizationId: context.organizations?.[0]?.organizationId,
  };
};

const isMfaRequiredPayload = (value: unknown): value is JsonObject =>
  isJsonObject(value) &&
  value.nextStep === "CONFIRM_MFA" &&
  typeof value.mfaToken === "string";

const handleSignup = async (request: Request) => {
  const body = await parseJsonBody(request);
  const email = typeof body.email === "string" ? body.email : "";
  const company = typeof body.company === "string" ? body.company : undefined;
  const signUpSelectionToken =
    typeof body.signUpSelectionToken === "string" && body.signUpSelectionToken.trim()
      ? body.signUpSelectionToken.trim()
      : undefined;
  const contextId =
    typeof body.contextId === "string" && body.contextId.trim()
      ? body.contextId.trim()
      : undefined;

  if (Boolean(signUpSelectionToken) !== Boolean(contextId)) {
    return Response.json(
      {
        success: false,
        data: null,
        message: "signUpSelectionToken and contextId must be provided together.",
        errorCode: "SIGNUP_CONTEXT_INCOMPLETE",
      },
      { status: 400 },
    );
  }

  const { defaultTenantId } = getKernelConfiguration();
  const usesDiscoveredContext = Boolean(signUpSelectionToken && contextId);
  if (!usesDiscoveredContext && !defaultTenantId) {
    return Response.json(
      {
        success: false,
        data: null,
        message:
          "KERNEL_CORE_DEFAULT_TENANT_ID must be configured for first-account signup.",
        errorCode: "KERNEL_TENANT_CONFIG_ERROR",
      },
      { status: 502 },
    );
  }

  const signupContext = usesDiscoveredContext
    ? { signUpSelectionToken, contextId }
    : { tenantId: defaultTenantId };
  const response = await callKernelJson<LoginSession>(
    request,
    "/api/auth/sign-up",
    {
      ...signupContext,
      firstName: String(body.firstName || ""),
      lastName: String(body.lastName || ""),
      username: email,
      email,
      password: typeof body.password === "string" ? body.password : undefined,
      accountType: "BUSINESS",
      businessType: "FREELANCE",
      onboardingData: company ? { businessName: company } : undefined,
    },
    { tenantId: usesDiscoveredContext ? null : defaultTenantId },
  );
  const session = isJsonObject(response.payload.data)
    ? (response.payload.data as LoginSession)
    : {};

  return Response.json(
    {
      ...response.payload,
      data: toLegacyAuthPayload(session),
    },
    { status: 201 },
  );
};

const handleLogin = async (request: Request) => {
  const body = await parseJsonBody(request);
  const principal =
    typeof body.principal === "string"
      ? body.principal
      : typeof body.email === "string"
        ? body.email
        : "";
  const password = typeof body.password === "string" ? body.password : "";

  const discover = await callKernelJson<DiscoverLoginContextsResponse>(
    request,
    "/api/auth/discover-contexts",
    {
      principal,
      password,
    },
  );
  const discoverData = isJsonObject(discover.payload.data)
    ? (discover.payload.data as DiscoverLoginContextsResponse)
    : {};
  const selectedContext = firstLoginContext(discoverData);
  if (!discoverData.selectionToken || !selectedContext) {
    return Response.json(
      {
        success: false,
        data: null,
        message: "No login context is available for this account.",
        errorCode: "LOGIN_CONTEXT_REQUIRED",
      },
      { status: 401 },
    );
  }

  const login = await callKernelJson<LoginSession | JsonObject>(
    request,
    "/api/auth/login",
    {
      principal,
      password,
    },
    {
      tenantId: selectedContext.tenantId,
      organizationId: selectedContext.organizationId,
    },
  );

  if (isMfaRequiredPayload(login.payload.data)) {
    return Response.json(
      {
        ...login.payload,
        data: {
          ...login.payload.data,
          tenantId: selectedContext.tenantId,
          organizationId: selectedContext.organizationId,
        },
      },
      { status: 202 },
    );
  }

  const session = isJsonObject(login.payload.data)
    ? (login.payload.data as LoginSession)
    : {};
  const loginContext = {
    selectedTenantId: selectedContext.tenantId,
    selectedOrganizationId: selectedContext.organizationId,
  };

  return Response.json(
    {
      ...login.payload,
      data: toLegacyAuthPayload(session, loginContext),
    },
    { status: login.status },
  );
};

const handleConfirmLoginMfa = async (request: Request) => {
  const body = await parseJsonBody(request);
  const mfaToken = typeof body.mfaToken === "string" ? body.mfaToken : "";
  const code = typeof body.code === "string" ? body.code : "";
  const tenantId = typeof body.tenantId === "string" ? body.tenantId : null;
  const organizationId =
    typeof body.organizationId === "string" ? body.organizationId : null;

  const response = await callKernelJson<LoginSession>(
    request,
    "/api/auth/login/mfa/confirm",
    {
      mfaToken,
      code,
    },
    { tenantId, organizationId },
  );
  const session = isJsonObject(response.payload.data)
    ? (response.payload.data as LoginSession)
    : {};

  return Response.json(
    {
      ...response.payload,
      data: toLegacyAuthPayload(session, {
        selectedTenantId: tenantId || session.tenantId,
        selectedOrganizationId: organizationId || organizationIdFromSession(session),
      }),
    },
    { status: response.status },
  );
};

const handleEnableMfa = async (request: Request) => {
  const body = await parseJsonBody(request);
  const channel = typeof body.channel === "string" ? body.channel : "EMAIL";
  const response = await callKernelJson(request, "/api/auth/mfa/enable", {
    channel,
  });
  return Response.json(response.payload, { status: response.status });
};

const handleConfirmMfa = async (request: Request) => {
  const body = await parseJsonBody(request);
  const challengeToken =
    typeof body.challengeToken === "string" ? body.challengeToken : "";
  const code = typeof body.code === "string" ? body.code : "";
  const response = await callKernelJson(request, "/api/auth/mfa/confirm", {
    challengeToken,
    code,
  });
  return Response.json(response.payload, { status: response.status });
};

const proxyAuthRequest = async (request: Request, pathSegments: string[]) => {
  const { baseUrl } = getKernelConfiguration();
  const requestUrl = new URL(request.url);
  const upstreamPath = pathSegments.map(encodeURIComponent).join("/");
  const upstreamUrl = buildKernelUrl(
    baseUrl,
    `/api/auth/${upstreamPath}${requestUrl.search}`,
  );
  const method = request.method.toUpperCase();
  const body =
    method === "GET" || method === "HEAD"
      ? undefined
      : await request.arrayBuffer();
  const upstreamResponse = await fetch(upstreamUrl, {
    method,
    headers: buildKernelHeaders(request),
    body,
    cache: "no-store",
    redirect: "manual",
  });
  const responseHeaders = new Headers();
  const contentType = upstreamResponse.headers.get("content-type");
  const contentDisposition = upstreamResponse.headers.get("content-disposition");
  if (contentType) responseHeaders.set("content-type", contentType);
  if (contentDisposition) {
    responseHeaders.set("content-disposition", contentDisposition);
  }

  return new Response(upstreamResponse.body, {
    status: upstreamResponse.status,
    statusText: upstreamResponse.statusText,
    headers: responseHeaders,
  });
};

const handleKernelError = (error: unknown) => {
  const status =
    error instanceof KernelHttpError
      ? error.status
      : typeof error === "object" &&
          error !== null &&
          "status" in error &&
          typeof (error as { status?: unknown }).status === "number"
        ? (error as { status: number }).status
        : undefined;
  const body =
    error instanceof KernelHttpError
      ? error.body
      : typeof error === "object" && error !== null && "body" in error
        ? (error as { body?: unknown }).body
        : undefined;
  const message =
    error instanceof Error ? error.message : "KernelCore auth request failed.";

  if (status) {
    return Response.json(
      body || {
        success: false,
        data: null,
        message:
          status === 401
            ? "KernelCore rejected the configured client credentials. Check KERNEL_CORE_CLIENT_ID and KERNEL_CORE_API_KEY for the deployed API."
            : message,
        errorCode:
          status === 401 ? "KERNEL_CLIENT_UNAUTHORIZED" : "KERNEL_API_ERROR",
      },
      { status },
    );
  }

  return Response.json(
    {
      success: false,
      data: null,
      message,
      errorCode: "KERNEL_AUTH_PROXY_ERROR",
    },
    { status: 502 },
  );
};

const handler = async (request: Request, context: RouteContext) => {
  try {
    const { path } = await context.params;
    const authPath = path.join("/");

    if (request.method === "POST" && ["signup", "sign-up"].includes(authPath)) {
      return await handleSignup(request);
    }

    if (request.method === "POST" && authPath === "login") {
      return await handleLogin(request);
    }

    if (request.method === "POST" && authPath === "login/mfa/confirm") {
      return await handleConfirmLoginMfa(request);
    }

    if (request.method === "POST" && authPath === "mfa/enable") {
      return await handleEnableMfa(request);
    }

    if (request.method === "POST" && authPath === "mfa/confirm") {
      return await handleConfirmMfa(request);
    }

    return await proxyAuthRequest(request, path);
  } catch (error) {
    return handleKernelError(error);
  }
};

export const dynamic = "force-dynamic";

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
