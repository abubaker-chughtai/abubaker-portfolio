import { ArrowDownRight, Download, Mail } from "lucide-react";
import { profile } from "../data/profile.js";
import { useRouter } from "../utils/router.js";

const PROOF_CHIPS = [
  "3 shipped products",
  "Co-founder of 2 companies",
];

export default function Hero() {
  const { navigate } = useRouter();

  const handleNav = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  return (
    <section id="top" className="py-6 sm:py-11 lg:py-13">
      <div className="nb-container">
        <div className="grid items-center gap-8 lg:grid-cols-[1.36fr_0.64fr] lg:gap-12">
          <div className="min-w-0">
            {/* Availability chip + compact mobile portrait */}
            <div className="flex items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[0.875rem] leading-snug text-[var(--text-secondary)]">
                <span
                  data-testid="availability-dot"
                  className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--status-available)]"
                  aria-hidden="true"
                />
                <span>Taking on freelance builds · Open to engineering roles</span>
              </p>

              <img
                src={profile.photoUrl}
                alt={`${profile.name}, full-stack developer in Lahore`}
                width="1024"
                height="1024"
                fetchPriority="high"
                decoding="async"
                className="h-12 w-12 shrink-0 rounded-full border border-[var(--border-strong)] object-cover object-[center_12%] lg:hidden"
              />
            </div>

            {/* Name above headline + Stronger Hero Hook */}
            <p className="mt-4 font-editorial text-[1.25rem] font-medium tracking-[-0.015em] text-[var(--text-secondary)] sm:mt-5 sm:text-[1.375rem]">
              {profile.name}
            </p>

            <h1 className="mt-1.5 max-w-[22ch] text-[length:var(--text-h1)] leading-[1.08] tracking-[-0.026em]">
              I build software that office staff trust without reading a manual.
            </h1>

            <p className="mt-3 max-w-[60ch] text-[1rem] leading-[1.58] text-[var(--text-secondary)] sm:mt-4 sm:text-[1.0625rem]">
              Co-founder of{" "}
              <a
                href="/work/schoolos-ai/"
                onClick={(e) => handleNav(e, "/work/schoolos-ai/")}
                className="nb-link font-medium"
              >
                SchoolOS AI
              </a>{" "}
              and{" "}
              <a
                href="/work/skybizz/"
                onClick={(e) => handleNav(e, "/work/skybizz/")}
                className="nb-link font-medium"
              >
                SkyBizz Technologies
              </a>
              . Creator of{" "}
              <a
                href="/work/buildcalcs/"
                onClick={(e) => handleNav(e, "/work/buildcalcs/")}
                className="nb-link font-medium"
              >
                BuildCalcs
              </a>
              . Full-stack developer and BS Software Engineering student at UMT Lahore.
            </p>

            {/* Proof chips */}
            <ul
              aria-label="Key milestones"
              className="mt-4 flex list-none flex-wrap gap-2 p-0 sm:mt-5"
            >
              {PROOF_CHIPS.map((chip) => (
                <li
                  key={chip}
                  className="nb-mono rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--text-secondary)]"
                >
                  {chip}
                </li>
              ))}
              <li className="nb-mono rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--text-muted)] lg:hidden">
                Lahore, PK · BSSE · UMT
              </li>
            </ul>

            {/* Primary & Secondary Actions + Resume download */}
            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
              <a
                href="#work"
                onClick={(e) => handleNav(e, "/#work")}
                className="nb-btn-primary"
              >
                <span>See my work</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleNav(e, "/#contact")}
                className="nb-btn-secondary"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Contact me</span>
              </a>

              <a
                href={profile.resumeUrl}
                download="Abubaker-Chughtai-Resume.pdf"
                className="nb-link inline-flex min-h-[2.75rem] items-center gap-1.5 px-2 text-[0.9375rem]"
              >
                <Download size={15} aria-hidden="true" />
                <span>Download resume</span>
              </a>
            </div>
          </div>

          {/* Editorial Portrait Card (Desktop) */}
          <figure className="m-0 hidden justify-self-end lg:block">
            <div className="nb-surface w-[16.5rem] rounded-md p-2.5 xl:w-[17.5rem]">
              <img
                src={profile.photoUrl}
                alt={`Portrait of ${profile.name}`}
                width="1024"
                height="1024"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/4.6] w-full rounded-sm object-cover object-[center_12%]"
              />
              <figcaption className="nb-mono mt-2.5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 text-[var(--text-muted)]">
                <span>Lahore, PK</span>
                <span>BSSE · UMT</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
