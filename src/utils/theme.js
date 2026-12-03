import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "portfolio-theme";
const LIGHT_BG = "#F6F4EF";
const DARK_BG = "#0E0E0C";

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

export function useTheme() {
  // Start at "light" to match SSR prerendered HTML without hydration mismatch;
  // CSS variables already reflect data-theme before first paint.
  const [theme, setThemeState] = useState("light");

  useEffect(() => {
    const current = getResolvedTheme();
    setThemeState(current);
    let hasOverride = false;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      hasOverride = saved === "light" || saved === "dark";
    } catch {
      hasOverride = false;
    }
    applyThemeToDom(current, hasOverride);

    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        const next = getResolvedTheme();
        setThemeState(next);
        applyThemeToDom(next, Boolean(e.newValue));
      }
    };

    const mql = window.matchMedia?.("(prefers-color-scheme: dark)");
    const onMediaChange = (e) => {
      try {
        if (window.localStorage.getItem(STORAGE_KEY)) return;
      } catch {
        // Ignore
      }
      const next = e.matches ? "dark" : "light";
      setThemeState(next);
      applyThemeToDom(next, false);
    };

    const onCustomTheme = (e) => {
      if (e.detail === "light" || e.detail === "dark") {
        setThemeState(e.detail);
      }
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener("portfolio-theme-change", onCustomTheme);
    mql?.addEventListener?.("change", onMediaChange);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("portfolio-theme-change", onCustomTheme);
      mql?.removeEventListener?.("change", onMediaChange);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const current = getResolvedTheme();
    const next = current === "dark" ? "light" : "dark";
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write blocks
    }
    applyThemeToDom(next, true);
    setThemeState(next);
    window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: next }));
    return next;
  }, []);

  return { theme, toggleTheme };
}
