const AUTH_TOKEN_KEY = "yowspare.authToken";
const REFRESH_TOKEN_KEY = "yowspare.refreshToken";
const ACCESS_TOKEN_EXPIRES_AT_KEY = "yowspare.accessTokenExpiresAt";
const TENANT_ID_KEY = "yowspare.tenantId";
const ORGANIZATION_ID_KEY = "yowspare.organizationId";
const AGENCY_ID_KEY = "yowspare.agencyId";

const canUseStorage = () => typeof window !== "undefined";

const setStorageValue = (key: string, value: string | null) => {
  if (!canUseStorage()) return;
  if (value) {
    window.localStorage.setItem(key, value);
  } else {
    window.localStorage.removeItem(key);
  }
};

const getStorageValue = (key: string) =>
  canUseStorage() ? window.localStorage.getItem(key) : null;

export const setAuthToken = (token: string | null) =>
  setStorageValue(AUTH_TOKEN_KEY, token);

export const getAuthToken = () => getStorageValue(AUTH_TOKEN_KEY);

export const setRefreshToken = (token: string | null) =>
  setStorageValue(REFRESH_TOKEN_KEY, token);

export const getRefreshToken = () => getStorageValue(REFRESH_TOKEN_KEY);

export const setAccessTokenExpiresAt = (value: string | null) =>
  setStorageValue(ACCESS_TOKEN_EXPIRES_AT_KEY, value);

export const getAccessTokenExpiresAt = () =>
  getStorageValue(ACCESS_TOKEN_EXPIRES_AT_KEY);

export const clearAuthTokens = () => {
  setAuthToken(null);
  setRefreshToken(null);
  setAccessTokenExpiresAt(null);
};

export const setTenantId = (tenantId: string | null) =>
  setStorageValue(TENANT_ID_KEY, tenantId);

export const getTenantId = () => getStorageValue(TENANT_ID_KEY);

export const setOrganizationId = (organizationId: string | null) =>
  setStorageValue(ORGANIZATION_ID_KEY, organizationId);

export const getOrganizationId = () => getStorageValue(ORGANIZATION_ID_KEY);

export const setAgencyId = (agencyId: string | null) =>
  setStorageValue(AGENCY_ID_KEY, agencyId);

export const getAgencyId = () => getStorageValue(AGENCY_ID_KEY);

export const getDefaultHeaders = () => {
  const headers: Record<string, string> = {};
  const token = getAuthToken();
  const tenantId = getTenantId();
  const organizationId = getOrganizationId();
  const agencyId = getAgencyId();

  if (token) headers.Authorization = `Bearer ${token}`;
  if (tenantId) headers["X-Tenant-Id"] = tenantId;
  if (organizationId) headers["X-Organization-Id"] = organizationId;
  if (agencyId) headers["X-Agency-Id"] = agencyId;

  return headers;
};
