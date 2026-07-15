export type Theme = "light" | "dark";

export const THEME_CHANGE_EVENT = "yowspare:theme-change";

const THEME_STORAGE_KEY = "yowspare-theme";
const LEGACY_THEME_STORAGE_KEY = "yowspare:theme";

const isBrowser = (): boolean => typeof window !== "undefined" && typeof document !== "undefined";

const resolveSystemTheme = (): Theme => {
  if (!isBrowser()) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const readStoredTheme = (): Theme | null => {
  if (!isBrowser()) return null;

  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === "dark" || stored === "light") return stored;

  const legacyStored = window.localStorage.getItem(LEGACY_THEME_STORAGE_KEY);
  return legacyStored === "dark" || legacyStored === "light" ? legacyStored : null;
};

const applyThemeToDom = (theme: Theme): void => {
  if (!isBrowser()) return;

  const root = document.documentElement;
  root.classList.remove("theme-light", "theme-dark");
  root.classList.add(theme === "dark" ? "theme-dark" : "theme-light");
  root.classList.toggle("dark", theme === "dark");
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
};

const dispatchThemeChange = (theme: Theme): void => {
  if (!isBrowser()) return;
  window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: { theme } }));
};

export const readThemeFromDom = (): Theme => {
  if (!isBrowser()) return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
};

export const initTheme = (): Theme => {
  const theme = readStoredTheme() ?? resolveSystemTheme();
  applyThemeToDom(theme);
  return theme;
};

export const setTheme = (theme: Theme): void => {
  if (!isBrowser()) return;

  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  window.localStorage.setItem(LEGACY_THEME_STORAGE_KEY, theme);
  applyThemeToDom(theme);
  dispatchThemeChange(theme);
};
