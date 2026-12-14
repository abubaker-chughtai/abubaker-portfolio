export default function ArchitectureDiagram({ type }) {
  if (type === "buildcalcs") {
    return (
      <figure className="nb-surface m-0 rounded-md p-4 sm:p-6">
        {/* Desktop SVG */}
        <svg
          role="img"
          aria-labelledby="bc-arch-title bc-arch-desc"
          viewBox="0 0 860 270"
          className="hidden h-auto w-full sm:block"
        >
          <title id="bc-arch-title">BuildCalcs System Architecture</title>
          <desc id="bc-arch-desc">
            Pure TypeScript estimator modules feed both the Next.js web application on Cloudflare Pages and D1 and the open-source buildcalcs npm package, verified by 1,129 Vitest unit tests and 147 Playwright E2E tests.
          </desc>

          {/* Box 1: Estimator Core */}
          <rect x="16" y="34" width="230" height="198" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="32" y="64" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">01 · ESTIMATOR CORE</text>
          <text x="32" y="92" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Pure TypeScript Modules</text>
          <text x="32" y="118" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• 48 calculators &amp; 41 guides</text>
          <text x="32" y="140" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• ft-in &amp; metric conversions</text>
          <text x="32" y="162" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Checked vs. PS 20 / maker data</text>
          <rect x="32" y="182" width="198" height="34" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
          <text x="42" y="204" fill="var(--text-ink)" fontFamily="var(--font-mono)" fontSize="12.5">npm: buildcalcs v0.1.1</text>

          {/* Arrow 1 -> 2 */}
          <line x1="246" y1="112" x2="306" y2="112" stroke="var(--text-muted)" strokeWidth="1.5" />
          <polygon points="306,107 316,112 306,117" fill="var(--text-muted)" />

          {/* Box 2: Next.js Application */}
          <rect x="318" y="34" width="244" height="198" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="334" y="64" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">02 · WEB INTERFACE</text>
          <text x="334" y="92" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Next.js + TypeScript</text>
          <text x="334" y="118" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Static prerendered calculator routes</text>
          <text x="334" y="140" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Printable &amp; shareable shopping lists</text>
          <text x="334" y="162" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• JSON-LD &amp; strict CSP headers</text>
          <rect x="334" y="182" width="212" height="34" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
          <text x="344" y="204" fill="var(--text-ink)" fontFamily="var(--font-mono)" fontSize="12.5">1,129 Vitest · 147 Playwright</text>

          {/* Arrow 2 -> 3 */}
          <line x1="562" y1="112" x2="622" y2="112" stroke="var(--text-muted)" strokeWidth="1.5" />
          <polygon points="622,107 632,112 622,117" fill="var(--text-muted)" />

          {/* Box 3: Edge Delivery */}
          <rect x="634" y="34" width="210" height="198" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="650" y="64" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">03 · EDGE DELIVERY</text>
          <text x="650" y="92" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Cloudflare Edge</text>
          <text x="650" y="118" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Cloudflare Pages CDN</text>
          <text x="650" y="140" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Cloudflare D1 SQLite edge DB</text>
          <text x="650" y="162" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Web3Forms contact pipeline</text>
          <rect x="650" y="182" width="178" height="34" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
          <text x="660" y="204" fill="var(--text-ink)" fontFamily="var(--font-mono)" fontSize="12.5">Lighthouse 96–100</text>
        </svg>

        {/* Mobile Stacked SVG (readable at 320px+) */}
        <svg
          role="img"
          aria-label="BuildCalcs architecture flow from pure TypeScript estimator core to Next.js web app and Cloudflare Pages and D1"
          viewBox="0 0 340 430"
          className="block h-auto w-full sm:hidden"
        >
          <rect x="10" y="10" width="320" height="118" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="24" y="36" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">01 · ESTIMATOR CORE</text>
          <text x="24" y="62" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Pure TypeScript Modules</text>
          <text x="24" y="86" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">48 tools &amp; 41 guides · PS 20</text>
          <text x="24" y="110" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="12.5">Also published as npm: buildcalcs</text>

          <line x1="170" y1="128" x2="170" y2="152" stroke="var(--text-muted)" strokeWidth="1.5" />
          <polygon points="165,150 170,158 175,150" fill="var(--text-muted)" />

          <rect x="10" y="160" width="320" height="118" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="24" y="186" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">02 · WEB INTERFACE &amp; QA</text>
          <text x="24" y="212" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Next.js + TypeScript UI</text>
          <text x="24" y="236" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">Printable shopping lists · axe 0</text>
          <text x="24" y="260" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="12.5">1,129 Vitest · 147 Playwright E2E</text>

          <line x1="170" y1="278" x2="170" y2="302" stroke="var(--text-muted)" strokeWidth="1.5" />
          <polygon points="165,300 170,308 175,300" fill="var(--text-muted)" />

          <rect x="10" y="310" width="320" height="110" rx="6" fill="var(--bg-paper)" stroke="var(--border-strong)" />
          <text x="24" y="336" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="13">03 · EDGE DELIVERY</text>
          <text x="24" y="362" fill="var(--text-ink)" fontFamily="var(--font-sans)" fontWeight="600" fontSize="16">Cloudflare Pages &amp; D1</text>
          <text x="24" y="386" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">Static edge CDN + D1 SQLite</text>
          <text x="24" y="408" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="12.5">Lighthouse 96–100 · No login wall</text>
        </svg>

        <figcaption className="nb-mono mt-3 border-t border-[var(--border-hairline)] pt-3 text-[var(--text-muted)]">
          Figure 1 — Shared pure-TypeScript estimator core powering both buildcalcs.app and the open-source npm package.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="nb-surface m-0 rounded-md p-4 sm:p-6">
      {/* Desktop SVG */}
      <svg
        role="img"
        aria-labelledby="so-arch-title so-arch-desc"
        viewBox="0 0 860 280"
        className="hidden h-auto w-full sm:block"
      >
        <title id="so-arch-title">SchoolOS AI Multi-School Architecture</title>
        <desc id="so-arch-desc">
          Role-scoped portals and biometric attendance devices connect through Next.js and TypeScript on Vercel to a shared Supabase PostgreSQL database protected by Row-Level Security, nightly backups, and a grounded trilingual AI assistant.
        </desc>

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
        <text x="334" y="158" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">• Grounded SchoolOS AI assistant</text>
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
        <text x="24" y="386" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="13.5">Row-Level Security &amp; RBAC policies</text>
        <text x="24" y="410" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="12.5">Automated tests &amp; nightly backups</text>
      </svg>

      <figcaption className="nb-mono mt-3 border-t border-[var(--border-hairline)] pt-3 text-[var(--text-muted)]">
        Figure 1 — Multi-school architecture enforcing tenant and role boundaries in PostgreSQL Row-Level Security.
      </figcaption>
    </figure>
  );
}
