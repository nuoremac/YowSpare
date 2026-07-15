import { NextResponse } from "next/server";
import {
  buildKernelUrl,
  DEFAULT_KERNEL_BASE_URL,
} from "@/lib/server/kernelUrl";

const DEFAULT_LOCAL_TENANT_ID = "11111111-1111-1111-1111-111111111111";

const normalizeBaseUrl = (value?: string | null) =>
  (value || DEFAULT_KERNEL_BASE_URL).replace(/\/+$/, "");

const normalizePath = (value: string) => {
  const trimmed = value.replace(/^\/+/, "");
  return trimmed ? `/${trimmed}` : "";
};

export type KernelBffProxyOptions = {
  destinationEnv?: string;
  errorCode?: string;
  resolveUpstreamPath?: (pathSegments: string[]) => string;
};

const getKernelConfiguration = (destinationEnv?: string) => {
  const baseUrl = normalizeBaseUrl(
    (destinationEnv ? process.env[destinationEnv] : undefined) ||
      process.env.KERNEL_CORE_DEST ||
      process.env.KERNEL_CORE_API_DEST,
  );
  const clientId = process.env.KERNEL_CORE_CLIENT_ID;
  const apiKey = process.env.KERNEL_CORE_API_KEY;
  const tenantId =
    process.env.KERNEL_CORE_DEFAULT_TENANT_ID || DEFAULT_LOCAL_TENANT_ID;

  if (!clientId || !apiKey) {
    throw new Error(
      "KERNEL_CORE_CLIENT_ID and KERNEL_CORE_API_KEY must be configured on the Next.js server.",
    );
  }

  return { apiKey, baseUrl, clientId, tenantId };
};

const buildUpstreamHeaders = (
  request: Request,
  clientId: string,
  apiKey: string,
  defaultTenantId: string,
) => {
  const headers = new Headers();
  const forwardedHeaders = [
    "accept",
    "accept-language",
    "authorization",
    "cache-control",
    "content-type",
    "if-match",
    "if-none-match",
    "range",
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
  if (!headers.has("X-Tenant-Id")) {
    headers.set("X-Tenant-Id", defaultTenantId);
  }

  return headers;
};

const getRequestBody = async (request: Request) => {
  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD") return undefined;

  const body = await request.arrayBuffer();
  return body.byteLength > 0 ? body : undefined;
};

const buildResponseHeaders = (upstreamResponse: Response) => {
  const responseHeaders = new Headers();
  [
    "cache-control",
    "content-disposition",
    "content-language",
    "content-type",
    "etag",
    "last-modified",
    "location",
  ].forEach((name) => {
    const value = upstreamResponse.headers.get(name);
    if (value) responseHeaders.set(name, value);
  });
  return responseHeaders;
};

export const proxyKernelBffRequest = async (
  request: Request,
  pathSegments: string[],
  options: KernelBffProxyOptions = {},
) => {
  try {
    const config = getKernelConfiguration(options.destinationEnv);
    const requestUrl = new URL(request.url);
    const upstreamPath =
      options.resolveUpstreamPath?.(pathSegments) ||
      normalizePath(pathSegments.map(encodeURIComponent).join("/"));
    const upstreamUrl = buildKernelUrl(
      config.baseUrl,
      `${upstreamPath}${requestUrl.search}`,
    );
    const upstreamResponse = await fetch(upstreamUrl, {
      method: request.method,
      headers: buildUpstreamHeaders(
        request,
        config.clientId,
        config.apiKey,
        config.tenantId,
      ),
      body: await getRequestBody(request),
      cache: "no-store",
      redirect: "manual",
    });

    return new NextResponse(upstreamResponse.body, {
      status: upstreamResponse.status,
      statusText: upstreamResponse.statusText,
      headers: buildResponseHeaders(upstreamResponse),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        data: null,
        message:
          error instanceof Error ? error.message : "KernelCore proxy failed.",
        errorCode: options.errorCode || "KERNEL_BFF_PROXY_ERROR",
      },
      { status: 502 },
    );
  }
};

export const prefixPath = (prefix: string, pathSegments: string[]) => {
  const normalizedPrefix = normalizePath(prefix);
  const encodedPath = pathSegments.map(encodeURIComponent).join("/");
  return normalizePath(
    [normalizedPrefix.replace(/^\/+|\/+$/g, ""), encodedPath]
      .filter(Boolean)
      .join("/"),
  );
};
