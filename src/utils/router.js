import { createContext, createElement, useCallback, useContext, useEffect, useState } from "react";

export function normalizePath(rawPath = "/") {
  const clean = (rawPath || "/").split("?")[0].split("#")[0] || "/";
  if (clean === "/" || clean === "/index.html") return "/";
  if (clean.startsWith("/work/schoolos-ai")) return "/work/schoolos-ai/";
  if (clean.startsWith("/work/buildcalcs")) return "/work/buildcalcs/";
  if (clean.startsWith("/work/skybizz")) return "/work/skybizz/";
  if (clean === "/notes" || clean === "/notes/") return "/notes/";
  if (clean.startsWith("/notes/how-tests-keep-48-calculators-honest")) {
    return "/notes/how-tests-keep-48-calculators-honest/";
  }
  if (clean.startsWith("/notes/keeping-every-schools-data-separate")) {
    return "/notes/keeping-every-schools-data-separate/";
  }
  return clean.endsWith("/") ? clean : `${clean}/`;
}

const RouterContext = createContext({
  path: "/",
  navigate: () => {},
});

export function RouterProvider({ initialPath = "/", children }) {
  const [path, setPath] = useState(() => {
    if (typeof window === "undefined") {
      return normalizePath(initialPath);
    }
    return normalizePath(window.location.pathname);
  });

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((href) => {
    if (typeof window === "undefined") return;
    if (!href) return;

    // External or static document links (e.g. /resume.html or PDF) use native navigation
    if (
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.endsWith(".pdf") ||
      href.endsWith(".html")
    ) {
      window.location.href = href;
      return;
    }

    const url = new URL(href, window.location.origin);
    const nextPath = normalizePath(url.pathname);
    const hash = url.hash;
    const currentPath = normalizePath(window.location.pathname);

    if (nextPath === currentPath) {
      if (hash) {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          window.history.replaceState(null, "", `${nextPath}${hash}`);
        }
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    window.history.pushState(null, "", `${nextPath}${hash}`);
    setPath(nextPath);

    requestAnimationFrame(() => {
      if (hash) {
        setTimeout(() => {
          const target = document.querySelector(hash);
          if (target) {
            target.scrollIntoView({ behavior: "auto" });
          } else {
            window.scrollTo(0, 0);
          }
        }, 30);
      } else {
        window.scrollTo(0, 0);
      }
    });
  }, []);

  return createElement(RouterContext.Provider, { value: { path, navigate } }, children);
}

export function useRouter() {
  return useContext(RouterContext);
}
