import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Mail } from "lucide-react";
import ArchitectureDiagram from "../components/ArchitectureDiagram.jsx";
import Contact from "../components/Contact.jsx";
import { caseStudies, caseStudyList } from "../data/caseStudies.js";
import { metrics } from "../data/metrics.js";
import { useRouter } from "../utils/router.js";

function buildToc(study) {
  const items = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "The problem" },
  ];
  if (study.products) {
    items.push({ id: "products", label: "Products" });
  }
  items.push({ id: "role", label: study.myRoleTitle || "My role" });
  items.push({ id: "decisions", label: "Approach & key decisions" });
  if (study.sampleWalkthrough) {
    items.push({ id: "walkthrough", label: "Sample walkthrough" });
  }
  if (study.challenges) {
    items.push({ id: "challenges", label: "Technical challenges" });
  }
  items.push({ id: "results", label: study.resultsTocLabel || "Current status" });
  items.push({ id: "next", label: study.whatsNextTitle || "What is next" });
  items.push({ id: "contact", label: "Contact" });
  return items;
}

function ProductFrame({ windowLabel, shot, eager = false, preserveAspect = false }) {
  return (
    <figure className="m-0">
      <div className="nb-product-stage">
        <div className="nb-product-stage-bar" aria-hidden="true">
          <span className="nb-product-stage-dots">
            <span />
            <span />
            <span />
          </span>
          <span className="nb-mono truncate text-[var(--text-muted)]">{windowLabel}</span>
        </div>
        <picture>
          <source srcSet={shot.avif} type="image/avif" />
          <img
            src={shot.webp}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            fetchPriority={eager ? "high" : undefined}
            loading={eager ? undefined : "lazy"}
            decoding="async"
            className={`block h-auto w-full ${
              preserveAspect ? "" : "aspect-[16/10] object-cover object-top"
            }`}
          />
        </picture>
      </div>
      <figcaption className="nb-mono mt-2.5 text-[var(--text-muted)]">
        {shot.caption}
      </figcaption>
    </figure>
  );
}

export default function CaseStudyPage({ slug }) {
  const { navigate } = useRouter();
  const study = caseStudies[slug] || caseStudies.buildcalcs;

  const currentIdx = caseStudyList.findIndex((s) => s.slug === study.slug);
  const nextStudy = caseStudyList[(currentIdx + 1) % caseStudyList.length];
  const tocItems = buildToc(study);
  const [activeId, setActiveId] = useState("overview");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const ids = tocItems.map((t) => t.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [study.slug, tocItems]);

  const handleNav = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  const scrollToContact = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/#contact");
    }
  };

  const sectionNums = (() => {
    const keys = [
      "problem",
      ...(study.products ? ["products"] : []),
      "role",
      "decisions",
      ...(study.sampleWalkthrough ? ["walkthrough"] : []),
      ...(study.challenges ? ["challenges"] : []),
      "results",
      "next",
    ];
    return Object.fromEntries(keys.map((k, idx) => [k, String(idx + 1).padStart(2, "0")]));
  })();

  const statusDotClass =
    study.statusTone === "live"
      ? "bg-[var(--status-available)]"
      : study.statusTone === "pilot"
        ? "bg-[var(--accent)]"
        : "bg-[var(--text-ink)]";

  const bc = metrics.buildcalcs;

  return (
    <div className="nb-page-enter">
      {/* Case Study Masthead & Overview */}
      <section id="overview" className="py-7 sm:py-11">
        <div className="nb-container">
          <a
            href="/#work"
            onClick={(e) => handleNav(e, "/#work")}
            className="nb-link inline-flex min-h-[2.75rem] items-center gap-2 text-[0.9375rem]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>All selected work</span>
          </a>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="nb-mono text-[var(--accent)]">Case Study {study.index}</span>
            <span className="nb-mono inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[var(--text-ink)]">
              <span className={`inline-block h-1.5 w-1.5 rounded-full ${statusDotClass}`} aria-hidden="true" />
              <span>{study.status}</span>
            </span>
          </div>

          <h1 className="mt-2.5 max-w-[26ch] text-[length:var(--text-h1)] leading-[1.08] tracking-[-0.024em]">
            {study.headline}
          </h1>

          <p className="mt-3.5 max-w-[64ch] text-[length:var(--text-lead)] leading-[1.58] text-[var(--text-secondary)]">
            {study.subtitle}
          </p>

          {/* Overview Spec Ledger */}
          <dl className="nb-card mt-6 grid gap-5 rounded-md p-5 sm:grid-cols-2 lg:grid-cols-4 sm:p-6">
            <div>
              <dt className="nb-mono text-[var(--text-muted)]">Role</dt>
              <dd className="m-0 mt-1 text-[0.9375rem] font-medium text-[var(--text-ink)]">
                {study.role}
              </dd>
            </div>
            <div>
              <dt className="nb-mono text-[var(--text-muted)]">Timeline &amp; Status</dt>
              <dd className="m-0 mt-1 text-[0.9375rem] font-medium text-[var(--text-ink)]">
                {study.timeline}
                <span className="block text-[0.875rem] font-normal text-[var(--text-secondary)]">
                  {study.status}
                </span>
              </dd>
            </div>
            <div>
              <dt className="nb-mono text-[var(--text-muted)]">
                {study.team ? "Team" : "Stack"}
              </dt>
              <dd className="m-0 mt-1 text-[0.9375rem] text-[var(--text-secondary)]">
                {study.team?.isSkybizzTeam ? (
                  <>
                    <a
                      href="https://aazibshahbaz.me"
                      target="_blank"
                      rel="noreferrer"
                      className="nb-link font-medium"
                    >
                      Muhammad Aazib Shahbaz
                    </a>{" "}
                    (Co-Founder &amp; Technical Lead:{" "}
                    <a
                      href="https://aazibshahbaz.me/work/skybizz-desktop"
                      target="_blank"
                      rel="noreferrer"
                      className="nb-link"
                    >
                      Desktop
                    </a>
                    ,{" "}
                    <a
                      href="https://aazibshahbaz.me/work/skybizz-cloud"
                      target="_blank"
                      rel="noreferrer"
                      className="nb-link"
                    >
                      Cloud
                    </a>
                    ) and Abubaker Chughtai
                  </>
                ) : study.team ? (
                  <>
                    {study.team.text}
                    <a
                      href={study.team.links[0].href}
                      target="_blank"
                      rel="noreferrer"
                      className="nb-link font-medium"
                    >
                      {study.team.links[0].label}
                    </a>
                    {study.team.suffix}
                  </>
                ) : (
                  study.stack.join(" · ")
                )}
              </dd>
            </div>
            <div>
              <dt className="nb-mono text-[var(--text-muted)]">
                {study.links?.length ? "Links" : "Demo & Inquiries"}
              </dt>
              <dd className="m-0 mt-1 flex flex-wrap gap-x-4 gap-y-1.5">
                {study.links?.length
                  ? study.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="nb-link inline-flex items-center gap-1 text-[0.9375rem]"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ))
                  : study.ctaDemo ? (
                      <a
                        href="#contact"
                        onClick={scrollToContact}
                        className="nb-link inline-flex items-center gap-1.5 text-[0.9375rem] font-medium"
                      >
                        <Mail size={14} aria-hidden="true" />
                        <span>{study.ctaDemo.label}</span>
                      </a>
                    ) : null}
              </dd>
            </div>
          </dl>

          {/* Executive Summary Band */}
          {study.executiveSummary?.length ? (
            <dl className="nb-surface mt-4 grid gap-4 rounded-md p-5 md:grid-cols-3 md:divide-x md:divide-[var(--border-hairline)] sm:p-6">
              {study.executiveSummary.map((item, idx) => (
                <div key={item.label} className={idx > 0 ? "md:pl-5" : ""}>
                  <dt className="nb-mono text-[var(--accent)]">{item.label}</dt>
                  <dd className="m-0 mt-1.5 text-[0.9375rem] leading-[1.58] text-[var(--text-secondary)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {/* Primary Desktop Product Screenshot (when available) */}
          {study.screenshots?.hero ? (
            <div className="mt-7 rounded-md bg-[var(--bg-stage)] p-3.5 sm:p-6">
              <ProductFrame
                windowLabel={study.windowLabel || study.name}
                shot={study.screenshots.hero}
                eager
              />
            </div>
          ) : null}
        </div>
      </section>

      {/* Main Case Study Body + Responsive TOC */}
      <div className="border-t border-[var(--border-hairline)] py-9 sm:py-13">
        <div className="nb-container grid gap-10 lg:grid-cols-[14.5rem_1fr] lg:items-start lg:gap-14">
          {/* Desktop Sticky TOC Rail */}
          <nav
            aria-label="Case study sections"
            className="hidden lg:sticky lg:top-24 lg:block"
          >
            <p className="nb-mono mb-3 text-[var(--text-muted)]">On this page</p>
            <ul className="m-0 list-none space-y-0.5 border-l border-[var(--border-hairline)] p-0">
              {tocItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`-ml-px inline-flex min-h-[2.5rem] items-center border-l-2 pl-3.5 text-[0.9375rem] no-underline transition-colors ${
                        isActive
                          ? "border-[var(--accent)] font-medium text-[var(--text-ink)]"
                          : "border-transparent text-[var(--text-secondary)] hover:text-[var(--accent)]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <article className="min-w-0 space-y-12 sm:space-y-14">
            {/* Mobile / Tablet Native Collapsible TOC */}
            <details className="nb-toc-mobile lg:hidden">
              <summary>
                <span className="nb-mono text-[var(--text-ink)]">On this page</span>
                <ChevronDown size={16} className="nb-toc-chevron text-[var(--text-muted)]" aria-hidden="true" />
              </summary>
              <ul className="m-0 list-none divide-y divide-[var(--border-hairline)] p-0">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex min-h-[2.75rem] items-center px-4 text-[0.9375rem] text-[var(--text-secondary)] no-underline hover:text-[var(--accent)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>

            {/* The problem */}
            <section id="problem" className="scroll-mt-24">
              <p className="nb-mono text-[var(--accent)]">{sectionNums.problem} · Context</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">The problem</h2>
              <div className="mt-4 max-w-[65ch] space-y-4 text-[1rem] leading-[1.68] text-[var(--text-secondary)]">
                {study.problem.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>

            {/* Products (SkyBizz Desktop & SkyBizz Cloud) */}
            {study.products ? (
              <section id="products" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
                <p className="nb-mono text-[var(--accent)]">{sectionNums.products} · Product Line</p>
                <h2 className="mt-1.5 text-[length:var(--text-h2)]">Products</h2>
                <div className="mt-6 space-y-7">
                  {study.products.map((product) => (
                    <div key={product.name} className="nb-card rounded-md p-5 sm:p-7">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                        <h3 className="text-[length:var(--text-h3)] font-medium text-[var(--text-ink)]">
                          {product.name}
                        </h3>
                        <span className="nb-mono text-[var(--text-muted)]">{product.badge}</span>
                      </div>

                      <p className="mt-3 max-w-[65ch] text-[1rem] leading-[1.62] text-[var(--text-secondary)]">
                        {product.summary}
                      </p>

                      <ul className="mt-4 max-w-[65ch] space-y-2 pl-5 text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)]">
                        {product.highlights.map((hl) => (
                          <li key={hl}>{hl}</li>
                        ))}
                      </ul>

                      <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                        <p className="nb-mono text-[var(--text-muted)]">Modules</p>
                        <p className="mt-1.5 text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                          {product.modules.join(" · ")}
                        </p>

                        <p className="mt-3.5 text-[0.9375rem] text-[var(--text-secondary)]">
                          <strong className="font-medium text-[var(--text-ink)]">Stack:</strong>{" "}
                          {product.stack}
                        </p>

                        {product.screenshots?.length ? (
                          <div className="mt-5 grid gap-5 rounded-md bg-[var(--bg-stage)] p-3.5 sm:grid-cols-2 sm:p-5">
                            {product.screenshots.map((shot) => (
                              <ProductFrame
                                key={shot.webp}
                                windowLabel={product.name}
                                shot={shot}
                                preserveAspect
                              />
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {/* My role */}
            <section id="role" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">{sectionNums.role} · Ownership</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">
                {study.myRoleTitle || "My role"}
              </h2>

              {study.roleLeadIntro ? (
                <p className="mt-4 max-w-[65ch] text-[1rem] leading-[1.65] text-[var(--text-ink)]">
                  {study.roleLeadIntro.prefix}
                  <a
                    href={study.roleLeadIntro.linkHref}
                    target="_blank"
                    rel="noreferrer"
                    className="nb-link font-medium"
                  >
                    {study.roleLeadIntro.linkText}
                  </a>
                  {study.roleLeadIntro.suffix}
                </p>
              ) : null}

              <ul className="mt-4 max-w-[65ch] space-y-3 pl-5 text-[1rem] leading-[1.65] text-[var(--text-secondary)]">
                {study.myRole.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {study.screenshots?.detail && study.screenshots?.mobile ? (
                <div className="mt-8 grid gap-6 rounded-md bg-[var(--bg-stage)] p-3.5 sm:p-5 md:grid-cols-[1.45fr_0.55fr] md:items-start">
                  <ProductFrame
                    windowLabel={study.windowLabel || study.name}
                    shot={study.screenshots.detail}
                  />

                  <figure className="m-0 mx-auto max-w-[15.5rem] md:max-w-none">
                    <div className="nb-device-frame">
                      <div className="nb-device-notch" aria-hidden="true" />
                      <picture>
                        <source srcSet={study.screenshots.mobile.avif} type="image/avif" />
                        <img
                          src={study.screenshots.mobile.webp}
                          alt={study.screenshots.mobile.alt}
                          width={study.screenshots.mobile.width}
                          height={study.screenshots.mobile.height}
                          loading="lazy"
                          decoding="async"
                          className="block h-auto w-full rounded-md border border-[var(--border-hairline)] object-cover object-top"
                        />
                      </picture>
                    </div>
                    <figcaption className="nb-mono mt-2.5 text-[var(--text-muted)]">
                      {study.screenshots.mobile.caption}
                    </figcaption>
                  </figure>
                </div>
              ) : null}

              {study.screenshots?.diagram ? (
                <div className="mt-6 rounded-md bg-[var(--bg-stage)] p-3.5 sm:p-5">
                  <ProductFrame
                    windowLabel={`${study.windowLabel || study.name} · worked diagram`}
                    shot={study.screenshots.diagram}
                  />
                </div>
              ) : null}
            </section>

            {/* Approach and key decisions (+ Architecture diagram) */}
            <section id="decisions" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">{sectionNums.decisions} · Judgment</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">Approach and key decisions</h2>

              <div
                className={`mt-5 grid gap-5 ${
                  study.decisions.length === 4 ? "sm:grid-cols-2" : "grid-cols-1"
                }`}
              >
                {study.decisions.map((decision, idx) => (
                  <div key={decision.title} className="nb-card rounded-md p-5 sm:p-6">
                    <p className="nb-mono text-[var(--text-muted)]">
                      Decision {String(idx + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1.5 text-[1.15rem] font-medium text-[var(--text-ink)]">
                      {decision.title}
                    </h3>
                    <p className="mt-2 max-w-[65ch] text-[0.96875rem] leading-[1.64] text-[var(--text-secondary)]">
                      {decision.detail}
                    </p>
                  </div>
                ))}
              </div>

              {study.diagramType ? (
                <div className="mt-7">
                  <ArchitectureDiagram type={study.diagramType} />
                </div>
              ) : null}
            </section>

            {/* Sample walkthrough (SkyBizz) */}
            {study.sampleWalkthrough ? (
              <section id="walkthrough" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
                <p className="nb-mono text-[var(--accent)]">{sectionNums.walkthrough} · Daily Flow</p>
                <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="text-[length:var(--text-h2)]">Sample walkthrough</h2>
                  <span className="nb-mono rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[var(--text-ink)]">
                    Sample data
                  </span>
                </div>
                <p className="mt-3 max-w-[65ch] text-[1rem] leading-[1.62] text-[var(--text-secondary)]">
                  One posted entry updates stock and balances across the business—shown below as an illustrative flow with sample data only (no client names or figures).
                </p>

                <div className="nb-card mt-5 rounded-md p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                    <span className="nb-mono text-[var(--text-ink)]">
                      Purchase (GRN) → Stock updated at average cost → Sale (bill) → Customer ledger balance
                    </span>
                  </div>

                  <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
                    {study.sampleWalkthrough.map((item) => (
                      <li
                        key={item.step}
                        className="flex flex-col justify-between rounded border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-4"
                      >
                        <div>
                          <p className="nb-mono text-[var(--accent)]">{item.step}</p>
                          <h3 className="mt-1.5 text-[1.0625rem] font-medium text-[var(--text-ink)]">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
                            {item.detail}
                          </p>
                        </div>
                        <p className="nb-mono mt-3 border-t border-[var(--border-hairline)] pt-2 text-[var(--text-muted)]">
                          {item.sampleNote}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>
            ) : null}

            {/* Technical challenges (SchoolOS AI & BuildCalcs) */}
            {study.challenges ? (
              <section id="challenges" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
                <p className="nb-mono text-[var(--accent)]">{sectionNums.challenges} · Hard Problems</p>
                <h2 className="mt-1.5 text-[length:var(--text-h2)]">Technical challenges</h2>
                <div className="mt-5 space-y-5">
                  {study.challenges.map((ch, idx) => (
                    <div key={ch.title} className="nb-card rounded-md p-5 sm:p-6">
                      <p className="nb-mono text-[var(--text-muted)]">
                        Challenge {String(idx + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1.5 text-[1.15rem] font-medium text-[var(--text-ink)]">
                        {ch.title}
                      </h3>
                      <p className="mt-2 max-w-[65ch] text-[1rem] leading-[1.64] text-[var(--text-secondary)]">
                        {ch.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {/* Status / Results */}
            <section id="results" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">
                {sectionNums.results} · {study.resultsKicker || "Status"}
              </p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">
                {study.resultsTitle || "Current status"}
              </h2>

              {study.slug === "buildcalcs" ? (
                <dl className="nb-card mt-5 grid grid-cols-2 divide-x divide-y divide-[var(--border-hairline)] rounded-md sm:grid-cols-4 sm:divide-y-0">
                  <div className="p-4">
                    <dt className="nb-mono text-[var(--text-muted)]">Calculators</dt>
                    <dd className="m-0 mt-1 font-editorial text-[1.75rem] font-medium leading-none text-[var(--text-ink)]">
                      {bc.calculators}
                    </dd>
                  </div>
                  <div className="p-4">
                    <dt className="nb-mono text-[var(--text-muted)]">MDX Guides</dt>
                    <dd className="m-0 mt-1 font-editorial text-[1.75rem] font-medium leading-none text-[var(--text-ink)]">
                      {bc.guides}
                    </dd>
                  </div>
                  <div className="p-4">
                    <dt className="nb-mono text-[var(--text-muted)]">Unit Tests</dt>
                    <dd className="m-0 mt-1 font-editorial text-[1.75rem] font-medium leading-none text-[var(--text-ink)]">
                      {bc.unitTestsFormatted}
                    </dd>
                  </div>
                  <div className="p-4">
                    <dt className="nb-mono text-[var(--text-muted)]">E2E Tests</dt>
                    <dd className="m-0 mt-1 font-editorial text-[1.75rem] font-medium leading-none text-[var(--text-ink)]">
                      {bc.e2eTests}
                    </dd>
                  </div>
                </dl>
              ) : null}

              <ul className="mt-5 max-w-[65ch] space-y-3 pl-5 text-[1rem] leading-[1.65] text-[var(--text-secondary)]">
                {study.results.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            {/* What I learned / What I would do differently & next */}
            <section id="next" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">{sectionNums.next} · Reflection</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">
                {study.whatsNextTitle || "What is next"}
              </h2>
              <ul className="mt-4 max-w-[65ch] space-y-3 pl-5 text-[1rem] leading-[1.65] text-[var(--text-secondary)]">
                {study.whatsNext.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {study.relatedNote ? (
                <div className="nb-card mt-8 flex flex-col justify-between gap-4 rounded-md p-5 sm:flex-row sm:items-center sm:p-6">
                  <div>
                    <p className="nb-mono text-[var(--accent)]">Related engineering note</p>
                    <p className="mt-1 font-editorial text-[1.15rem] text-[var(--text-ink)]">
                      {study.relatedNote.title}
                    </p>
                  </div>
                  <a
                    href={study.relatedNote.route}
                    onClick={(e) => handleNav(e, study.relatedNote.route)}
                    className="nb-btn-secondary shrink-0"
                  >
                    <span>Read note</span>
                    <ArrowRight size={16} className="nb-arrow-shift" aria-hidden="true" />
                  </a>
                </div>
              ) : null}

              {/* Next Case Study Navigation */}
              <div className="nb-card mt-6 flex flex-col justify-between gap-4 rounded-md p-5 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <p className="nb-mono text-[var(--text-muted)]">Next case study</p>
                  <p className="mt-1 font-editorial text-[1.25rem] text-[var(--text-ink)]">
                    {nextStudy.cardTitle || nextStudy.headline}
                  </p>
                </div>
                <a
                  href={nextStudy.route}
                  onClick={(e) => handleNav(e, nextStudy.route)}
                  className="nb-btn-secondary shrink-0"
                >
                  <span>Read {nextStudy.name}</span>
                  <ArrowRight size={16} className="nb-arrow-shift" aria-hidden="true" />
                </a>
              </div>
            </section>
          </article>
        </div>
      </div>

      {/* Contact section reachable directly on every case study */}
      <Contact key={study.name} defaultTopic={study.name} sectionIndex="Contact" />
    </div>
  );
}
