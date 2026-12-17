import { ArrowDownRight, Download, Mail } from "lucide-react";
import { metrics } from "../data/metrics.js";
import { profile } from "../data/profile.js";
import { useRouter } from "../utils/router.js";

const PROOF_ITEMS = [
  `${metrics.buildcalcs.calculators} calculators live on BuildCalcs`,
  "Co-founder of SchoolOS AI & SkyBizz",
];

export default function Hero() {
  const { navigate } = useRouter();

  const handleNav = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  return (
    <section id="top" className="py-5 sm:py-8 lg:py-10">
      <div className="nb-container">
        <div className="grid items-center gap-7 lg:grid-cols-[1.38fr_0.62fr] lg:gap-12">
          <div className="min-w-0">
            {/* Inline availability status + compact mobile portrait */}
            <div className="flex items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 text-[0.875rem] leading-snug text-[var(--text-secondary)]">
                <span
                  data-testid="availability-dot"
                  className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--status-available)]"
                  aria-hidden="true"
                />
                <span>Taking on freelance builds · Open to engineering roles</span>
              </p>

              <picture className="shrink-0 lg:hidden">
                <source srcSet={profile.photoAvifUrl} type="image/avif" />
                <img
                  src={profile.photoUrl}
                  alt={`${profile.name}, full-stack engineer and product builder in Lahore`}
                  width={profile.photoWidth}
                  height={profile.photoHeight}
                  fetchPriority="high"
                  decoding="async"
                  className="h-12 w-12 shrink-0 rounded-md border border-[var(--border-strong)] object-cover object-[50%_18%]"
                />
              </picture>
            </div>

            {/* Identity lockup + Approved Hero Headline */}
            <div className="mt-3.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:mt-4">
              <span className="font-editorial text-[1.25rem] font-medium tracking-[-0.015em] text-[var(--text-ink)] sm:text-[1.375rem]">
                {profile.name}
              </span>
              <span className="hidden text-[var(--border-strong)] sm:inline" aria-hidden="true">
                /
              </span>
              <span className="nb-mono text-[var(--text-muted)]">
                {metrics.positioning.roleTitle}
              </span>
            </div>

            <h1 className="mt-1.5 max-w-[20ch] text-[length:var(--text-h1)] leading-[1.06] tracking-[-0.028em]">
              {metrics.positioning.heroHeadline}
            </h1>

            <p className="mt-3 max-w-[58ch] text-[1rem] leading-[1.58] text-[var(--text-secondary)] sm:mt-3.5 sm:text-[1.0625rem]">
              Full-stack engineer and product builder in Lahore. Creator of{" "}
              <a
                href="/work/buildcalcs/"
                onClick={(e) => handleNav(e, "/work/buildcalcs/")}
                className="nb-link font-medium"
              >
                BuildCalcs
              </a>
              , Co-Founder &amp; Technical Lead at{" "}
              <a
                href="/work/schoolos-ai/"
                onClick={(e) => handleNav(e, "/work/schoolos-ai/")}
                className="nb-link font-medium"
              >
                SchoolOS AI
              </a>
              , and Co-Founder &amp; Product Lead at{" "}
              <a
                href="/work/skybizz/"
                onClick={(e) => handleNav(e, "/work/skybizz/")}
                className="nb-link font-medium"
              >
                SkyBizz Technologies
              </a>
              .
            </p>

            {/* Inline Proof Strip (clean hairline rule, zero pill clutter) */}
            <ul
              aria-label="Key milestones"
              className="mt-4 flex list-none flex-wrap items-center gap-x-4 gap-y-1.5 border-y border-[var(--border-hairline)] py-2.5 p-0 sm:mt-4.5"
            >
              {PROOF_ITEMS.map((item, idx) => (
                <li
                  key={item}
                  className="nb-mono flex items-center gap-4 text-[var(--text-secondary)]"
                >
                  {idx > 0 ? (
                    <span className="hidden text-[var(--border-strong)] sm:inline" aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                  <span>{item}</span>
                </li>
              ))}
              <li className="nb-mono flex items-center gap-4 text-[var(--text-muted)] lg:hidden">
                <span className="hidden text-[var(--border-strong)] sm:inline" aria-hidden="true">
                  ·
                </span>
                <span>Lahore, PK · BSSE · UMT</span>
              </li>
            </ul>

            {/* Unmistakable Primary & Secondary CTAs + Resume */}
            <div className="mt-4.5 flex flex-wrap items-center gap-3 sm:mt-5">
              <a
                href="#work"
                onClick={(e) => handleNav(e, "/#work")}
                className="nb-btn-primary"
              >
                <span>See my work</span>
                <ArrowDownRight size={17} className="nb-arrow-shift" aria-hidden="true" />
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

          {/* Editorial Portrait Plate (Desktop) */}
          <figure className="m-0 hidden justify-self-end lg:block">
            <div className="nb-surface w-[15rem] rounded-lg p-2.5 shadow-[var(--shadow-frame)] xl:w-[16rem]">
              <picture className="block">
                <source srcSet={profile.photoAvifUrl} type="image/avif" />
                <img
                  src={profile.photoUrl}
                  alt={`Portrait of ${profile.name}`}
                  width={profile.photoWidth}
                  height={profile.photoHeight}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/5] w-full rounded-md border border-[var(--border-hairline)] object-cover object-[50%_14%]"
                />
              </picture>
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
