import { ArrowDownRight, Download, Mail } from "lucide-react";
import { metrics } from "../data/metrics.js";
import { profile } from "../data/profile.js";
import { useRouter } from "../utils/router.js";

const bc = metrics.buildcalcs;

const MILESTONES = [
  {
    figure: String(bc.calculators),
    detail: `Live calculators & ${bc.guides} guides on BuildCalcs`,
  },
  {
    figure: bc.unitTestsFormatted,
    detail: `Passing unit tests & ${bc.e2eTests} E2E checks`,
  },
  {
    figure: "2",
    detail: "Co-founded ventures: SchoolOS AI & SkyBizz",
  },
];

const NON_BREAKING_TERM = "real-world";

function renderHeroHeadline(headline) {
  const parts = headline.split(NON_BREAKING_TERM);
  if (parts.length !== 2) return headline;
  return (
    <>
      {parts[0]}
      <span className="whitespace-nowrap">{NON_BREAKING_TERM}</span>
      {parts[1]}
    </>
  );
}

export default function Hero() {
  const { navigate } = useRouter();

  const handleNav = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  return (
    <section id="top" className="nb-hero-section py-5 sm:py-7 lg:py-8">
      <div className="nb-container">
        <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 xl:gap-16">
          <div className="min-w-0">
            {/* Availability status + crisp mobile editorial thumbnail */}
            <div className="flex items-center justify-between gap-4">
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
                  className="h-14 w-14 shrink-0 rounded-[4px] border border-[var(--border-neutral)] object-cover object-[50%_16%]"
                />
              </picture>
            </div>

            {/* Identity Lockup + Commanding Editorial Headline */}
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 sm:mt-4">
              <span className="font-editorial text-[1.25rem] font-medium tracking-[-0.015em] text-[var(--text-ink)] sm:text-[1.4rem]">
                {profile.name}
              </span>
              <span
                className="hidden h-px w-6 bg-[var(--accent)] sm:inline-block"
                aria-hidden="true"
              />
              <span className="nb-mono text-[var(--accent)]">
                {metrics.positioning.roleTitle}
              </span>
            </div>

            <h1 className="nb-hero-title mt-2 max-w-[22ch] text-[length:var(--text-hero)] leading-[1.03] tracking-[-0.03em] sm:max-w-[24ch]">
              {renderHeroHeadline(metrics.positioning.heroHeadline)}
            </h1>

            <p className="nb-hero-lead mt-3.5 max-w-[56ch] text-[length:var(--text-lead)] leading-[1.56] text-[var(--text-secondary)] sm:mt-4">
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

            {/* Verified Engineering Milestones Ledger */}
            <ul
              aria-label="Key milestones"
              className="nb-hero-milestones mt-4.5 grid list-none divide-y divide-[var(--border-hairline)] border-y border-[var(--border-neutral)] p-0 sm:mt-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              {MILESTONES.map((item, idx) => (
                <li
                  key={item.detail}
                  className={`flex items-baseline gap-3 py-2 sm:flex-col sm:gap-1 sm:py-3 ${
                    idx === 0 ? "sm:pr-4" : idx === 1 ? "sm:px-4" : "sm:pl-4"
                  }`}
                >
                  <span className="font-editorial shrink-0 text-[1.25rem] font-medium leading-none tracking-[-0.02em] text-[var(--text-ink)] sm:text-[1.6rem]">
                    {item.figure}
                  </span>
                  <span className="text-[0.875rem] leading-[1.35] text-[var(--text-secondary)]">
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>

            {/* Unmistakable Calls to Action */}
            <div className="nb-hero-actions mt-4.5 flex flex-wrap items-center gap-3 sm:mt-5.5">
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

          {/* Unadorned Editorial Portrait (320-368px desktop width, zero AI edits) */}
          <figure className="m-0 hidden justify-self-end lg:block">
            <div className="nb-hero-portrait w-[20rem] xl:w-[22rem] 2xl:w-[23rem]">
              <picture className="block">
                <source srcSet={profile.photoAvifUrl} type="image/avif" />
                <img
                  src={profile.photoUrl}
                  alt={`Portrait of ${profile.name}`}
                  width={profile.photoWidth}
                  height={profile.photoHeight}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/5] w-full rounded-[6px] border border-[var(--border-neutral)] object-cover object-[50%_14%]"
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
