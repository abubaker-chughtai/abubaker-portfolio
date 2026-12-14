import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { caseStudyList } from "../data/caseStudies.js";
import { projects } from "../data/projects.js";
import { useRouter } from "../utils/router.js";
import Reveal from "./Reveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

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
            index="01 — Selected Work"
            title="Products built, tested, and shipped."
            copy="Three flagship software products with engineering and product case studies, an open-source JavaScript library on npm, and foundational university systems work."
          />
        </Reveal>

        {/* Flagship Case Study Cards: 1. SchoolOS AI, 2. BuildCalcs, 3. SkyBizz */}
        <div className="space-y-8 sm:space-y-10">
          {caseStudyList.map((study) => {
            const displayTitle = study.cardTitle || study.headline;
            const previewShot = study.cardScreenshot || study.screenshots?.hero;
            return (
              <Reveal key={study.slug}>
                <article className="nb-surface overflow-hidden rounded-md">
                  <div className="grid lg:grid-cols-[1.12fr_0.88fr]">
                    {previewShot ? (
                      <a
                        href={study.route}
                        onClick={(e) => handleInternalNav(e, study.route)}
                        aria-label={`Read the ${study.name} case study`}
                        className={`border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 no-underline sm:p-5 lg:border-r lg:border-b-0 ${
                          previewShot.preserveAspect ? "flex items-center" : "block"
                        }`}
                      >
                        <picture className="block w-full">
                          <source srcSet={previewShot.avif} type="image/avif" />
                          <img
                            src={previewShot.webp}
                            alt={previewShot.alt}
                            width={previewShot.width}
                            height={previewShot.height}
                            loading="lazy"
                            decoding="async"
                            className={`h-auto w-full rounded-sm border border-[var(--border-hairline)] ${
                              previewShot.preserveAspect
                                ? ""
                                : "aspect-[16/10] object-cover object-top"
                            }`}
                          />
                        </picture>
                      </a>
                    ) : null}

                    <div className="flex flex-col justify-between p-5 sm:p-7">
                      <div>
                        <p className="nb-mono text-[var(--text-muted)]">
                          {study.periodLine || `${study.role} · ${study.year}`}
                        </p>

                        <h3 className="mt-3 text-[length:var(--text-h3)] font-medium tracking-[-0.015em]">
                          <a
                            href={study.route}
                            onClick={(e) => handleInternalNav(e, study.route)}
                            className="text-[var(--text-ink)] no-underline hover:text-[var(--accent)]"
                          >
                            {displayTitle}
                          </a>
                        </h3>

                        <p className="mt-3 text-[1rem] leading-[1.6] text-[var(--text-secondary)]">
                          {study.outcomeOneLiner}
                        </p>

                        {study.metricChips?.length ? (
                          <ul
                            aria-label={`${study.name} key metrics`}
                            className="mt-3.5 flex list-none flex-wrap gap-1.5 p-0"
                          >
                            {study.metricChips.map((chip) => (
                              <li
                                key={chip}
                                className="nb-mono max-w-full break-words rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[var(--text-ink)]"
                              >
                                {chip}
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        <ul
                          aria-label={`${study.name} tech stack`}
                          className="mt-4 flex list-none flex-wrap gap-1.5 p-0"
                        >
                          {study.stack.map((tech) => (
                            <li
                              key={tech}
                              className="nb-mono rounded border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-2.5 py-0.5 text-[var(--text-secondary)]"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                        <a
                          href={study.route}
                          onClick={(e) => handleInternalNav(e, study.route)}
                          className="nb-btn-primary !text-[0.9375rem]"
                        >
                          <span>Read case study</span>
                          <ArrowRight size={16} aria-hidden="true" />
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

        {/* 4. Open-Source npm Package */}
        {npmProject ? (
          <Reveal className="mt-8 sm:mt-10">
            <article className="nb-surface rounded-md p-5 sm:p-7">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <div className="nb-mono flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--text-muted)]">
                    <span>Author &amp; Maintainer · Open Source</span>
                    <span>2026</span>
                  </div>
                  <h3 className="mt-2 text-[length:var(--text-h3)] font-medium">
                    {npmProject.title}
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-[1rem] leading-[1.6] text-[var(--text-secondary)]">
                    {npmProject.outcome}
                  </p>
                  <ul
                    aria-label="buildcalcs npm tech stack"
                    className="mt-3.5 flex list-none flex-wrap gap-1.5 p-0"
                  >
                    {npmProject.tech.map((item) => (
                      <li
                        key={item}
                        className="nb-mono rounded border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-2.5 py-0.5 text-[var(--text-secondary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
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
        <Reveal className="mt-10 sm:mt-12">
          <div className="border-t border-[var(--border-hairline)] pt-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[1.125rem] font-medium text-[var(--text-ink)]">
                Other work
              </h3>
              <span className="nb-mono text-[var(--text-muted)]">UMT coursework</span>
            </div>

            <ul className="mt-4 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] p-0 list-none">
              {courseProjects.map((project) => (
                <li
                  key={project.id}
                  className="grid gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-6"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-medium text-[var(--text-ink)]">
                        {project.title}
                      </span>
                      <span className="nb-mono text-[0.75rem] text-[var(--text-muted)]">
                        {project.category}
                      </span>
                    </div>
                    <p className="mt-1 max-w-[68ch] text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
                      {project.oneLiner}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:justify-end">
                    <span className="nb-mono text-[0.75rem] text-[var(--text-muted)]">
                      {project.tech.join(" · ")}
                    </span>
                    <span className="nb-mono text-[0.75rem] text-[var(--text-secondary)]">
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
