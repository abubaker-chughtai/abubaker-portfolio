import { Moon, Search, Sun } from "lucide-react";
import { profile } from "../data/profile.js";
import { useRouter } from "../utils/router.js";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Notes", href: "/notes/" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Resume", href: "/resume.html", staticDoc: true },
];

export default function Navbar({ theme, onToggleTheme, onOpenCommandMenu }) {
  const { path, navigate } = useRouter();
  const isHome = path === "/";

  const handleLinkClick = (e, href, staticDoc) => {
    if (staticDoc) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };

  const contactHref = isHome ? "/#contact" : "#contact";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-paper)]/92 backdrop-blur-sm">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="nb-container flex min-h-[3.75rem] items-center justify-between gap-2 py-1.5">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, "/", false)}
          className="inline-flex min-h-[2.75rem] items-center gap-2 text-[var(--text-ink)] no-underline"
        >
          <span className="font-editorial text-[1.125rem] font-medium tracking-[-0.02em] sm:text-[1.25rem]">
            <span className="hidden min-[380px]:inline">{profile.name}</span>
            <span className="min-[380px]:hidden">A. Chughtai</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              path === item.href ||
              (item.href === "/notes/" && path.startsWith("/notes/"));
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href, item.staticDoc)}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-[2.75rem] items-center rounded-md px-3 text-[0.9375rem] no-underline transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-ink)] ${
                  isActive
                    ? "font-medium text-[var(--text-ink)]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenCommandMenu}
            aria-label="Open command menu Ctrl K"
            aria-keyshortcuts="Control+K Meta+K"
            className="nb-icon-btn"
          >
            <Search size={16} aria-hidden="true" />
            <span className="nb-mono hidden text-[var(--text-muted)] sm:inline" aria-hidden="true">
              Ctrl K
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="nb-icon-btn"
          >
            {theme === "dark" ? (
              <Sun size={17} aria-hidden="true" />
            ) : (
              <Moon size={17} aria-hidden="true" />
            )}
          </button>

          <a
            href={contactHref}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              if (!isHome) {
                const localTarget = document.querySelector("#contact");
                if (localTarget) {
                  localTarget.scrollIntoView({ behavior: "smooth" });
                  return;
                }
              }
              navigate("/#contact");
            }}
            className="nb-btn-primary !px-3 sm:!px-4 !text-[0.9375rem]"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
