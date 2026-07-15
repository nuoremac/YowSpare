import { prefixPath, proxyKernelBffRequest } from "@/lib/server/kernelBffProxy";

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

const resolveCorePath = (path: string[]) => {
  if (path[0] === "actuator") {
    return prefixPath("", path);
  }
  return prefixPath("/api", path);
};

const handler = async (request: Request, context: RouteContext) => {
  const { path } = await context.params;
  return proxyKernelBffRequest(request, path, {
    destinationEnv: "CORE_API_DEST",
    errorCode: "KERNEL_CORE_PROXY_ERROR",
    resolveUpstreamPath: resolveCorePath,
  });
};

export const dynamic = "force-dynamic";

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
