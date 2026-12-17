import { ArrowLeft } from "lucide-react";
import { useRouter } from "../utils/router.js";

export default function NotFoundPage() {
  const { navigate } = useRouter();

  const handleNav = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  return (
    <div className="nb-page-enter">
      <section className="py-14 sm:py-20">
        <div className="nb-container">
          <div className="max-w-[44rem] rounded-[4px] border border-[var(--border-neutral)] bg-[var(--bg-surface)] p-6 sm:p-10">
            <p className="nb-mono text-[var(--accent)]">404 · Not Found</p>

            <h1 className="mt-2.5 text-[length:var(--text-h1)] leading-[1.08] tracking-[-0.024em]">
              Page not found.
            </h1>

            <p className="mt-4 max-w-[54ch] text-[length:var(--text-lead)] leading-[1.6] text-[var(--text-secondary)]">
              The page you requested does not exist or may have moved. Use one of the links below to get back on track.
            </p>

            <nav
              aria-label="Recovery navigation"
              className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-6"
            >
              <a
                href="/"
                onClick={(e) => handleNav(e, "/")}
                className="nb-btn-primary"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Home</span>
              </a>

              <a
                href="/#work"
                onClick={(e) => handleNav(e, "/#work")}
                className="nb-btn-secondary"
              >
                Work
              </a>

              <a
                href="/notes/"
                onClick={(e) => handleNav(e, "/notes/")}
                className="nb-btn-secondary"
              >
                Notes
              </a>

              <a
                href="/#contact"
                onClick={(e) => handleNav(e, "/#contact")}
                className="nb-btn-secondary"
              >
                Contact
              </a>
            </nav>
          </div>
        </div>
      </section>
    </div>
  );
}
