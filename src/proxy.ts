import { NextResponse, type NextRequest } from "next/server";
import { getKernelFallbackTenantId } from "@/lib/server/kernelTenant";

export function proxy(request: NextRequest) {
  const clientId = process.env.KERNEL_CORE_CLIENT_ID;
  const apiKey = process.env.KERNEL_CORE_API_KEY;

  if (!clientId || !apiKey) {
    return NextResponse.json(
      {
        success: false,
        data: null,
        message:
          "KERNEL_CORE_CLIENT_ID and KERNEL_CORE_API_KEY must be configured on the Next.js server.",
        errorCode: "KERNEL_PROXY_CONFIG_ERROR",
      },
      { status: 502 },
    );
  }

  const headers = new Headers(request.headers);
  headers.set("X-Client-Id", clientId);
  headers.set("X-Api-Key", apiKey);
  if (!headers.has("X-Tenant-Id")) {
    headers.set("X-Tenant-Id", getKernelFallbackTenantId());
  }

  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: [
    "/api/core/:path*",
    "/api/stock/:path*",
    "/api/spare/:path*",
    "/api/billing/:path*",
    "/api/accounting/:path*",
  ],
};
