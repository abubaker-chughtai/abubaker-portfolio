import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Mail, Maximize2 } from "lucide-react";
import ArchitectureDiagram from "../components/ArchitectureDiagram.jsx";
import Contact from "../components/Contact.jsx";
import ImageLightbox from "../components/ImageLightbox.jsx";
import { caseStudies, caseStudyList } from "../data/caseStudies.js";
import { metrics } from "../data/metrics.js";
import { useRouter } from "../utils/router.js";

const TOC_ITEMS = [
  { id: "overview", label: "Executive summary" },
  { id: "proof", label: "Verified proof & status" },
  { id: "demo", label: "Product demonstration" },
  { id: "problem", label: "Problem & user context" },
  { id: "contributions", label: "My contributions" },
  { id: "decisions", label: "Decisions & alternatives" },
  { id: "architecture", label: "Architecture diagram" },
  { id: "challenges", label: "Challenges & solutions" },
  { id: "lessons", label: "Lessons & next steps" },
  { id: "contact", label: "Contact" },
];

function ProductFrame({
  windowLabel,
  shot,
  eager = false,
  preserveAspect = false,
  onEnlarge,
}) {
  const frameLabel = shot.windowLabel || windowLabel;
  return (
    <figure className="m-0 min-w-0">
      <div className="nb-product-stage">
        <div className="nb-product-stage-bar" aria-hidden="true">
          <span className="nb-product-stage-dots">
            <span />
            <span />
            <span />
          </span>
          <span className="nb-mono truncate text-[var(--text-muted)]">{frameLabel}</span>
        </div>
        <picture className="block bg-[var(--bg-surface)]">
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
      <div className="mt-2.5 flex flex-wrap items-start justify-between gap-2.5">
        <figcaption className="nb-mono flex-1 text-[var(--text-muted)]">
          {shot.caption}
        </figcaption>
        {onEnlarge ? (
          <button
            type="button"
            onClick={() => onEnlarge(shot)}
            className="nb-expand-btn shrink-0"
          >
            <Maximize2 size={14} aria-hidden="true" />
            <span>
              Enlarge <span className="visually-hidden">{frameLabel} screenshot</span>
            </span>
          </button>
        ) : null}
      </div>
    </figure>
  );
}

export default function CaseStudyPage({ slug }) {
  const { navigate } = useRouter();
  const study = caseStudies[slug] || caseStudies.buildcalcs;

  const currentIdx = caseStudyList.findIndex((s) => s.slug === study.slug);
  const nextStudy = caseStudyList[(currentIdx + 1) % caseStudyList.length];
  const tocItems = useMemo(() => TOC_ITEMS, []);
  const [activeId, setActiveId] = useState("overview");
  const [lightboxShot, setLightboxShot] = useState(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const elements = tocItems.map((t) => document.getElementById(t.id)).filter(Boolean);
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

  const statusDotClass =
    study.statusTone === "live"
      ? "bg-[var(--status-available)]"
      : study.statusTone === "pilot"
        ? "bg-[var(--accent)]"
        : "bg-[var(--text-ink)]";

  const bc = metrics.buildcalcs;

  return (
    <div className="nb-page-enter">
      {/* 1. Executive Summary Masthead */}
      <section id="overview" className="py-7 sm:py-10">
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

          <p className="mt-3 max-w-[64ch] text-[length:var(--text-lead)] leading-[1.58] text-[var(--text-secondary)]">
            {study.subtitle}
          </p>

          {/* Overview Spec Ledger */}
          <dl className="nb-card mt-6 grid gap-5 rounded-md p-5 sm:grid-cols-2 lg:grid-cols-4 sm:p-6">
            <div className="min-w-0">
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
                    ) and Abubaker Chughtai (Product Lead)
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

          {/* Hiring-Manager Executive Summary Band */}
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

          {/* Prominent Hero Product Capture */}
          {study.screenshots?.hero ? (
            <div className="mt-6 rounded-md bg-[var(--bg-stage)] p-3 sm:p-5">
              <ProductFrame
                windowLabel={study.windowLabel || study.name}
                shot={study.screenshots.hero}
                preserveAspect={study.screenshots.hero.preserveAspect}
                eager
                onEnlarge={setLightboxShot}
              />
            </div>
          ) : null}
        </div>
      </section>

      {/* Main Case Study Body + Responsive TOC */}
      <div className="border-t border-[var(--border-hairline)] py-9 sm:py-12">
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

            {/* 2. Verified Proof & Current Status */}
            <section id="proof" className="scroll-mt-24">
              <p className="nb-mono text-[var(--accent)]">
                02 · {study.resultsKicker || "Verified Proof"}
              </p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">
                {study.resultsTitle || "Verified proof & current status"}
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

              <ul className="mt-5 max-w-[65ch] space-y-2.5 pl-5 text-[1rem] leading-[1.62] text-[var(--text-secondary)]">
                {study.results.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {study.proofNote ? (
                <p className="mt-4 max-w-[65ch] rounded border-l-2 border-[var(--accent)] bg-[var(--bg-subtle)] px-4 py-3 text-[0.9375rem] leading-[1.58] text-[var(--text-ink)]">
                  {study.proofNote}
                </p>
              ) : null}

              {/* SkyBizz Product Line Contrast Cards */}
              {study.products ? (
                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  {study.products.map((product) => (
                    <div key={product.name} className="nb-card flex min-w-0 flex-col justify-between rounded-md p-5 sm:p-6">
                      <div>
                        <p className="nb-mono text-[var(--accent)]">{product.badge}</p>
                        <h3 className="mt-1.5 text-[length:var(--text-h3)] font-medium text-[var(--text-ink)]">
                          {product.name}
                        </h3>
                        <p className="mt-2 text-[0.9375rem] leading-[1.58] text-[var(--text-secondary)]">
                          {product.summary}
                        </p>
                        <ul className="mt-3.5 space-y-1.5 pl-4 text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
                          {product.highlights.map((hl) => (
                            <li key={hl}>{hl}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-4 border-t border-[var(--border-hairline)] pt-3">
                        <p className="nb-mono text-[var(--text-muted)]">Modules</p>
                        <p className="mt-1 text-[0.875rem] leading-[1.55] text-[var(--text-secondary)]">
                          {product.modules.join(" · ")}
                        </p>
                        <p className="mt-2.5 text-[0.875rem] text-[var(--text-secondary)]">
                          <strong className="font-medium text-[var(--text-ink)]">Stack:</strong>{" "}
                          {product.stack}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </section>

            {/* 3. Product Demonstration & Imagery */}
            <section id="demo" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="nb-mono text-[var(--accent)]">03 · Product Evidence</p>
                  <h2 className="mt-1.5 text-[length:var(--text-h2)]">
                    Product demonstration &amp; screens
                  </h2>
                </div>
                {study.demoBadge ? (
                  <span className="nb-mono rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[var(--text-ink)]">
                    {study.demoBadge}
                  </span>
                ) : null}
              </div>

              {study.demoIntro ? (
                <p className="mt-3 max-w-[65ch] text-[1rem] leading-[1.62] text-[var(--text-secondary)]">
                  {study.demoIntro}
                </p>
              ) : null}

              {/* BuildCalcs & SchoolOS AI Detail + Mobile Device Showcase */}
              {study.screenshots?.detail && study.screenshots?.mobile ? (
                <div className="mt-6 grid gap-6 rounded-md bg-[var(--bg-stage)] p-3.5 sm:p-5 md:grid-cols-[1.45fr_0.55fr] md:items-start">
                  <ProductFrame
                    windowLabel={study.windowLabel || study.name}
                    shot={study.screenshots.detail}
                    onEnlarge={setLightboxShot}
                  />

                  <figure className="m-0 mx-auto min-w-0 w-full max-w-[16rem] md:max-w-none">
                    <div className="nb-device-frame">
                      <div className="nb-device-notch" aria-hidden="true" />
                      <picture className="block bg-[var(--bg-surface)]">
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
                    <button
                      type="button"
                      onClick={() => setLightboxShot(study.screenshots.mobile)}
                      className="nb-expand-btn mt-2"
                    >
                      <Maximize2 size={14} aria-hidden="true" />
                      <span>
                        Enlarge{" "}
                        <span className="visually-hidden">
                          {study.screenshots.mobile.windowLabel || "mobile"} screenshot
                        </span>
                      </span>
                    </button>
                  </figure>
                </div>
              ) : null}

              {/* BuildCalcs Worked-Example Diagram Capture */}
              {study.screenshots?.diagram ? (
                <div className="mt-5 rounded-md bg-[var(--bg-stage)] p-3.5 sm:p-5">
                  <ProductFrame
                    windowLabel={`${study.windowLabel || study.name} · worked diagram`}
                    shot={study.screenshots.diagram}
                    onEnlarge={setLightboxShot}
                  />
                </div>
              ) : null}

              {/* SkyBizz Enlargeable Desktop v1.0.3 Gallery */}
              {study.screenshots?.gallery?.length ? (
                <div className="mt-6 grid gap-5 rounded-md bg-[var(--bg-stage)] p-3.5 sm:grid-cols-2 sm:p-5">
                  {study.screenshots.gallery.map((shot, idx) => (
                    <div
                      key={shot.webp}
                      className={`min-w-0 ${idx === study.screenshots.gallery.length - 1 ? "sm:col-span-2" : ""}`}
                    >
                      <ProductFrame
                        windowLabel={shot.windowLabel || study.name}
                        shot={shot}
                        preserveAspect
                        onEnlarge={setLightboxShot}
                      />
                    </div>
                  ))}
                </div>
              ) : null}

              {/* SkyBizz Illustrative Sample Workflow */}
              {study.sampleWalkthrough ? (
                <div id="walkthrough" className="nb-card mt-6 rounded-md p-5 sm:p-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                    <span className="nb-mono text-[var(--text-ink)]">
                      Purchase (GRN) → Stock updated at weighted cost → Sale (Bill) → Khata balance
                    </span>
                    <span className="nb-mono rounded border border-[var(--border-strong)] bg-[var(--bg-paper)] px-2.5 py-0.5 text-[var(--text-ink)]">
                      Sample data
                    </span>
                  </div>

                  <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
                    {study.sampleWalkthrough.map((item) => (
                      <li
                        key={item.step}
                        className="flex min-w-0 flex-col justify-between rounded border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-4"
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
              ) : null}
            </section>

            {/* 4. Problem & User Context */}
            <section id="problem" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">04 · Problem &amp; Context</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">Problem &amp; user context</h2>
              <div className="mt-4 max-w-[65ch] space-y-4 text-[1rem] leading-[1.65] text-[var(--text-secondary)]">
                {study.problem.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>

            {/* 5. My Individual Contributions */}
            <section id="contributions" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">05 · Ownership</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">
                {study.myRoleTitle || "My individual contributions"}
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

              <ul className="mt-4 max-w-[65ch] space-y-2.5 pl-5 text-[1rem] leading-[1.62] text-[var(--text-secondary)]">
                {study.myRole.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            {/* 6. Technical Decisions & Alternatives Considered */}
            <section id="decisions" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">06 · Judgment</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">
                Decisions &amp; alternatives considered
              </h2>

              <div
                className={`mt-5 grid gap-5 ${
                  study.decisions.length === 4 ? "sm:grid-cols-2" : "grid-cols-1"
                }`}
              >
                {study.decisions.map((decision, idx) => (
                  <div key={decision.title} className="nb-card rounded-md p-5 sm:p-6">
                    <p className="nb-mono text-[var(--accent)]">
                      Decision {String(idx + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1.5 text-[1.15rem] font-medium text-[var(--text-ink)]">
                      {decision.title}
                    </h3>
                    <p className="mt-2 max-w-[65ch] text-[0.96875rem] leading-[1.62] text-[var(--text-secondary)]">
                      {decision.detail}
                    </p>
                    {decision.alternative ? (
                      <p className="mt-3 border-t border-[var(--border-hairline)] pt-2.5 text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
                        <strong className="font-medium text-[var(--text-ink)]">
                          Alternative considered:
                        </strong>{" "}
                        {decision.alternative}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            {/* 7. Architecture Diagram */}
            {study.diagramType ? (
              <section id="architecture" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
                <p className="nb-mono text-[var(--accent)]">07 · System Design</p>
                <h2 className="mt-1.5 text-[length:var(--text-h2)]">Architecture diagram</h2>
                <div className="mt-5">
                  <ArchitectureDiagram type={study.diagramType} />
                </div>
              </section>
            ) : null}

            {/* 8. Technical Challenges & Solutions */}
            {study.challenges ? (
              <section id="challenges" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
                <p className="nb-mono text-[var(--accent)]">08 · Problem Solving</p>
                <h2 className="mt-1.5 text-[length:var(--text-h2)]">
                  Technical challenges &amp; solutions
                </h2>
                <div className="mt-5 space-y-5">
                  {study.challenges.map((ch, idx) => (
                    <div key={ch.title} className="nb-card rounded-md p-5 sm:p-6">
                      <p className="nb-mono text-[var(--accent)]">
                        Challenge {String(idx + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1.5 text-[1.15rem] font-medium text-[var(--text-ink)]">
                        {ch.title}
                      </h3>
                      {ch.challenge && ch.solution ? (
                        <div className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-5">
                          <div>
                            <p className="nb-mono text-[var(--text-muted)]">Constraint</p>
                            <p className="mt-1 text-[0.96875rem] leading-[1.6] text-[var(--text-secondary)]">
                              {ch.challenge}
                            </p>
                          </div>
                          <div>
                            <p className="nb-mono text-[var(--text-muted)]">Solution</p>
                            <p className="mt-1 text-[0.96875rem] leading-[1.6] text-[var(--text-ink)]">
                              {ch.solution}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <p className="mt-2 max-w-[65ch] text-[1rem] leading-[1.64] text-[var(--text-secondary)]">
                          {ch.detail}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {/* 9. Lessons Learned, Limitations & Next Steps */}
            <section id="lessons" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">09 · Reflection</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">
                {study.whatsNextTitle || "Lessons learned, limitations & next steps"}
              </h2>

              {study.reflection ? (
                <dl className="nb-card mt-5 divide-y divide-[var(--border-hairline)] rounded-md">
                  <div className="p-5 sm:p-6">
                    <dt className="nb-mono text-[var(--accent)]">Lessons learned</dt>
                    <dd className="m-0 mt-1.5 max-w-[65ch] text-[1rem] leading-[1.62] text-[var(--text-secondary)]">
                      {study.reflection.lessons}
                    </dd>
                  </div>
                  <div className="p-5 sm:p-6">
                    <dt className="nb-mono text-[var(--text-muted)]">Current limitations</dt>
                    <dd className="m-0 mt-1.5 max-w-[65ch] text-[1rem] leading-[1.62] text-[var(--text-secondary)]">
                      {study.reflection.limitations}
                    </dd>
                  </div>
                  <div className="p-5 sm:p-6">
                    <dt className="nb-mono text-[var(--text-muted)]">Next steps</dt>
                    <dd className="m-0 mt-1.5 max-w-[65ch] text-[1rem] leading-[1.62] text-[var(--text-ink)]">
                      {study.reflection.nextSteps}
                    </dd>
                  </div>
                </dl>
              ) : null}

              {study.relatedNote ? (
                <div className="nb-card mt-7 flex flex-col justify-between gap-4 rounded-md p-5 sm:flex-row sm:items-center sm:p-6">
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
              <div className="nb-card mt-5 flex flex-col justify-between gap-4 rounded-md p-5 sm:flex-row sm:items-center sm:p-6">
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

      {/* Accessible Native Dialog Lightbox */}
      <ImageLightbox shot={lightboxShot} onClose={() => setLightboxShot(null)} />
    </div>
  );
}
