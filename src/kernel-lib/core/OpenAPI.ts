/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiRequestOptions } from './ApiRequestOptions';

type Resolver<T> = (options: ApiRequestOptions) => Promise<T>;
type Headers = Record<string, string>;

export type OpenAPIConfig = {
    BASE: string;
    VERSION: string;
    WITH_CREDENTIALS: boolean;
    CREDENTIALS: 'include' | 'omit' | 'same-origin';
    TOKEN?: string | Resolver<string> | undefined;
    USERNAME?: string | Resolver<string> | undefined;
    PASSWORD?: string | Resolver<string> | undefined;
    HEADERS?: Headers | Resolver<Headers> | undefined;
    ENCODE_PATH?: ((path: string) => string) | undefined;
};

const normalizeBasePath = (value?: string): string => {
    const raw = (value || '').trim();
    if (!raw || raw === '/') return '';
    const withLeadingSlash = raw.startsWith('/') ? raw : `/${raw}`;
    return withLeadingSlash.replace(/\/+$/, '');
};

const resolveKernelProxyBase = (): string => {
    const configuredBase = normalizeBasePath(process.env.NEXT_PUBLIC_KERNEL_PROXY_BASE || '/api/kernel');
    const appBasePath = normalizeBasePath(process.env.NEXT_PUBLIC_APP_BASE_PATH);
    if (!appBasePath) return configuredBase;
    if (!configuredBase) return appBasePath;
    if (configuredBase === appBasePath || configuredBase.startsWith(`${appBasePath}/`)) {
        return configuredBase;
    }
    return `${appBasePath}${configuredBase}`;
};

const readBrowserStorage = (key: string): string | undefined => {
    if (typeof window === 'undefined') return undefined;
    return window.localStorage.getItem(key) || undefined;
};

const readPersistedSessionToken = (): string | undefined => {
    const rawSession = readBrowserStorage('yowspare-session');
    if (!rawSession) return undefined;
    try {
        const parsed = JSON.parse(rawSession);
        const token = parsed?.state?.token;
        return typeof token === 'string' && token ? token : undefined;
    } catch {
        return undefined;
    }
};

export const OpenAPI: OpenAPIConfig = {
    BASE: resolveKernelProxyBase(),
    VERSION: '0.1.0-SNAPSHOT',
    WITH_CREDENTIALS: false,
    CREDENTIALS: 'include',
    TOKEN: async () => readBrowserStorage('yowspare.authToken') || readPersistedSessionToken() || '',
    USERNAME: undefined,
    PASSWORD: undefined,
    HEADERS: async () => {
        const headers: Headers = {};
        const tenantId = readBrowserStorage('yowspare.tenantId');
        const organizationId = readBrowserStorage('yowspare.organizationId');
        const agencyId = readBrowserStorage('yowspare.agencyId');
        if (tenantId) headers['X-Tenant-Id'] = tenantId;
        if (organizationId) headers['X-Organization-Id'] = organizationId;
        if (agencyId) headers['X-Agency-Id'] = agencyId;
        return headers;
    },
    ENCODE_PATH: undefined,
};
