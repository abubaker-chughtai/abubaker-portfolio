import { metrics } from "../data/metrics.js";

const bc = metrics.buildcalcs;

function DotGridPattern({ id }) {
  return (
    <defs>
      <pattern id={id} width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="0.9" fill="var(--border-hairline)" />
      </pattern>
    </defs>
  );
}

export default function ArchitectureDiagram({ type }) {
  if (type === "buildcalcs") {
    return (
      <figure className="m-0 rounded-[4px] border border-[var(--border-neutral)] bg-[var(--bg-surface)] p-4 sm:p-6">
        {/* Desktop SVG */}
        <svg
          role="img"
          aria-labelledby="bc-arch-title bc-arch-desc"
          viewBox="0 0 860 270"
          className="hidden h-auto w-full sm:block"
        >
          <title id="bc-arch-title">BuildCalcs System Architecture</title>
          <desc id="bc-arch-desc">
            Pure TypeScript estimator modules drive {bc.calculators} calculators, {bc.guides} guides, and worked-example diagrams in the Next.js web application on Cloudflare Pages and D1, verified by {bc.unitTestsFormatted} Vitest unit tests and {bc.e2eTests} Playwright E2E tests.
          </desc>
          <DotGridPattern id="bc-dot-grid" />
          <rect x="0" y="0" width="860" height="270" rx="6" fill="url(#bc-dot-grid)" />

          {/* Box 1: Estimator Core */}
          <rect x="16" y="34" width="230" height="198" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="32" y="64" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">01 · ESTIMATOR CORE</text>
          <text x="32" y="92" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Pure TypeScript Modules</text>
          <text x="32" y="118" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• {bc.calculators} calculators &amp; {bc.guides} guides</text>
          <text x="32" y="140" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• ft-in &amp; metric conversions</text>
          <text x="32" y="162" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Checked vs. PS 20 / maker data</text>
          <rect x="32" y="182" width="198" height="34" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
          <text x="42" y="204" fill="var(--text-ink)" fontFamily="var(--font-mono)" fontSize="12.5">Default baselines locked</text>

          {/* Arrow 1 -> 2 */}
          <line x1="246" y1="112" x2="306" y2="112" stroke="var(--text-muted)" strokeWidth="1.5" />
          <polygon points="306,107 316,112 306,117" fill="var(--text-muted)" />

          {/* Box 2: Next.js Application */}
          <rect x="318" y="34" width="244" height="198" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="334" y="64" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">02 · WEB INTERFACE</text>
          <text x="334" y="92" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Next.js + TypeScript</text>
          <text x="334" y="118" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• {bc.staticPages} static exported pages</text>
          <text x="334" y="140" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Printable &amp; shareable shopping lists</text>
          <text x="334" y="162" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• JSON-LD &amp; CSP headers</text>
          <rect x="334" y="182" width="212" height="34" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
          <text x="344" y="204" fill="var(--text-ink)" fontFamily="var(--font-mono)" fontSize="12.5">{bc.unitTestsFormatted} Vitest · {bc.e2eTests} Playwright</text>

          {/* Arrow 2 -> 3 */}
          <line x1="562" y1="112" x2="622" y2="112" stroke="var(--text-muted)" strokeWidth="1.5" />
          <polygon points="622,107 632,112 622,117" fill="var(--text-muted)" />

          {/* Box 3: Edge Delivery */}
          <rect x="634" y="34" width="210" height="198" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="650" y="64" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">03 · EDGE DELIVERY</text>
          <text x="650" y="92" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Cloudflare Edge</text>
          <text x="650" y="118" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Cloudflare Pages CDN</text>
          <text x="650" y="140" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Cloudflare D1 SQLite edge DB</text>
          <text x="650" y="162" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• A11y · BP · SEO: {bc.lighthouseMobileOtherScore} (Dec 12)</text>
          <rect x="650" y="182" width="178" height="34" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
          <text x="660" y="204" fill="var(--text-ink)" fontFamily="var(--font-mono)" fontSize="12.5">Mobile Perf {bc.lighthouseMobilePerfRange}</text>
        </svg>

        {/* Mobile Stacked SVG (readable at 320px+) */}
        <svg
          role="img"
          aria-label={`BuildCalcs architecture flow from pure TypeScript estimator core (${bc.calculators} calculators, ${bc.guides} guides) to Next.js web app and Cloudflare Pages and D1`}
          viewBox="0 0 340 430"
          className="block h-auto w-full sm:hidden"
        >
          <rect x="10" y="10" width="320" height="118" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="24" y="36" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">01 · ESTIMATOR CORE</text>
          <text x="24" y="62" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Pure TypeScript Modules</text>
          <text x="24" y="86" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">{bc.calculators} tools · {bc.guides} guides · PS 20</text>
          <text x="24" y="110" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="12.5">Pure TS + locked baselines</text>

          <line x1="170" y1="128" x2="170" y2="152" stroke="var(--text-muted)" strokeWidth="1.5" />
          <polygon points="165,150 170,158 175,150" fill="var(--text-muted)" />

          <rect x="10" y="160" width="320" height="118" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="24" y="186" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">02 · WEB INTERFACE &amp; QA</text>
          <text x="24" y="212" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Next.js + TypeScript UI</text>
          <text x="24" y="236" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">Printable shopping lists · axe 0</text>
          <text x="24" y="260" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="12.5">{bc.unitTestsFormatted} Vitest · {bc.e2eTests} Playwright E2E</text>

          <line x1="170" y1="278" x2="170" y2="302" stroke="var(--text-muted)" strokeWidth="1.5" />
          <polygon points="165,300 170,308 175,300" fill="var(--text-muted)" />

          <rect x="10" y="310" width="320" height="110" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="24" y="336" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">03 · EDGE DELIVERY</text>
          <text x="24" y="362" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Cloudflare Pages &amp; D1</text>
          <text x="24" y="386" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">Static CDN + D1 · A11y/BP/SEO {bc.lighthouseMobileOtherScore}</text>
          <text x="24" y="408" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="12.5">Mobile Perf {bc.lighthouseMobilePerfRange} ({bc.lighthouseAuditDate})</text>
        </svg>

        <figcaption className="nb-mono mt-3 border-t border-[var(--border-hairline)] pt-3 text-[var(--text-muted)]">
          Figure 1 — BuildCalcs web architecture: pure TypeScript formula modules drive calculators, guides, and diagrams on Cloudflare Pages and D1 (the buildcalcs npm package is a separate, standalone JS subset of {metrics.buildcalcsNpm.estimatorCount} estimators).
        </figcaption>
      </figure>
    );
  }

  if (type === "skybizz") {
    return (
      <figure className="m-0 rounded-[4px] border border-[var(--border-neutral)] bg-[var(--bg-surface)] p-4 sm:p-6">
        {/* Desktop SVG */}
        <svg
          role="img"
          aria-labelledby="sb-arch-title sb-arch-desc"
          viewBox="0 0 860 284"
          className="hidden h-auto w-full sm:block"
        >
          <title id="sb-arch-title">SkyBizz Product Line Architecture (Separate Codebases)</title>
          <desc id="sb-arch-desc">
            Shared trader workflow specifications inform two separate codebases with distinct infrastructure: SkyBizz Desktop (commercial Electron, React, TypeScript, and local SQLite on one PC with pre-migration backups) and SkyBizz Cloud (in-development multi-tenant Next.js, strict TypeScript, PostgreSQL RLS, and Argon2 web platform with no shared production infrastructure).
          </desc>
          <DotGridPattern id="sb-dot-grid" />
          <rect x="0" y="0" width="860" height="284" rx="6" fill="url(#sb-dot-grid)" />

          {/* Box 1: SkyBizz Desktop */}
          <rect x="16" y="28" width="242" height="226" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="32" y="56" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">01 · DESKTOP (COMMERCIAL)</text>
          <text x="32" y="84" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">SkyBizz Desktop</text>
          <text x="32" y="109" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13">• Separate Electron/React repo</text>
          <text x="32" y="131" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13">• Local SQLite on trader PC</text>
          <text x="32" y="153" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13">• Pre-migration DB backups</text>
          <rect x="32" y="190" width="210" height="44" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
          <text x="42" y="216" fill="var(--text-ink)" fontFamily="var(--font-mono)" fontSize="12">In use · one-time license</text>

          {/* Arrow 2 -> 1 */}
          <line x1="316" y1="141" x2="268" y2="141" stroke="var(--text-muted)" strokeWidth="1.5" />
          <polygon points="268,136 258,141 268,146" fill="var(--text-muted)" />

          {/* Box 2: Shared Domain Spec */}
          <rect x="316" y="28" width="228" height="226" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="332" y="56" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">02 · DOMAIN SPEC</text>
          <text x="332" y="84" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Shared Product Rules</text>
          <text x="332" y="109" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13">• Bills, khata, GRN, petty cash</text>
          <text x="332" y="131" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13">• Owner-first pricing &amp; credit</text>
          <text x="332" y="153" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13">• Distinct runtimes &amp; storage</text>
          <rect x="332" y="190" width="196" height="44" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
          <text x="342" y="216" fill="var(--text-ink)" fontFamily="var(--font-mono)" fontSize="12">Spec only · separate repos</text>

          {/* Arrow 2 -> 3 */}
          <line x1="544" y1="141" x2="592" y2="141" stroke="var(--text-muted)" strokeWidth="1.5" />
          <polygon points="592,136 602,141 592,146" fill="var(--text-muted)" />

          {/* Box 3: SkyBizz Cloud */}
          <rect x="602" y="28" width="242" height="226" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="618" y="56" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">03 · CLOUD (IN DEV)</text>
          <text x="618" y="84" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">SkyBizz Cloud</text>
          <text x="618" y="109" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13">• Separate Next.js/TS repo</text>
          <text x="618" y="131" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13">• PostgreSQL RLS + Argon2</text>
          <text x="618" y="153" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13">• Multi-tenant web ERP</text>
          <rect x="618" y="190" width="210" height="44" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
          <text x="628" y="216" fill="var(--text-ink)" fontFamily="var(--font-mono)" fontSize="12">Active dev · not released</text>
        </svg>

        {/* Mobile Stacked SVG */}
        <svg
          role="img"
          aria-label="SkyBizz product architecture showing shared workflow specifications across separate SkyBizz Desktop (commercial SQLite) and SkyBizz Cloud (in-development PostgreSQL RLS) codebases"
          viewBox="0 0 340 444"
          className="block h-auto w-full sm:hidden"
        >
          <rect x="10" y="10" width="320" height="122" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="24" y="36" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">01 · DOMAIN SPEC</text>
          <text x="24" y="62" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Shared Product Rules</text>
          <text x="24" y="86" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">Bills, khata, GRN, owner-first rules</text>
          <text x="24" y="110" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="12.5">Workflow spec only · separate repos</text>

          <line x1="170" y1="132" x2="170" y2="156" stroke="var(--text-muted)" strokeWidth="1.5" />
          <polygon points="165,154 170,162 175,154" fill="var(--text-muted)" />

          <rect x="10" y="164" width="320" height="122" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="24" y="190" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">02 · DESKTOP (COMMERCIAL)</text>
          <text x="24" y="216" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">SkyBizz Desktop</text>
          <text x="24" y="240" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">Separate Electron + local SQLite app</text>
          <text x="24" y="264" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="12.5">In use · pre-migration backups</text>

          <line x1="170" y1="286" x2="170" y2="310" stroke="var(--text-muted)" strokeWidth="1.5" />
          <polygon points="165,308 170,316 175,308" fill="var(--text-muted)" />

          <rect x="10" y="318" width="320" height="118" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="24" y="344" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">03 · CLOUD (IN DEVELOPMENT)</text>
          <text x="24" y="370" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">SkyBizz Cloud</text>
          <text x="24" y="394" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">Separate Next.js + PostgreSQL RLS app</text>
          <text x="24" y="418" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="12.5">Active dev · not commercially released</text>
        </svg>

        <figcaption className="nb-mono mt-3 border-t border-[var(--border-hairline)] pt-3 text-[var(--text-muted)]">
          Figure 1 — SkyBizz product line: shared domain workflows across two separate codebases and runtimes—SkyBizz Desktop (commercial SQLite app) and SkyBizz Cloud (in-development multi-tenant web ERP, no shared production infrastructure).
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="m-0 rounded-[4px] border border-[var(--border-neutral)] bg-[var(--bg-surface)] p-4 sm:p-6">
      {/* Desktop SVG */}
      <svg
        role="img"
        aria-labelledby="so-arch-title so-arch-desc"
        viewBox="0 0 860 280"
        className="hidden h-auto w-full sm:block"
      >
        <title id="so-arch-title">SchoolOS AI Multi-School Architecture</title>
        <desc id="so-arch-desc">
          Role-scoped portals and biometric attendance devices connect through Next.js and TypeScript on Vercel to a shared Supabase PostgreSQL database with Row-Level Security policies for authenticated queries, nightly backups, and a role-scoped trilingual AI assistant.
        </desc>
        <DotGridPattern id="so-dot-grid" />
        <rect x="0" y="0" width="860" height="280" rx="6" fill="url(#so-dot-grid)" />

        {/* Box 1: Roles & Devices */}
        <rect x="16" y="30" width="234" height="216" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
        <text x="32" y="60" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">01 · ROLES &amp; TERMINALS</text>
        <text x="32" y="88" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">6 School Portals + Devices</text>
        <text x="32" y="114" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Owner, Principal, Accountant</text>
        <text x="32" y="136" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Teacher, Parent &amp; Student</text>
        <text x="32" y="158" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Fingerprint attendance sync</text>
        <rect x="32" y="186" width="202" height="40" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="42" y="211" fill="var(--text-ink)" fontFamily="var(--font-mono)" fontSize="12.5">+ Super Admin Console</text>

        {/* Arrow 1 -> 2 */}
        <line x1="250" y1="138" x2="306" y2="138" stroke="var(--text-muted)" strokeWidth="1.5" />
        <polygon points="306,133 316,138 306,143" fill="var(--text-muted)" />

        {/* Box 2: Application & AI Layer */}
        <rect x="318" y="30" width="248" height="216" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
        <text x="334" y="60" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">02 · APP &amp; AI LAYER</text>
        <text x="334" y="88" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Next.js + TypeScript (Vercel)</text>
        <text x="334" y="114" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Admissions, PKR fees &amp; challans</text>
        <text x="334" y="136" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Timetable, diary, exams, notices</text>
        <text x="334" y="158" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Role-scoped AI assistant</text>
        <rect x="334" y="186" width="216" height="40" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="344" y="211" fill="var(--text-ink)" fontFamily="var(--font-mono)" fontSize="12.5">English · Urdu · Roman Urdu</text>

        {/* Arrow 2 -> 3 */}
        <line x1="566" y1="138" x2="622" y2="138" stroke="var(--text-muted)" strokeWidth="1.5" />
        <polygon points="622,133 632,138 622,143" fill="var(--text-muted)" />

        {/* Box 3: Multi-Tenant Data */}
        <rect x="634" y="30" width="210" height="216" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
        <text x="650" y="60" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">03 · TENANT DATA</text>
        <text x="650" y="88" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Supabase PostgreSQL</text>
        <text x="650" y="114" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Multi-school single DB</text>
        <text x="650" y="136" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Row-Level Security (RLS)</text>
        <text x="650" y="158" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Role-based access (RBAC)</text>
        <rect x="650" y="186" width="178" height="40" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="660" y="211" fill="var(--text-ink)" fontFamily="var(--font-mono)" fontSize="12.5">Backups · Monitoring</text>
      </svg>

      {/* Mobile Stacked SVG */}
      <svg
        role="img"
        aria-label="SchoolOS AI architecture flow from 6 school role portals and fingerprint devices to Next.js on Vercel and Supabase PostgreSQL with Row-Level Security"
        viewBox="0 0 340 436"
        className="block h-auto w-full sm:hidden"
      >
        <rect x="10" y="10" width="320" height="118" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
        <text x="24" y="36" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">01 · ROLES &amp; TERMINALS</text>
        <text x="24" y="62" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">6 School Portals + Devices</text>
        <text x="24" y="86" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">Owner, Principal, Accountant, Staff</text>
        <text x="24" y="110" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="12.5">Parent/Student + Biometric sync</text>

        <line x1="170" y1="128" x2="170" y2="152" stroke="var(--text-muted)" strokeWidth="1.5" />
        <polygon points="165,150 170,158 175,150" fill="var(--text-muted)" />

        <rect x="10" y="160" width="320" height="118" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
        <text x="24" y="186" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">02 · APP &amp; AI LAYER</text>
        <text x="24" y="212" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Next.js + TypeScript (Vercel)</text>
        <text x="24" y="236" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">PKR challans · Admissions · Results</text>
        <text x="24" y="260" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="12.5">AI: English, Urdu &amp; Roman Urdu</text>

        <line x1="170" y1="278" x2="170" y2="302" stroke="var(--text-muted)" strokeWidth="1.5" />
        <polygon points="165,300 170,308 175,300" fill="var(--text-muted)" />

        <rect x="10" y="310" width="320" height="116" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
        <text x="24" y="336" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">03 · MULTI-SCHOOL DATA</text>
        <text x="24" y="362" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Supabase PostgreSQL + RLS</text>
        <text x="24" y="386" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">PostgreSQL RLS &amp; RBAC policies</text>
        <text x="24" y="410" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="12.5">Automated tests &amp; nightly backups</text>
      </svg>

      <figcaption className="nb-mono mt-3 border-t border-[var(--border-hairline)] pt-3 text-[var(--text-muted)]">
        Figure 1 — Multi-school architecture scoping tenant and role access on authenticated queries via PostgreSQL Row-Level Security.
      </figcaption>
    </figure>
  );
}
