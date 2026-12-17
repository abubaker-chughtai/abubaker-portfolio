import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { caseStudyList } from "../data/caseStudies.js";
import { projects } from "../data/projects.js";
import { useRouter } from "../utils/router.js";
import Reveal from "./Reveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

function StatusLabel({ status, tone }) {
  const dotClass =
    tone === "live"
      ? "bg-[var(--status-available)]"
      : tone === "pilot"
        ? "bg-[var(--accent)]"
        : "bg-[var(--text-ink)]";

  return (
    <span className="nb-mono inline-flex items-center gap-2 text-[var(--text-ink)]">
      <span className={`inline-block h-2 w-2 shrink-0 rounded-full ${dotClass}`} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export default function Projects() {
  const { navigate } = useRouter();

  const npmProject = projects.find((p) => p.id === "buildcalcs-js");
  const courseProjects = projects.filter((p) => p.id === "sentiment" || p.id === "libtrack");

  const handleInternalNav = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  return (
    <section id="work" className="nb-section">
      <div className="nb-container">
        <Reveal>
          <SectionHeader
            index="01 — Flagship Products"
            title="Selected Work"
            copy="Live public software, pilot-ready SaaS, and commercial ERP—followed by an open-source npm package and university coursework."
          />
        </Reveal>

        {/* Flagship Editorial Spreads: 1. BuildCalcs, 2. SchoolOS AI, 3. SkyBizz */}
        <div className="space-y-12 sm:space-y-16 lg:space-y-20">
          {caseStudyList.map((study) => {
            const displayTitle = study.cardTitle || study.headline;
            const previewShot = study.cardScreenshot || study.screenshots?.hero;
            return (
              <Reveal key={study.slug}>
                <article className="group border-t border-[var(--border-neutral)] pt-8 sm:pt-11">
                  <div className="grid gap-7 lg:grid-cols-[1.45fr_0.95fr] lg:items-start lg:gap-12">
                    {/* Prominent Unboxed Product Stage */}
                    {previewShot ? (
                      <div className="min-w-0">
                        <a
                          href={study.route}
                          onClick={(e) => handleInternalNav(e, study.route)}
                          className="block rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-stage)] p-3 no-underline transition-colors hover:border-[var(--border-strong)] sm:p-4"
                        >
                          <div className="overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[var(--shadow-frame)]">
                            <picture className="block w-full">
                              <source srcSet={previewShot.avif} type="image/avif" />
                              <img
                                src={previewShot.webp}
                                alt={`${previewShot.alt} — open ${study.name} case study`}
                                width={previewShot.width}
                                height={previewShot.height}
                                loading="lazy"
                                decoding="async"
                                className="nb-stage-zoom block h-auto w-full object-cover object-top"
                              />
                            </picture>
                          </div>
                          <div className="mt-2.5 flex items-center justify-between gap-3 px-0.5">
                            <span className="nb-mono truncate text-[var(--text-muted)]">
                              {study.windowLabel || study.name}
                            </span>
                            <span className="nb-mono inline-flex shrink-0 items-center gap-1 text-[var(--accent)]">
                              <span>Inspect case study</span>
                              <ArrowRight size={14} className="nb-arrow-shift" aria-hidden="true" />
                            </span>
                          </div>
                        </a>
                      </div>
                    ) : null}

                    {/* Editorial Product Specification Column */}
                    <div className="flex min-w-0 flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
                          <span className="nb-mono text-[var(--accent)]">
                            {study.index} · {study.role}
                          </span>
                          <StatusLabel status={study.status} tone={study.statusTone} />
                        </div>

                        <h3 className="mt-3 text-[clamp(1.45rem,1.15rem+0.95vw,1.9rem)] font-medium leading-[1.18] tracking-[-0.018em]">
                          <a
                            href={study.route}
                            onClick={(e) => handleInternalNav(e, study.route)}
                            className="text-[var(--text-ink)] no-underline transition-colors hover:text-[var(--link-accent)]"
                          >
                            {displayTitle}
                          </a>
                        </h3>

                        <p className="mt-3 text-[1rem] leading-[1.62] text-[var(--text-secondary)]">
                          {study.outcomeOneLiner}
                        </p>

                        {/* Curated 3-row Verified Evidence Ledger */}
                        {study.cardEvidence?.length ? (
                          <dl className="mt-5 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                            {study.cardEvidence.map((row) => (
                              <div
                                key={row.label}
                                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2"
                              >
                                <dt className="nb-mono text-[var(--text-muted)]">{row.label}</dt>
                                <dd className="m-0 text-[0.9375rem] font-medium text-[var(--text-ink)] sm:text-right">
                                  {row.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        ) : null}

                        {/* Quiet Secondary Stack Summary */}
                        <p className="nb-mono mt-4 text-[var(--text-muted)]">
                          {study.stack.slice(0, 4).join(" · ")}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                          href={study.route}
                          onClick={(e) => handleInternalNav(e, study.route)}
                          className="nb-btn-primary !text-[0.9375rem]"
                        >
                          <span>Read case study</span>
                          <ArrowRight size={16} className="nb-arrow-shift" aria-hidden="true" />
                        </a>

                        {study.links?.[0] ? (
                          <a
                            href={study.links[0].href}
                            target="_blank"
                            rel="noreferrer"
                            className="nb-btn-secondary !text-[0.9375rem]"
                          >
                            <span>{study.links[0].label}</span>
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                        ) : study.ctaDemo ? (
                          <a
                            href={study.ctaDemo.href}
                            onClick={(e) => handleInternalNav(e, study.ctaDemo.href)}
                            className="nb-btn-secondary !text-[0.9375rem]"
                          >
                            <Mail size={15} aria-hidden="true" />
                            <span>{study.ctaDemo.label}</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* 4. Open-Source npm Package (Ruled Editorial Band) */}
        {npmProject ? (
          <Reveal className="mt-12 sm:mt-16">
            <article className="border-y border-[var(--border-neutral)] py-8 sm:py-9">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
                <div>
                  <div className="nb-mono flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--accent)]">
                    <span>04 · Author &amp; Maintainer</span>
                    <span className="text-[var(--text-muted)]">
                      {npmProject.note || "Published on npm"}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-[length:var(--text-h3)] font-medium">
                    {npmProject.title}
                  </h3>
                  <p className="mt-2.5 max-w-[65ch] text-[1rem] leading-[1.62] text-[var(--text-secondary)]">
                    {npmProject.outcome}
                  </p>
                  <p className="nb-mono mt-3 text-[var(--text-muted)]">
                    {npmProject.tech.join(" · ")}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={npmProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="nb-btn-secondary !text-[0.9375rem]"
                  >
                    <span>{npmProject.liveLabel}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  {npmProject.githubUrl ? (
                    <a
                      href={npmProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="nb-link inline-flex min-h-[2.75rem] items-center gap-1 px-2 text-[0.9375rem]"
                    >
                      <span>GitHub source</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        ) : null}

        {/* 5. Compact "Other work" list (Course Projects) */}
        <Reveal className="mt-12 sm:mt-14">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
              <h3 className="text-[1.25rem] font-medium text-[var(--text-ink)]">
                Other work
              </h3>
              <span className="nb-mono text-[var(--text-muted)]">05 · Academic coursework · UMT</span>
            </div>

            <ul className="m-0 list-none divide-y divide-[var(--border-hairline)] border-y border-[var(--border-neutral)] p-0">
              {courseProjects.map((project) => (
                <li
                  key={project.id}
                  className="grid gap-3 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-[1.0625rem] font-medium text-[var(--text-ink)]">
                        {project.title}
                      </span>
                      <span className="nb-mono text-[var(--accent)]">
                        {project.category}
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-[68ch] text-[0.96875rem] leading-[1.58] text-[var(--text-secondary)]">
                      {project.oneLiner}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:justify-end">
                    <span className="nb-mono text-[var(--text-muted)]">
                      {project.tech.join(" · ")}
                    </span>
                    <span className="nb-mono text-[var(--text-ink)]">
                      {project.year}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
