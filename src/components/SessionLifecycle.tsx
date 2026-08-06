"use client";

import { useEffect } from "react";

import { AuthenticationService } from "@/lib";
import { useSession } from "@/store/session";

const tokenExpiry = (token: string) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1])) as { exp?: number };
    return payload.exp ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
};

export function SessionLifecycle() {
  const { accessTokenExpiresAt, refreshToken, setAuthSession, token } = useSession();

  useEffect(() => {
    if (!token || !refreshToken) return;

    const configuredExpiry = accessTokenExpiresAt
      ? Date.parse(accessTokenExpiresAt)
      : Number.NaN;
    const expiresAt =
      (Number.isFinite(configuredExpiry) ? configuredExpiry : null) ||
      tokenExpiry(token) ||
      Date.now() + 12 * 60 * 1000;
    const delay = Math.max(5_000, expiresAt - Date.now() - 60_000);

    const timer = window.setTimeout(async () => {
      try {
        const refreshed = await AuthenticationService.refresh(refreshToken);
        if (!refreshed.accessToken) return;
        setAuthSession({
          token: refreshed.accessToken,
          refreshToken: refreshed.refreshToken || refreshToken,
          expiresInSeconds: refreshed.accessExpiresInSeconds,
          refreshExpiresInSeconds: refreshed.refreshExpiresInSeconds,
          refreshExpiresAt: refreshed.refreshExpiresAt,
        });
      } catch {
        // A temporary network failure should not erase an otherwise recoverable offline session.
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [accessTokenExpiresAt, refreshToken, setAuthSession, token]);

  return null;
}
