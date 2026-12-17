import { useCallback, useEffect, useSyncExternalStore } from "react";

const STORAGE_KEY = "portfolio-theme";
const LIGHT_BG = "#F5F1E8";
const DARK_BG = "#171412";

export function applyThemeToDom(theme, isExplicitOverride = true) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = theme;

  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (colorSchemeMeta) {
    colorSchemeMeta.setAttribute("content", isExplicitOverride ? theme : "light dark");
  }

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", theme === "dark" ? DARK_BG : LIGHT_BG);
  }
}

export function getResolvedTheme() {
  if (typeof window === "undefined") return "light";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage read blocks
  }
  const domTheme = document.documentElement.dataset.theme;
  if (domTheme === "light" || domTheme === "dark") return domTheme;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function hasExplicitThemeOverride() {
  if (typeof window === "undefined") return false;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark";
  } catch {
    return false;
  }
}

function subscribeTheme(onStoreChange) {
  if (typeof window === "undefined") return () => {};

  const onStorage = (e) => {
    if (e.key === STORAGE_KEY) {
      applyThemeToDom(getResolvedTheme(), Boolean(e.newValue));
      onStoreChange();
    }
  };

  const mql = window.matchMedia?.("(prefers-color-scheme: dark)");
  const onMediaChange = (e) => {
    if (hasExplicitThemeOverride()) return;
    applyThemeToDom(e.matches ? "dark" : "light", false);
    onStoreChange();
  };

  const onCustomTheme = () => {
    onStoreChange();
  };

  window.addEventListener("storage", onStorage);
  window.addEventListener("portfolio-theme-change", onCustomTheme);
  mql?.addEventListener?.("change", onMediaChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("portfolio-theme-change", onCustomTheme);
    mql?.removeEventListener?.("change", onMediaChange);
  };
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, getResolvedTheme, () => "light");

  useEffect(() => {
    applyThemeToDom(getResolvedTheme(), hasExplicitThemeOverride());
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const current = getResolvedTheme();
    const next = current === "dark" ? "light" : "dark";
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write blocks
    }
    applyThemeToDom(next, true);
    window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: next }));
    return next;
  }, []);

  return { theme, toggleTheme };
}
