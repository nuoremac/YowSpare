const normalizeBasePath = (value?: string) => {
  const raw = (value || "").trim();
  if (!raw || raw === "/") return "";
  const withLeadingSlash = raw.startsWith("/") ? raw : `/${raw}`;
  return withLeadingSlash.replace(/\/+$/, "");
};

export const appBasePath = normalizeBasePath(process.env.NEXT_PUBLIC_APP_BASE_PATH);

export const withAppBasePath = (path: string) => {
  if (!appBasePath) return path;
  if (!path || path === "/") return appBasePath || "/";
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (normalizedPath === appBasePath || normalizedPath.startsWith(`${appBasePath}/`)) {
    return normalizedPath;
  }
  return `${appBasePath}${normalizedPath}`;
};
