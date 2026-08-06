const DEFAULT_LOCAL_TENANT_ID = "11111111-1111-1111-1111-111111111111";

export const getKernelFallbackTenantId = () =>
  process.env.KERNEL_CORE_CLIENT_TENANT_ID?.trim() ||
  process.env.KERNEL_CORE_DEFAULT_TENANT_ID?.trim() ||
  DEFAULT_LOCAL_TENANT_ID;
