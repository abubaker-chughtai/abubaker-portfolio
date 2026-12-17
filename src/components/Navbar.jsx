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
    <header className="sticky top-0 z-40 border-b border-[var(--border-neutral)] bg-[var(--bg-paper)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="nb-container flex min-h-[4rem] items-center justify-between gap-2 py-1.5">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, "/", false)}
          className="inline-flex min-h-[2.75rem] shrink-0 items-center gap-2.5 whitespace-nowrap text-[var(--text-ink)] no-underline"
        >
          <span className="font-editorial text-[1.1875rem] font-medium tracking-[-0.02em] sm:text-[1.3125rem]">
            <span className="hidden min-[380px]:inline">{profile.name}</span>
            <span className="min-[380px]:hidden">A. Chughtai</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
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
                className={`inline-flex min-h-[2.75rem] items-center whitespace-nowrap rounded px-2.5 text-[0.9375rem] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-ink)] xl:px-3 ${
                  isActive
                    ? "font-medium text-[var(--accent)] underline decoration-[var(--accent)] decoration-[1.5px] underline-offset-[0.38em]"
                    : "text-[var(--text-secondary)] no-underline"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenCommandMenu}
            aria-label="Open command menu Ctrl K"
            aria-keyshortcuts="Control+K Meta+K"
            className="nb-icon-btn"
          >
            <Search size={16} aria-hidden="true" />
            <span
              className="nb-mono hidden whitespace-nowrap text-[var(--text-muted)] sm:inline"
              aria-hidden="true"
            >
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
            className="nb-btn-primary !px-3.5 sm:!px-4.5 !text-[0.9375rem]"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
