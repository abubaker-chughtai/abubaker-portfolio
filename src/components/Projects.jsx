import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { caseStudyList } from "../data/caseStudies.js";
import { projects } from "../data/projects.js";
import { useRouter } from "../utils/router.js";
import Reveal from "./Reveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

function SkybizzVisualPreview() {
  const steps = [
    { index: "01", title: "Purchase (GRN)", note: "Barcode goods receipt posted once" },
    { index: "02", title: "Stock at average cost", note: "Quantities & weighted cost updated" },
    { index: "03", title: "Sale (bill)", note: "Cartons or pieces · Cash, bank, credit" },
    { index: "04", title: "Customer ledger (khata)", note: "Balance & credit limit updated" },
  ];

  return (
    <div className="flex h-full flex-col justify-between rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <span className="nb-mono text-[var(--accent)]">SkyBizz ERP Workflow</span>
        <span className="nb-mono rounded border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-2 py-0.5 text-[var(--text-muted)]">
          Sample data
        </span>
      </div>

      <ol className="my-4 list-none space-y-2.5 p-0">
        {steps.map((step) => (
          <li
            key={step.index}
            className="flex items-baseline justify-between gap-3 rounded border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3 py-2"
          >
            <span className="flex min-w-0 items-baseline gap-2.5">
              <span className="nb-mono shrink-0 text-[var(--accent)]">{step.index}</span>
              <span className="font-medium text-[var(--text-ink)]">{step.title}</span>
            </span>
            <span className="nb-mono hidden truncate text-[var(--text-muted)] sm:inline">
              {step.note}
            </span>
          </li>
        ))}
      </ol>

      <div className="nb-mono flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 text-[var(--text-muted)]">
        <span>Desktop: On sale (one-time)</span>
        <span>Cloud: In development</span>
      </div>
    </div>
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
            index="01 — Selected Work"
            title="Products built, tested, and shipped."
            copy="Three flagship software products with engineering and product case studies, an open-source JavaScript library on npm, and foundational university systems work."
          />
        </Reveal>

        {/* Flagship Case Study Cards: 1. SchoolOS AI, 2. BuildCalcs, 3. SkyBizz */}
        <div className="space-y-8 sm:space-y-10">
          {caseStudyList.map((study) => {
            const displayTitle = study.cardTitle || study.headline;
            return (
              <Reveal key={study.slug}>
                <article className="nb-surface overflow-hidden rounded-md">
                  <div className="grid lg:grid-cols-[1.12fr_0.88fr]">
                    {study.screenshots?.hero ? (
                      <a
                        href={study.route}
                        onClick={(e) => handleInternalNav(e, study.route)}
                        aria-label={`Read the ${study.name} case study`}
                        className="block border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 no-underline sm:p-5 lg:border-r lg:border-b-0"
                      >
                        <picture>
                          <source srcSet={study.screenshots.hero.avif} type="image/avif" />
                          <img
                            src={study.screenshots.hero.webp}
                            alt={study.screenshots.hero.alt}
                            width={study.screenshots.hero.width}
                            height={study.screenshots.hero.height}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[16/10] h-auto w-full rounded-sm border border-[var(--border-hairline)] object-cover object-top"
                          />
                        </picture>
                      </a>
                    ) : (
                      <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 sm:p-5 lg:border-r lg:border-b-0">
                        <SkybizzVisualPreview />
                      </div>
                    )}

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

        {/* 5. Two Course Projects (Compact Archive Cards) */}
        <Reveal className="mt-8">
          <div className="grid gap-5 md:grid-cols-2">
            {courseProjects.map((project) => (
              <article key={project.id} className="nb-surface flex flex-col justify-between rounded-md p-5">
                <div>
                  <div className="nb-mono flex flex-wrap items-center justify-between gap-2 text-[var(--text-muted)]">
                    <span>Developer · {project.category}</span>
                    <span>2025 · {project.note}</span>
                  </div>
                  <h3 className="mt-2 text-[1.15rem] font-medium text-[var(--text-ink)]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)]">
                    {project.outcome} {project.contribution}
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--border-hairline)] pt-3.5">
                  <ul
                    aria-label={`${project.title} stack`}
                    className="flex list-none flex-wrap items-center justify-between gap-2 p-0"
                  >
                    <li className="flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="nb-mono rounded border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-2 py-0.5 text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </li>
                    <li className="nb-mono text-[var(--text-muted)]">UMT coursework</li>
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
