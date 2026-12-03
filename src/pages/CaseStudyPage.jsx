import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import ArchitectureDiagram from "../components/ArchitectureDiagram.jsx";
import Contact from "../components/Contact.jsx";
import { caseStudies } from "../data/caseStudies.js";
import { useRouter } from "../utils/router.js";

const TOC_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "audience", label: "Who it is for" },
  { id: "built", label: "What I built" },
  { id: "decisions", label: "Key decisions & trade-offs" },
  { id: "architecture", label: "Architecture" },
  { id: "quality", label: "Quality" },
  { id: "results", label: "Results so far" },
  { id: "next", label: "What is next" },
  { id: "contact", label: "Contact" },
];

export default function CaseStudyPage({ slug }) {
  const { navigate } = useRouter();
  const study = caseStudies[slug] || caseStudies.buildcalcs;
  const otherSlug = slug === "buildcalcs" ? "schoolos-ai" : "buildcalcs";
  const otherStudy = caseStudies[otherSlug];

  const handleNav = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  return (
    <div className="nb-page-enter">
      {/* Case Study Masthead & Overview */}
      <section id="overview" className="py-8 sm:py-12">
        <div className="nb-container">
          <a
            href="/#work"
            onClick={(e) => handleNav(e, "/#work")}
            className="nb-link inline-flex min-h-[2.75rem] items-center gap-2 text-[0.9375rem]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>All selected work</span>
          </a>

          <p className="nb-mono mt-4 text-[var(--accent)]">
            Case Study {study.index} · {study.status}
          </p>

          <h1 className="mt-2 max-w-[26ch] text-[length:var(--text-h1)] leading-[1.08] tracking-[-0.024em]">
            {study.headline}
          </h1>

          <p className="mt-4 max-w-[64ch] text-[length:var(--text-lead)] leading-[1.58] text-[var(--text-secondary)]">
            {study.subtitle}
          </p>

          {/* Overview Spec Ledger */}
          <dl className="nb-surface mt-7 grid gap-5 rounded-md p-5 sm:grid-cols-2 lg:grid-cols-4 sm:p-6">
            <div>
              <dt className="nb-mono text-[var(--text-muted)]">Role</dt>
              <dd className="m-0 mt-1 text-[0.9375rem] font-medium text-[var(--text-ink)]">
                {study.role}
              </dd>
            </div>
            <div>
              <dt className="nb-mono text-[var(--text-muted)]">Timeline</dt>
              <dd className="m-0 mt-1 text-[0.9375rem] font-medium text-[var(--text-ink)]">
                {study.timeline}
              </dd>
            </div>
            <div>
              <dt className="nb-mono text-[var(--text-muted)]">Stack</dt>
              <dd className="m-0 mt-1 text-[0.9375rem] text-[var(--text-secondary)]">
                {study.stack.join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="nb-mono text-[var(--text-muted)]">Links</dt>
              <dd className="m-0 mt-1 flex flex-wrap gap-x-4 gap-y-1">
                {study.links.map((link) => (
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
                ))}
              </dd>
            </div>
          </dl>

          {/* Primary Desktop Product Screenshot */}
          <figure className="nb-surface m-0 mt-8 overflow-hidden rounded-md p-3 sm:p-5">
            <picture>
              <source srcSet={study.screenshots.hero.avif} type="image/avif" />
              <img
                src={study.screenshots.hero.webp}
                alt={study.screenshots.hero.alt}
                width={study.screenshots.hero.width}
                height={study.screenshots.hero.height}
                fetchPriority="high"
                decoding="async"
                className="aspect-[16/10] h-auto w-full rounded-sm border border-[var(--border-hairline)] object-cover object-top"
              />
            </picture>
            <figcaption className="nb-mono mt-3 text-[var(--text-muted)]">
              {study.screenshots.hero.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Main Case Study Body + Sticky TOC */}
      <div className="border-t border-[var(--border-hairline)] py-10 sm:py-14">
        <div className="nb-container grid gap-10 lg:grid-cols-[14.5rem_1fr] lg:items-start lg:gap-14">
          <nav
            aria-label="Case study sections"
            className="hidden lg:sticky lg:top-24 lg:block"
          >
            <p className="nb-mono mb-3 text-[var(--text-muted)]">On this page</p>
            <ul className="m-0 list-none space-y-1 border-l border-[var(--border-hairline)] p-0 pl-3">
              {TOC_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-[2.75rem] items-center text-[0.9375rem] text-[var(--text-secondary)] no-underline hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="min-w-0 space-y-12 sm:space-y-14">
            {/* 1. Problem */}
            <section id="problem" className="scroll-mt-24">
              <p className="nb-mono text-[var(--accent)]">01 · Problem</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">Why it needed to exist</h2>
              <div className="mt-4 max-w-[65ch] space-y-4 text-[1rem] leading-[1.68] text-[var(--text-secondary)]">
                {study.problem.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>

            {/* 2. Who it is for */}
            <section id="audience" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">02 · Audience</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">Who it is for</h2>
              <div className="mt-4 max-w-[65ch] space-y-4 text-[1rem] leading-[1.68] text-[var(--text-secondary)]">
                {study.whoItIsFor.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>

            {/* 3. What I built + Secondary & Mobile Screenshots */}
            <section id="built" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">03 · Scope</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">What I built</h2>
              <ul className="mt-4 max-w-[65ch] space-y-3 pl-5 text-[1rem] leading-[1.65] text-[var(--text-secondary)]">
                {study.whatIBuilt.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="mt-8 grid gap-6 md:grid-cols-[1.45fr_0.55fr] md:items-start">
                <figure className="nb-surface m-0 overflow-hidden rounded-md p-3">
                  <picture>
                    <source srcSet={study.screenshots.detail.avif} type="image/avif" />
                    <img
                      src={study.screenshots.detail.webp}
                      alt={study.screenshots.detail.alt}
                      width={study.screenshots.detail.width}
                      height={study.screenshots.detail.height}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] h-auto w-full rounded-sm border border-[var(--border-hairline)] object-cover object-top"
                    />
                  </picture>
                  <figcaption className="nb-mono mt-2.5 text-[var(--text-muted)]">
                    {study.screenshots.detail.caption}
                  </figcaption>
                </figure>

                <figure className="nb-surface m-0 mx-auto max-w-[16rem] overflow-hidden rounded-md p-3 md:max-w-none">
                  <picture>
                    <source srcSet={study.screenshots.mobile.avif} type="image/avif" />
                    <img
                      src={study.screenshots.mobile.webp}
                      alt={study.screenshots.mobile.alt}
                      width={study.screenshots.mobile.width}
                      height={study.screenshots.mobile.height}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full rounded-sm border border-[var(--border-hairline)] object-cover object-top"
                    />
                  </picture>
                  <figcaption className="nb-mono mt-2.5 text-[var(--text-muted)]">
                    {study.screenshots.mobile.caption}
                  </figcaption>
                </figure>
              </div>
            </section>

            {/* 4. Key decisions and trade-offs */}
            <section id="decisions" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">04 · Engineering Judgment</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">Key decisions and trade-offs</h2>
              <div className="mt-5 space-y-5">
                {study.decisions.map((decision) => (
                  <div key={decision.title} className="nb-surface rounded-md p-5 sm:p-6">
                    <h3 className="text-[1.15rem] font-medium text-[var(--text-ink)]">
                      {decision.title}
                    </h3>
                    <p className="mt-2 max-w-[65ch] text-[1rem] leading-[1.64] text-[var(--text-secondary)]">
                      {decision.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Architecture (SVG Diagram) */}
            <section id="architecture" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">05 · System Design</p>
              <h2 className="mt-1.5 mb-5 text-[length:var(--text-h2)]">Architecture</h2>
              <ArchitectureDiagram type={study.diagramType} />
            </section>

            {/* 6. Quality */}
            <section id="quality" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">06 · Verification</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">
                Quality: tests, accessibility, and performance
              </h2>
              <ul className="mt-4 max-w-[65ch] space-y-3 pl-5 text-[1rem] leading-[1.65] text-[var(--text-secondary)]">
                {study.quality.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            {/* 7. Results so far */}
            <section id="results" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">07 · Outcomes</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">Results so far</h2>
              <ul className="mt-4 max-w-[65ch] space-y-3 pl-5 text-[1rem] leading-[1.65] text-[var(--text-secondary)]">
                {study.results.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            {/* 8. What is next */}
            <section id="next" className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10">
              <p className="nb-mono text-[var(--accent)]">08 · Roadmap</p>
              <h2 className="mt-1.5 text-[length:var(--text-h2)]">What is next</h2>
              <ul className="mt-4 max-w-[65ch] space-y-3 pl-5 text-[1rem] leading-[1.65] text-[var(--text-secondary)]">
                {study.whatsNext.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {/* Sibling Case Study Navigation */}
              <div className="nb-surface mt-10 flex flex-col justify-between gap-4 rounded-md p-5 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <p className="nb-mono text-[var(--text-muted)]">Next case study</p>
                  <p className="mt-1 font-editorial text-[1.25rem] text-[var(--text-ink)]">
                    {otherStudy.headline}
                  </p>
                </div>
                <a
                  href={otherStudy.route}
                  onClick={(e) => handleNav(e, otherStudy.route)}
                  className="nb-btn-secondary shrink-0"
                >
                  <span>Read {otherStudy.name}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </section>
          </article>
        </div>
      </div>

      {/* Contact section reachable directly on every case study */}
      <Contact defaultTopic={study.name} sectionIndex="09 — Contact" />
    </div>
  );
}
