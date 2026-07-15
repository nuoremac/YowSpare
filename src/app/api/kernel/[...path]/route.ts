import {
  buildKernelUrl,
  DEFAULT_KERNEL_BASE_URL,
} from "@/lib/server/kernelUrl";

const KERNEL_PUBLIC_AUTH_PATHS = new Set([
  "api/auth/sign-up",
  "api/auth/signup",
  "api/auth/discover-contexts",
  "api/auth/select-context",
  "api/auth/discover-sign-up-contexts",
]);

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

const getKernelConfiguration = () => {
  const baseUrl = (
    process.env.KERNEL_CORE_DEST ||
    process.env.KERNEL_CORE_API_DEST ||
    DEFAULT_KERNEL_BASE_URL
  ).replace(/\/+$/, "");
  const clientId = process.env.KERNEL_CORE_CLIENT_ID;
  const apiKey = process.env.KERNEL_CORE_API_KEY;

  if (!clientId || !apiKey) {
    throw new Error(
      "KERNEL_CORE_CLIENT_ID and KERNEL_CORE_API_KEY must be configured on the Next.js server.",
    );
  }

  return { apiKey, baseUrl, clientId };
};

const buildHeaders = (request: Request, upstreamPath: string) => {
  const { apiKey, clientId } = getKernelConfiguration();
  const headers = new Headers();
  const forwardedHeaders = [
    "accept",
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

  if (KERNEL_PUBLIC_AUTH_PATHS.has(upstreamPath)) {
    headers.delete("X-Tenant-Id");
  }

  return headers;
};

const handler = async (request: Request, context: RouteContext) => {
  try {
    const { path } = await context.params;
    const upstreamPath = path.join("/");
    const { baseUrl } = getKernelConfiguration();
    const requestUrl = new URL(request.url);
    const upstreamUrl = buildKernelUrl(
      baseUrl,
      `/${upstreamPath}${requestUrl.search}`,
    );
    const method = request.method.toUpperCase();
    const body =
      method === "GET" || method === "HEAD"
        ? undefined
        : await request.arrayBuffer();

    const upstreamResponse = await fetch(upstreamUrl, {
      method,
      headers: buildHeaders(request, upstreamPath),
      body,
    });

    const responseHeaders = new Headers();
    const contentType = upstreamResponse.headers.get("content-type");
    if (contentType) responseHeaders.set("content-type", contentType);

    return new Response(upstreamResponse.body, {
      status: upstreamResponse.status,
      statusText: upstreamResponse.statusText,
      headers: responseHeaders,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        data: null,
        message:
          error instanceof Error ? error.message : "KernelCore proxy failed.",
        errorCode: "KERNEL_PROXY_ERROR",
      },
      { status: 502 },
    );
  }
};

export const dynamic = "force-dynamic";

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
