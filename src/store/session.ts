import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthenticationService, type AuthPayload, type Organization, type User } from "@/lib";
import {
  clearAuthTokens,
  getAuthToken,
  getRefreshToken,
  setAccessTokenExpiresAt,
  setAgencyId,
  setAuthToken,
  setOrganizationId,
  setRefreshToken,
  setTenantId,
} from "@/lib/api";

type SessionState = {
  tenant: Organization | null;
  user: User | null;
  roles: string[];
  activeAgencyId: string | null;
  token: string | null;
  refreshToken: string | null;
  accessTokenExpiresAt: string | null;
  currency: string;
  setTenant: (t: Organization | null) => void;
  setUser: (u: User | null) => void;
  setRoles: (roles: string[]) => void;
  setActiveAgencyId: (id: string | null) => void;
  setToken: (token: string | null) => void;
  setAuthSession: (session: AuthPayload) => void;
  setCurrency: (currency: string) => void;
  logout: () => Promise<void>;
};

const clearSessionContext = () => {
  clearAuthTokens();
  setTenantId(null);
  setOrganizationId(null);
  setAgencyId(null);
};

export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      tenant: null,
      user: null,
      roles: [],
      activeAgencyId: null,
      token: null,
      refreshToken: null,
      accessTokenExpiresAt: null,
      currency: "USD",
      setTenant: (tenant) => set({ tenant }),
      setUser: (user) => set({ user }),
      setRoles: (roles) => set({ roles }),
      setActiveAgencyId: (activeAgencyId) => set({ activeAgencyId }),
      setToken: (token) => {
        setAuthToken(token);
        set({ token });
      },
      setAuthSession: (session) => {
        const expiresAt = session.expiresInSeconds
          ? new Date(Date.now() + session.expiresInSeconds * 1000).toISOString()
          : null;
        setAuthToken(session.token || null);
        setRefreshToken(session.refreshToken || null);
        setAccessTokenExpiresAt(expiresAt);
        set({
          token: session.token || null,
          refreshToken: session.refreshToken || null,
          accessTokenExpiresAt: expiresAt,
        });
      },
      setCurrency: (currency) => set({ currency }),
      logout: async () => {
        const accessToken = getAuthToken();
        const currentRefreshToken = getRefreshToken();
        try {
          if (accessToken || currentRefreshToken) {
            await AuthenticationService.logout(currentRefreshToken);
          }
        } catch {
          // Local cleanup must still happen if the session is already expired or the network is unavailable.
        } finally {
          clearSessionContext();
          set({
            tenant: null,
            user: null,
            roles: [],
            activeAgencyId: null,
            token: null,
            refreshToken: null,
            accessTokenExpiresAt: null,
            currency: "USD",
          });
        }
      },
    }),
    {
      name: "yowspare-session",
      partialize: (s) => ({
        tenant: s.tenant,
        user: s.user,
        roles: s.roles,
        activeAgencyId: s.activeAgencyId,
        token: s.token,
        refreshToken: s.refreshToken,
        accessTokenExpiresAt: s.accessTokenExpiresAt,
        currency: s.currency,
      }),
    }
  )
);
