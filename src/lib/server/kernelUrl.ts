export const DEFAULT_KERNEL_BASE_URL =
  "https://kernel-core.yowyob.com/kernel-api";

export const buildKernelUrl = (baseUrl: string, path: string) => {
  const normalizedBaseUrl = `${baseUrl.replace(/\/+$/, "")}/`;
  return new URL(path.replace(/^\/+/, ""), normalizedBaseUrl);
};
