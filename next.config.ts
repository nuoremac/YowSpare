import withPWA from "@ducanh2912/next-pwa";

const normalizeBasePath = (value?: string) => {
  const raw = (value || "").trim();
  if (!raw || raw === "/") return "";
  const withLeading = raw.startsWith("/") ? raw : `/${raw}`;
  return withLeading.replace(/\/+$/, "");
};

const appBasePath = normalizeBasePath(process.env.NEXT_PUBLIC_APP_BASE_PATH);
const integrationMode = process.env.NEXT_PUBLIC_INTEGRATION_MODE === "true";
const nextConfig = {
  reactStrictMode: true,
  output: "standalone" as const,
  ...(appBasePath ? { basePath: appBasePath } : {}),
};

export default withPWA({
  dest: "public",
  register: true,
  disable: process.env.NODE_ENV === "development" || integrationMode,

  // keep default caching + add yours
  extendDefaultRuntimeCaching: true,

  //  put runtimeCaching here
  workboxOptions: {
    runtimeCaching: [
      {
        // Cache Next.js pages + assets (good default)
        urlPattern: ({ request }) =>
          request.destination === "document" ||
          request.destination === "script" ||
          request.destination === "style",
        handler: "NetworkFirst",
        options: {
          cacheName: "pages-assets",
          expiration: { maxEntries: 100, maxAgeSeconds: 24 * 60 * 60 },
        },
      },
      {
        // Cache images
        urlPattern: ({ request }) => request.destination === "image",
        handler: "CacheFirst",
        options: {
          cacheName: "images",
          expiration: { maxEntries: 200, maxAgeSeconds: 7 * 24 * 60 * 60 },
        },
      },
      {
        // Keep successful API reads available during short outages.
        urlPattern: /\/api\/.*$/,
        handler: "NetworkFirst",
        options: {
          cacheName: "api-runtime",
          networkTimeoutSeconds: 4,
          cacheableResponse: { statuses: [0, 200] },
          expiration: { maxEntries: 300, maxAgeSeconds: 7 * 24 * 60 * 60 },
        },
      },
    ],
  },
})(nextConfig);
