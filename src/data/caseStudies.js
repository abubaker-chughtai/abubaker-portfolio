import { metrics } from "./metrics.js";

const bc = metrics.buildcalcs;
const npmPkg = metrics.buildcalcsNpm;

export const caseStudies = {
  buildcalcs: {
    slug: "buildcalcs",
    route: "/work/buildcalcs/",
    index: "01",
    name: "BuildCalcs",
    headline: "BuildCalcs — Free DIY Material Calculators",
    subtitle:
      `${bc.calculators} free home-improvement calculators and ${bc.guides} guides with feet-and-inches input, metric mode, and printable shopping lists—backed by ${bc.unitTestsFormatted} unit tests and ${bc.e2eTests} end-to-end tests.`,
    seoTitle: "BuildCalcs Case Study — Abubaker Chughtai",
    seoDescription:
      `How I built BuildCalcs: ${bc.calculators} calculators & ${bc.guides} guides in Next.js and TypeScript with ${bc.unitTestsFormatted} unit tests and ${bc.e2eTests} E2E tests.`,
    ogImage: "https://abubakerchughtai.me/og/work-buildcalcs.png",
    role: bc.role,
    periodLine: `${bc.role} · Nov 2026 — Present`,
    year: "Nov 2026 — Present",
    timeline: "Nov 2026 — Present",
    status: bc.status,
    statusTone: "live",
    windowLabel: "buildcalcs.app",
    resultsKicker: "Verified Proof & Status",
    resultsTitle: "Engineering proof & current status",
    resultsTocLabel: "Verified proof",
    stack: [
      "Next.js",
      "TypeScript",
      "Cloudflare Pages",
      "Cloudflare D1",
      "Vitest",
      "Playwright",
    ],
    outcomeOneLiner:
      `Homeowners often misestimate construction materials and make extra store trips. I built a free Next.js and TypeScript platform with ${bc.calculators} calculators and ${bc.guides} guides backed by manufacturer data, live at buildcalcs.app.`,
    cardEvidence: [
      { label: "Catalog", value: `${bc.calculators} calculators · ${bc.guides} guides` },
      { label: "Test suite", value: `${bc.unitTestsFormatted} unit · ${bc.e2eTests} E2E tests` },
      {
        label: `Lighthouse (${bc.lighthouseAuditDate})`,
        value: `Mobile Perf ${bc.lighthouseMobilePerfRange} · A11y/BP/SEO ${bc.lighthouseMobileOtherScore}`,
      },
    ],
    executiveSummary: [
      {
        label: "Problem",
        value:
          "Homeowners rely on generic unit converters that ignore retail bag yields, dressed lumber sizes, and job-site waste.",
      },
      {
        label: "My contribution",
        value: `Engineered all ${bc.calculators} TypeScript calculators, ${bc.guides} MDX guides, dual ft-in/metric UI, diagrams, and automated QA.`,
      },
      {
        label: "Verified status",
        value: `Live at buildcalcs.app: ${bc.unitTestsFormatted} unit + ${bc.e2eTests} E2E tests (Dec 16), Mobile Perf ${bc.lighthouseMobilePerfRange} & A11y/BP/SEO ${bc.lighthouseMobileOtherScore} (Dec 12).`,
      },
    ],
    proofNote:
      "Scope distinction: test counts, Lighthouse scores, independent formula checks, and Google Search Console indexing verify engineering reliability and search readiness only—they do not represent user traffic, adoption, or revenue.",
    demoIntro:
      `Every number rendered below comes from one pure TypeScript formula engine—verified by ${bc.unitTestsFormatted} unit tests across ${bc.unitTestFiles} files so the live homepage, calculator result (2.72 cu yd / 123 80-lb bags), and worked-example diagram stay identical across static deployments.`,
    metricChips: [
      `${bc.calculators} calculators`,
      `${bc.guides} guides`,
      `${bc.unitTestsFormatted} unit tests`,
      `${bc.e2eTests} E2E tests`,
      `Mobile Perf ${bc.lighthouseMobilePerfRange} (${bc.lighthouseAuditDate})`,
      `A11y · BP · SEO ${bc.lighthouseMobileOtherScore}`,
    ],
    links: [
      { label: "Visit buildcalcs.app", href: "https://buildcalcs.app", primary: true },
      { label: `npm package (v${npmPkg.version})`, href: "https://www.npmjs.com/package/buildcalcs" },
      { label: "GitHub (buildcalcs-js)", href: "https://github.com/abubaker-chughtai/buildcalcs-js" },
    ],
    screenshots: {
      hero: {
        avif: "/images/work/buildcalcs-desktop.avif",
        webp: "/images/work/buildcalcs-desktop.webp",
        width: 1280,
        height: 800,
        windowLabel: "buildcalcs.app · Live public product",
        badge: "Live web export",
        alt: "BuildCalcs public homepage at 1280 by 800 showing the hero search, 20 by 10 ft concrete slab preview, and the first row of category cards for Decking, Concrete and Masonry, and Flooring",
        caption: "Live homepage (buildcalcs.app) — search bar, interactive slab preview, and category directory.",
      },
      detail: {
        avif: "/images/work/buildcalcs-calculator-desktop.avif",
        webp: "/images/work/buildcalcs-calculator-desktop.webp",
        width: 1280,
        height: 800,
        windowLabel: "buildcalcs.app · Concrete Slab Calculator",
        badge: "Working calculator output",
        alt: "BuildCalcs Concrete Slab Calculator showing dimension inputs in feet and inches, Feet/Meters toggle, and a shopping list of 123 80-lb bags or 2.72 cubic yards",
        caption: "Concrete Slab Calculator output — 20 × 10 ft at 4 in thickness computes 2.72 cu yd (123 80-lb bags) with ft-in/metric toggle.",
      },
      diagram: {
        avif: "/images/work/buildcalcs-diagram-desktop.avif",
        webp: "/images/work/buildcalcs-diagram-desktop.webp",
        width: 1280,
        height: 800,
        windowLabel: "buildcalcs.app · Worked-example diagram",
        badge: "Generated from formula engine",
        alt: "BuildCalcs Tile Calculator worked-example diagram showing a to-scale 12 by 10 ft room floor plan with 12 by 12 inch tiles, 1/8 inch grout joints, and shaded perimeter cut edges requiring 130 tiles or 9 boxes",
        caption: "Tile Calculator worked-example diagram — generated directly from the TypeScript engine with automated label/glyph QA.",
      },
      mobile: {
        avif: "/images/work/buildcalcs-mobile.avif",
        webp: "/images/work/buildcalcs-mobile.webp",
        width: 540,
        height: 1168,
        windowLabel: "buildcalcs.app · Mobile view",
        badge: "Hardware-aisle mobile UI",
        alt: "BuildCalcs Concrete Slab Calculator on mobile showing Feet/Meters toggle, length/width/thickness inputs, and sticky 123 bags shopping list bar",
        caption: "Mobile view engineered for hardware-store aisles with a sticky shopping list summary.",
      },
    },
    problem: [
      "Homeowners planning concrete, decking, fencing, flooring, painting, or landscaping work usually guess quantities—or rely on generic geometry converters that ignore retail packaging and site waste.",
      "Forgetting dressed lumber dimensions, post-hole displacement, rebar lap splices, or 60 lb and 80 lb pre-mixed bag yields leads directly to mid-project hardware runs or unreturnable over-orders.",
    ],
    myRole: [
      `Sole creator and full-stack developer: researched building standards (PS 20, AWC DCA 6) and manufacturer datasheets, authored ${bc.calculators} calculator modules and ${bc.guides} MDX guides (${bc.categoryHubs} hubs, ${bc.staticPages} exported static pages), and built the responsive UI.`,
      "Built dual ft-in and metric modes, dimension or area inputs, preset sizes, to-scale worked diagrams, and printable store shopping lists.",
      `Maintains ${bc.unitTestsFormatted} Vitest unit tests (${bc.unitTestFiles} files) checking guide parity, cross-calculator consistency, and frozen defaults, plus ${bc.e2eTests} Playwright + axe end-to-end tests across Cloudflare Pages and D1.`,
      `Published ${npmPkg.packageName} (v${npmPkg.version}) separately on npm—a standalone zero-dependency JS subset of ${npmPkg.estimatorCount} US-customary estimators decoupled from the main web app.`,
    ],
    decisions: [
      {
        title: "One TypeScript engine driving UI, guides, and diagrams",
        detail:
          "Every displayed figure, quick answer, worked diagram, and MDX guide reads from the same pure TypeScript formula modules checked against PS 20, AWC DCA 6, and manufacturer specifications.",
        alternative:
          "Maintaining hand-authored numbers inside MDX guides—rejected because changing one waste factor silently desyncs guides from calculator outputs.",
      },
      {
        title: "Zero-gate static pages on Cloudflare Pages + D1",
        detail:
          `Exporting ${bc.staticPages} static Next.js routes to Cloudflare edge with lightweight D1 state keeps mobile loads fast on cellular connections (Perf ${bc.lighthouseMobilePerfRange}, A11y/BP/SEO ${bc.lighthouseMobileOtherScore} on ${bc.lighthouseAuditDate}).`,
        alternative:
          "SSR sessions or mandatory accounts—rejected because hardware-aisle visitors bounce before signing in.",
      },
      {
        title: "Retail packaging outputs instead of abstract decimals",
        detail:
          "Converting raw volume into actionable retail units ('2.72 cubic yards or 123 80-lb bags')—with 60 lb options—tells shoppers what to load rather than forcing mental math.",
        alternative:
          "Displaying raw cubic yards or square feet alone—simpler to maintain, but unhelpful at checkout.",
      },
    ],
    diagramType: "buildcalcs",
    challenges: [
      {
        title: `Keeping ${bc.calculators} calculators, ${bc.guides} guides, and worked diagrams aligned`,
        challenge:
          "One material assumption (bag yield, grout ratio, overlap) often appears in six places across UI panels, tables, and diagrams.",
        solution:
          "Added guide-to-calculator parity tests, cross-calculator consistency tests, frozen default baselines, and pre-rasterization SVG label checks so any drift breaks the build immediately.",
      },
      {
        title: "Rounding stability across feet-inches and metric units",
        challenge:
          "Converting fractional ft-in inputs to metric dimensions, applying waste percentages, and rounding whole bags or boxes risks subtle boundary discrepancies.",
        solution:
          `Locked pure estimator functions and exact conversion boundaries inside ${bc.unitTestsFormatted} Vitest tests covering both US-customary and metric defaults.`,
      },
      {
        title: `Scaling to ${bc.staticPages} static routes without Lighthouse or axe regressions`,
        challenge:
          "Shipping composite numeric inputs, worked SVG diagrams, and rich content without bloating client bundles or breaking keyboard navigation.",
        solution:
          `Rendered all tools statically, enforced 44 px minimum touch targets, and gated releases on ${bc.e2eTests} Playwright + axe checks with zero hard content-audit failures.`,
      },
    ],
    results: [
      `Live public web app (buildcalcs.app): ${bc.calculators} calculators, ${bc.guides} MDX guides, ${bc.categoryHubs} hubs, and ${bc.staticPages} exported static pages.`,
      `Dec 16, 2026 release verification: ${bc.unitTestsFormatted} Vitest unit tests passing across ${bc.unitTestFiles} files, ${bc.e2eTests} Playwright E2E tests passing, 0 hard content-audit failures, and ${bc.axeViolations} axe violations.`,
      `Independent math check (${bc.formulaAuditDate}): all ${bc.calculators} default scenarios recomputed from first principles with exact agreement across results, quick answers, worked examples, and diagrams.`,
      `Mobile Lighthouse (${bc.lighthouseAuditDate} static audit across ${bc.lighthouseTestedRoutes} routes): Performance ${bc.lighthouseMobilePerfRange} (CLS 0), Accessibility ${bc.lighthouseMobileOtherScore}, Best Practices ${bc.lighthouseMobileOtherScore}, SEO ${bc.lighthouseMobileOtherScore} (not rerun after Dec 16 text/OG edits).`,
      `Search indexing snapshot (${bc.gscAuditDate}): ${bc.gscIndexedUrls} indexed URLs out of ${bc.gscSitemapUrls} sitemap URLs read by Google (${bc.gscSitemapReadDate}; indexing status only, not traffic volume).`,
      `Published ${npmPkg.packageName} (v${npmPkg.version}) on npm & GitHub as a standalone zero-dependency library adapting ${npmPkg.estimatorCount} core US-customary estimators.`,
    ],
    relatedNote: {
      title: "How 1,100+ Tests Keep 48 Calculators Honest",
      route: "/notes/how-tests-keep-48-calculators-honest/",
    },
    whatsNextTitle: "Lessons learned, limitations & next steps",
    reflection: {
      lessons:
        "Defining a shared retail-packaging and multi-unit schema before building the first 10 calculators would have eliminated an early consolidation refactor as the catalog scaled to 48 tools.",
      limitations:
        "Google Search Console search-traffic figures are omitted because exact reporting windows are not verified alongside build metrics, and the Dec 16 content-accuracy release did not rerun Lighthouse.",
      nextSteps:
        "Continue content-accuracy refinements across remodeling guides, add requested estimator tools, and evaluate separately whether to expand the standalone buildcalcs npm package beyond 8 estimators.",
    },
  },

  "schoolos-ai": {
    slug: "schoolos-ai",
    route: "/work/schoolos-ai/",
    index: "02",
    name: "SchoolOS AI",
    headline: "SchoolOS AI — School Management Platform",
    subtitle:
      "A multi-school management platform built for private schools in Pakistan—unifying PKR fees, biometric attendance, academics, family portals, and a trilingual AI assistant ahead of pilot rollout.",
    seoTitle: "SchoolOS AI Case Study — Abubaker Chughtai",
    seoDescription:
      "How I architected SchoolOS AI: multi-school SaaS in Next.js, TypeScript, Supabase PostgreSQL RLS, PKR fee challans, and a trilingual AI assistant.",
    ogImage: "https://abubakerchughtai.me/og/work-schoolos-ai.png",
    role: metrics.schoolos.role,
    periodLine: `${metrics.schoolos.role} · Aug 2026 — Present`,
    year: "Aug 2026 — Present",
    timeline: "Aug 2026 — Present",
    status: metrics.schoolos.status,
    statusTone: "pilot",
    windowLabel: "schoolosai.com · Public Preview",
    resultsKicker: "Pilot Readiness & Status",
    resultsTitle: "Current status & readiness",
    resultsTocLabel: "Verified status",
    team: {
      text: "Abubaker Chughtai (Co-Founder & Technical Lead) and ",
      links: [
        {
          label: "Muhammad Aazib Shahbaz",
          href: "https://aazibshahbaz.me/work/schoolos-ai",
        },
      ],
      suffix: " (Co-Founder & Product Lead)",
    },
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL (RLS)",
      "Vercel",
      "AI Assistant",
    ],
    outcomeOneLiner:
      "Private schools in Pakistan still manage admissions, biometric attendance, and PKR fee challans on paper and spreadsheets. As Technical Lead, I built the multi-school platform and trilingual AI assistant now preparing its first pilot.",
    cardEvidence: [
      { label: "Architecture", value: "Multi-school PostgreSQL RLS & RBAC" },
      { label: "Operations", value: "6 portals · biometric sync · PKR challans" },
      { label: "Assistant", value: "English, Urdu & Roman Urdu" },
    ],
    executiveSummary: [
      {
        label: "Problem",
        value:
          "Private schools split admissions, fingerprint attendance, and PKR fee challans across manual registers and disconnected spreadsheets.",
      },
      {
        label: "My contribution",
        value:
          "Architected and built the multi-school Next.js + Supabase backend, PostgreSQL RLS isolation, biometric sync, and role-scoped AI assistant.",
      },
      {
        label: "Current status",
        value:
          "Pilot in preparation: public product site live at schoolosai.com; browser platform built with backups and monitoring, no live school metrics claimed yet.",
      },
    ],
    proofNote:
      "Pilot preparation scope: engineering readiness (PostgreSQL RLS policies, automated tenant/role isolation tests, 30-min idle sign-out, nightly encrypted backups) is complete ahead of pilot onboarding. No live school customer or student adoption metrics are claimed prior to launch.",
    demoBadge: "Public product preview · Fictional sample data",
    demoIntro:
      "The screens below are captured from the public product preview (schoolosai.com) using fictional sample figures—they illustrate interface direction rather than live school adoption. Authenticated in-app captures (PKR fee challans, biometric attendance logs, role consoles) are withheld pending sanitized synthetic-data generation.",
    links: [
      { label: "Visit schoolosai.com", href: "https://www.schoolosai.com", primary: true },
    ],
    screenshots: {
      hero: {
        avif: "/images/work/schoolos-desktop.avif",
        webp: "/images/work/schoolos-desktop.webp",
        width: 1280,
        height: 800,
        windowLabel: "schoolosai.com · Public preview",
        badge: "Public product preview · Sample data",
        alt: "SchoolOS AI public homepage preview in light mode showing fictional sample overview and assistant preview",
        caption: "Public product preview (schoolosai.com) — fictional sample school metrics shown; not a live school deployment.",
      },
      detail: {
        avif: "/images/work/schoolos-modules-desktop.avif",
        webp: "/images/work/schoolos-modules-desktop.webp",
        width: 1280,
        height: 800,
        windowLabel: "schoolosai.com · AI Assistant preview",
        badge: "Public product preview · Sample data",
        alt: "SchoolOS AI assistant public product preview showing role-specific operational prompts for owners, principals, accountants, and teachers",
        caption: "Public preview of role-scoped assistant prompts (Owner, Principal, Accountant, Teacher) with cited school record sources.",
      },
      mobile: {
        avif: "/images/work/schoolos-mobile.avif",
        webp: "/images/work/schoolos-mobile.webp",
        width: 540,
        height: 1168,
        windowLabel: "schoolosai.com · Mobile preview",
        badge: "Public product preview · Sample data",
        alt: "SchoolOS AI mobile public product preview highlighting PKR fees, isolated school data, and Urdu/English browser installability",
        caption: "Mobile public preview — installable browser workflow requiring no app-store rollout.",
      },
    },
    problem: [
      "Private schools in Pakistan routinely run admissions, biometric attendance, and monthly PKR fee collection across paper registers, spreadsheets, carbon challan books, and informal chat threads.",
      "Because classroom, attendance, and financial ledgers never share keys, school owners lack a live overview, accountants lose days reconciling unpaid balances, and families wait for manual fee updates.",
    ],
    roleLeadIntro: {
      prefix: "As Co-Founder & Technical Lead, I own architecture, database security, testing, and deployment—partnering with Co-Founder & Product Lead ",
      linkText: "Muhammad Aazib Shahbaz",
      linkHref: "https://aazibshahbaz.me/work/schoolos-ai",
      suffix: ", who leads product vision, Pakistani school workflow research, role permissions design, and release sign-off.",
    },
    myRole: [
      "Built the end-to-end multi-school web platform covering admissions, inquiries, students, teachers, biometric fingerprint attendance sync, timetable, class diary, PKR fee challans, online payments, expenses, exams, report cards, Action Center, and performance views.",
      "Implemented 6 distinct role-scoped workspaces (owner, principal, accountant, office admin, teacher, plus parent and student portals) alongside a platform Super Admin console.",
      "Engineered the trilingual SchoolOS assistant (English, Urdu script, Roman Urdu) constrained to authenticated, role-permitted read queries with visible record citations.",
      "Authored Supabase PostgreSQL Row-Level Security (RLS) policies, immutable audit logs for fee/grade/staff changes, 30-minute staff idle timeout, automated isolation tests, nightly encrypted backups, and error monitoring.",
    ],
    decisions: [
      {
        title: "Shared PostgreSQL schema enforced via Row-Level Security (RLS)",
        detail:
          "Storing schools in one schema with Supabase PostgreSQL RLS binds tenant_id and role policies at the database engine for authenticated sessions—while still requiring strict migration review, automated policy tests, and tight scoping on privileged service-role server routes.",
        alternative:
          "Provisioning one separate database per school—isolated at host level, but adds heavy migration coordination, connection pooling, and backup overhead across dozens of schools.",
      },
      {
        title: "Read-only trilingual AI grounded in school tables",
        detail:
          "Counter and office staff mix English, Urdu, and Roman Urdu. Executing structured read-only queries under the user's permission scope and surfacing record sources lets staff verify every figure in one click.",
        alternative:
          "Rigid menu-only filters or ungrounded chat wrappers—either frustrates non-technical staff or risks fabricating student numbers.",
      },
      {
        title: "Browser-first installable app with per-school rule settings",
        detail:
          "Fee due dates, challan structures, and grading scales live in per-school configuration tables inside an installable browser app so campuses onboard immediately without app-store delays.",
        alternative:
          "Dedicated iOS/Android native clients—higher install friction and slower hotfix turnaround during school fee cycles.",
      },
    ],
    diagramType: "schoolos",
    challenges: [
      {
        title: "Enforcing clean school & family boundaries across overlapping entities",
        challenge:
          "Owners, principals, accountants, teachers, parents, and students read overlapping student and fee tables where a single unscoped query could leak records.",
        solution:
          "Enforced per-table PostgreSQL RLS policies for authenticated access, added audit history for fee/result edits, and gated schema updates behind automated tenant-and-role isolation tests.",
      },
      {
        title: "Supporting trilingual staff queries without schema hallucination",
        challenge:
          "Translating mixed English, Urdu, and Roman Urdu operational questions into accurate aggregates over live fee and attendance tables.",
        solution:
          "Bound assistant lookups strictly to read-only permitted views and displayed source attributions (e.g., Action Center / fee ledger timestamp) alongside every answer.",
      },
      {
        title: "Reconciling fingerprint attendance hardware with PKR fee ledgers",
        challenge:
          "School biometric terminals and manual classroom registers can drift during power outages or device sync delays.",
        solution:
          "Built idempotent device sync endpoints reconciled with classroom attendance and separate audited PKR challan workflows.",
      },
    ],
    results: [
      "Pilot in preparation: public product site live at schoolosai.com; browser platform complete and preparing for first private school onboarding.",
      "Delivered unified modules across admissions, fingerprint attendance, timetable, diary, PKR fees and challans, exams, parent/student portals, Super Admin console, and trilingual AI assistant.",
      "Implemented PostgreSQL RLS policies, role-based access control, automated isolation tests, 30-min idle sign-out, nightly encrypted backups, and error monitoring (no live school usage metrics claimed pre-pilot).",
    ],
    relatedNote: {
      title: "Keeping Every School's Data Separate in SchoolOS AI",
      route: "/notes/keeping-every-schools-data-separate/",
    },
    whatsNextTitle: "Lessons learned, limitations & next steps",
    reflection: {
      lessons:
        "Generating automated RLS policy test matrices directly from role-permission specifications earlier would have accelerated verification compared with writing isolation suites module by module.",
      limitations:
        "Authenticated in-app screens (PKR fee challans, biometric attendance dashboards, and accountant workspaces) are not yet captured in synthetic demo mode on this portfolio, and zero live pilot adoption metrics exist before launch.",
      nextSteps:
        "Onboard the first pilot school in Pakistan, safely import live student and PKR fee ledgers, capture redacted synthetic-data in-app screenshots for documentation, and refine staff workflows from real usage.",
    },
  },

  skybizz: {
    slug: "skybizz",
    route: "/work/skybizz/",
    index: "03",
    name: "SkyBizz",
    headline: "SkyBizz · ERP for trading businesses",
    cardTitle: "SkyBizz — ERP for Trading Businesses",
    subtitle:
      "Commercial Windows ERP (Desktop) on sale and in use with multiple trading businesses, paired with a separate multi-business Cloud ERP (SkyBizz Cloud) in active development.",
    seoTitle: "SkyBizz Case Study — Abubaker Chughtai",
    seoDescription:
      "Product case study for SkyBizz Desktop (commercial Windows ERP) and SkyBizz Cloud (in development) for distributors, wholesalers, and retailers.",
    ogImage: "https://abubakerchughtai.me/og/work-skybizz.png",
    role: metrics.skybizz.role,
    periodLine: `${metrics.skybizz.role} · Aug 2026 — Present`,
    year: "Aug 2026 — Present",
    timeline: "Aug 2026 — Present",
    status: metrics.skybizz.status,
    statusTone: "commercial",
    windowLabel: "SkyBizz Desktop v1.0.3 · Sample data",
    resultsKicker: "Product Line Status",
    resultsTitle: "Current product status",
    resultsTocLabel: "Verified status",
    team: {
      text: "",
      links: [
        {
          label: "Muhammad Aazib Shahbaz",
          href: "https://aazibshahbaz.me",
        },
        {
          label: "Desktop case study",
          href: "https://aazibshahbaz.me/work/skybizz-desktop",
        },
        {
          label: "Cloud case study",
          href: "https://aazibshahbaz.me/work/skybizz-cloud",
        },
      ],
      isSkybizzTeam: true,
    },
    stack: [
      "Product Strategy",
      "Requirements",
      "Workflow Design",
      "Electron",
      "Next.js",
      "PostgreSQL (RLS)",
    ],
    outcomeOneLiner:
      "Distributors, wholesalers, and shops need fast billing, stock, and khata ledgers without enterprise ERP bloat. As Product Lead, I shaped SkyBizz Desktop (commercial Windows ERP in use with multiple businesses) and scope SkyBizz Cloud (separate web ERP in development).",
    cardEvidence: [
      { label: "Desktop", value: "Commercial Windows ERP · multiple businesses" },
      { label: "Workflows", value: "Bills, khata ledger, GRN & owner rules" },
      { label: "Cloud", value: "Separate web ERP · active development" },
    ],
    executiveSummary: [
      {
        label: "Problem",
        value:
          "Traders rely on paper khata registers or rigid single-PC tools while distributors, wholesalers, and shops work too differently for generic ERPs.",
      },
      {
        label: "My contribution",
        value:
          "Lead requirements discovery, trader workflow/terminology design, owner-first pricing rules, Cloud scope register, and client release checks.",
      },
      {
        label: "Current status",
        value:
          "SkyBizz Desktop is sold commercially (one-time license, multiple active businesses); SkyBizz Cloud is a separate codebase in development.",
      },
    ],
    proofNote:
      "Honest product separation: SkyBizz Desktop (commercial Electron + SQLite Windows app, v1.0.3 pictured below) and SkyBizz Cloud (Next.js + PostgreSQL RLS web app) are distinct products with separate codebases and runtimes—neither shares production infrastructure, and Cloud is not commercially released.",
    demoBadge: "SkyBizz Desktop v1.0.3 · Sample data",
    demoIntro:
      "Every screenshot below is an authentic capture from SkyBizz Desktop v1.0.3 populated solely with sample workspace records (no customer names or real transaction ledgers). SkyBizz Cloud screens are omitted while Cloud remains in active development.",
    diagramType: "skybizz",
    links: [],
    ctaDemo: { label: "Ask for a demo", href: "/#contact" },
    screenshots: {
      hero: {
        avif: "/images/work/skybizz-desktop-dashboard.avif",
        webp: "/images/work/skybizz-desktop-dashboard.webp",
        width: 1280,
        height: 681,
        preserveAspect: true,
        windowLabel: "SkyBizz Desktop v1.0.3 · Dashboard",
        badge: "SkyBizz Desktop v1.0.3 · Sample data",
        alt: "SkyBizz Desktop v1.0.3 Dashboard showing Today Sales, Today Expenses, Low Stock, Cash in hand, sidebar modules, and quick-action tiles for New Sale, Receive Payment, Customer Ledger, New GRN, Products, Petty Cash, and Reports",
        caption: "Dashboard — SkyBizz Desktop v1.0.3 (sample screen; no live business figures).",
      },
      gallery: [
        {
          avif: "/images/work/skybizz-desktop-new-grn.avif",
          webp: "/images/work/skybizz-desktop-new-grn.webp",
          width: 1280,
          height: 678,
          preserveAspect: true,
          windowLabel: "SkyBizz Desktop v1.0.3 · New GRN",
          badge: "SkyBizz Desktop v1.0.3 · Sample data",
          alt: "SkyBizz Desktop v1.0.3 New GRN screen for recording supplier stock receipts by barcode or Excel/CSV import with quantity, cost per piece, trade price, and F10 save shortcut",
          caption: "New GRN (stock receiving) — SkyBizz Desktop v1.0.3, sample screen.",
        },
        {
          avif: "/images/work/skybizz-desktop-new-sale.avif",
          webp: "/images/work/skybizz-desktop-new-sale.webp",
          width: 1280,
          height: 681,
          preserveAspect: true,
          windowLabel: "SkyBizz Desktop v1.0.3 · New Sale",
          badge: "SkyBizz Desktop v1.0.3 · Sample data",
          alt: "SkyBizz Desktop v1.0.3 New Sale billing screen with barcode scan input, Walk-in or Select Customer toggle, Credit, Cash, and Bank payment modes, and F2/F10 keyboard shortcuts",
          caption: "New Sale (counter billing) — SkyBizz Desktop v1.0.3, sample screen.",
        },
        {
          avif: "/images/work/skybizz-desktop-reports.avif",
          webp: "/images/work/skybizz-desktop-reports.webp",
          width: 1280,
          height: 678,
          preserveAspect: true,
          windowLabel: "SkyBizz Desktop v1.0.3 · Reports",
          badge: "SkyBizz Desktop v1.0.3 · Sample data",
          alt: "SkyBizz Desktop v1.0.3 Reports screen showing Sales, Remaining Balance, Expenses, Stock, and Profit & Loss tabs, date filters, PDF/Excel export, and sample totals",
          caption: "Reports (Sales, Stock, Profit & Loss) — SkyBizz Desktop v1.0.3, sample screen.",
        },
      ],
    },
    cardScreenshot: {
      avif: "/images/work/skybizz-desktop-dashboard.avif",
      webp: "/images/work/skybizz-desktop-dashboard.webp",
      width: 1280,
      height: 681,
      preserveAspect: true,
      alt: "SkyBizz Desktop v1.0.3 Dashboard showing Today Sales, Today Expenses, Low Stock, Cash in hand, and quick-action tiles for New Sale, Receive Payment, Customer Ledger, New GRN, Products, Petty Cash, and Reports",
    },
    problem: [
      "Distributors, wholesalers, and retail shops buy and sell continuously across cash, bank, and credit, yet many still track stock, customer khata balances, and profit margins in paper registers.",
      "Single-PC desktop software keeps counter billing offline and responsive, whereas multi-branch traders also ask for remote visibility and approval flows across distinct shop formats—requiring clear separation between offline Desktop delivery and multi-tenant Cloud architecture.",
    ],
    products: [
      {
        name: "SkyBizz Desktop",
        badge: "Commercial Windows ERP · One-time license · In use",
        summary:
          "Offline-first commercial Windows application sold with a one-time license and running on customers' own PCs across multiple active trading businesses (engineering led by Muhammad Aazib Shahbaz; product workflows and validation by me).",
        highlights: [
          "Fast barcode/keyboard counter billing (F2/F10), sales & purchase returns, and Goods Receiving Notes (GRN).",
          "Customer and supplier ledgers (khata) tracking credit limits, payment receipts, expenses, and petty cash.",
          "Weighted-average inventory valuation, low-stock alerts, double-click product history, and PDF/Excel exports.",
          "Automatic local SQLite database backups prior to in-place schema migrations so existing records remain recoverable if an upgrade fails.",
        ],
        modules: [
          "New sale",
          "Sales history",
          "Returns",
          "Customers",
          "Customer ledger",
          "Receive payment",
          "Suppliers",
          "Supplier ledger",
          "New GRN",
          "GRN history",
          "Products",
          "Product history",
          "Low stock",
          "Expenses",
          "Petty cash",
          "Reports",
        ],
        stack: "Electron, React, TypeScript, local SQLite (separate Desktop codebase)",
      },
      {
        name: "SkyBizz Cloud",
        badge: "Cloud ERP · In active development · Not released",
        summary:
          "Multi-tenant web ERP in active development for distributors, wholesalers, and shops—built as a separate codebase from Desktop to isolate business tenants online (engineering led by Muhammad Aazib Shahbaz; product scope and workflow spec by me).",
        highlights: [
          "Separate Next.js + strict TypeScript + PostgreSQL RLS architecture scoping each tenant with Argon2-hashed credentials.",
          "Owner, manager, cashier, and accountant roles with domain rules implemented in TypeScript services.",
          "Carton/piece billing, held bills, owner approvals, day close, foreign-currency purchases, and Excel onboarding imports.",
          "Planned vertical settings packs for wholesale/distribution, retail, and pharmacy—not commercially released yet.",
        ],
        modules: [
          "Sell",
          "Held bills",
          "Products",
          "Purchases",
          "Customers",
          "Approvals",
          "Day close",
          "Performance",
          "Reports",
          "Assistant",
          "Settings",
          "Super admin",
        ],
        stack:
          "Next.js, React, TypeScript (strict), PostgreSQL via pg (RLS), Tailwind CSS, Zod, Argon2, Vitest + fast-check, Playwright + axe-core (separate Cloud codebase)",
      },
    ],
    roleLeadIntro: {
      prefix: "As Co-Founder & Product Lead, I define trader requirements, daily workflows, owner-first controls, and Cloud roadmap scope, partnering closely with Co-Founder & Technical Lead ",
      linkText: "Muhammad Aazib Shahbaz",
      linkHref: "https://aazibshahbaz.me",
      suffix: ", who leads software architecture and engineering across SkyBizz Desktop and SkyBizz Cloud.",
    },
    myRoleTitle: "My role as Product Lead",
    myRole: [
      "Conducted requirements discovery directly with trading businesses and mapped daily workflows into bills, customer ledger (khata), petty cash, GRN, and rate lists using native trader terms.",
      "Defined strict owner-first business rules: manual bill price edits, customer credit approvals, and cost/profit visibility remain owner-only, while a solo owner without staff can still operate every screen.",
      "Trimmed interface scope to keep counter billing rapid: removed unused accounting jargon and tucked secondary fields out of primary cash-counter flows.",
      "Built the SkyBizz Cloud scope register and multi-vertical roadmap (wholesale, retail, pharmacy packs) and verified each Desktop release against real trader edge cases before delivery.",
    ],
    decisions: [
      {
        title: "Configurable settings per trader instead of bespoke builds",
        detail:
          "Tax/receipt layouts, units, and business rules live in configurable settings so distributors, wholesalers, and shops adopt the same product without forked code.",
        alternative:
          "Writing one-off custom forks per client—wins fast initial sales but makes maintenance and upgrades unsustainable.",
      },
      {
        title: "Owner-first authority over margins, credit, and price overrides",
        detail:
          "Locking cost price, profit reports, credit eligibility, and arbitrary price changes to Owner accounts prevents counter leakage while preserving one-person solo operation.",
        alternative:
          "Flat staff permissions across the counter—creates margin and credit risk that pushes owners back to paper registers.",
      },
      {
        title: "Role-scoped minimal counter screens",
        detail:
          "Counter staff see barcode search, quantity, payment mode, and keyboard shortcuts (`F2`/`F10`) without ledger clutter.",
        alternative:
          "Expose all ERP modules equally to every role—slows counter checkout and triggers training drop-off.",
      },
      {
        title: "Backup-first local SQLite desktop updates",
        detail:
          "Desktop installers trigger an automatic SQLite backup copy before running schema migrations (verified through `v1.0.8` installer release notes), while noting off-PC backups remain essential against drive failure.",
        alternative:
          "Direct in-place migrations without pre-upgrade copies—one interrupted upgrade can corrupt a business's receivables.",
      },
    ],
    challenges: [
      {
        title: "Shipping in-place Desktop updates safely over live business SQLite files",
        challenge:
          "Upgrading commercial Desktop builds at active shops risks data disruption if schema migrations fail mid-write or users skip manual exports.",
        solution:
          "Structured releases around automatic pre-migration database backups and release-candidate verification against realistic multi-invoice datasets before shipping.",
      },
      {
        title: "Synchronizing carton/piece GRN stock, weighted cost, and credit khata",
        challenge:
          "Traders buy cartons at shifting supplier rates and sell mixed units across cash, bank, split payment, returns, and credit accounts.",
        solution:
          "Specified deterministic posting rules from GRN intake to weighted-average stock cost and immediate customer ledger balance checks.",
      },
      {
        title: "Translating multi-sector trader habits into separate Desktop & Cloud scopes",
        challenge:
          "Wholesale distributors and counter retailers use different workflows, and Desktop's single-machine SQLite storage cannot serve multi-branch web permissions.",
        solution:
          "Kept Desktop focused on fast single-PC Windows operations while scoping Cloud separately around multi-tenant PostgreSQL RLS and configurable business-type packs.",
      },
    ],
    sampleWalkthrough: [
      {
        step: "01 · Purchase (GRN)",
        title: "Goods received once",
        detail: "Sample supplier invoice posted via GRN in cartons/pieces with purchase cost and trade price.",
        sampleNote: "Illustrative: GRN posted · Payable logged",
      },
      {
        step: "02 · Stock & cost",
        title: "Weighted average cost",
        detail: "On-hand stock increments automatically and weighted average item cost recalculates.",
        sampleNote: "Illustrative: Inventory & cost updated",
      },
      {
        step: "03 · Sale (Bill)",
        title: "Keyboard counter bill",
        detail: "Barcode/shortcut bill settles in cash, bank, or approved credit under owner price rules.",
        sampleNote: "Illustrative: Invoice ready · Rules enforced",
      },
      {
        step: "04 · Khata ledger",
        title: "Customer balance exact",
        detail: "Previous receivable plus bill minus receipt updates customer balance and credit limit immediately.",
        sampleNote: "Illustrative: Ledger reconciled",
      },
    ],
    results: [
      "SkyBizz Desktop: commercially released Windows ERP sold via one-time license and actively used by multiple trading businesses, with field feedback guiding follow-on releases.",
      "SkyBizz Cloud: separate multi-tenant web ERP currently in active development ahead of pilot testing—zero commercial release or production customer metrics claimed.",
    ],
    whatsNextTitle: "Lessons learned, limitations & next steps",
    reflection: {
      lessons:
        "Trader language (khata, GRN, petty cash, rate list) matters more than feature density—aligning terminology and hiding unused controls let counter staff adopt Desktop without thick manuals.",
      limitations:
        "Portfolio screenshots reflect SkyBizz Desktop v1.0.3 using sample workspace data only; newer Desktop maintenance releases and SkyBizz Cloud screens are not captured here, and live commercial client counts/revenues remain private.",
      nextSteps:
        "Support ongoing SkyBizz Desktop customer refinements and collaborate with the Technical Lead to validate SkyBizz Cloud's pilot scope across wholesale and retail packs.",
    },
  },
};

export const caseStudyList = [
  caseStudies.buildcalcs,
  caseStudies["schoolos-ai"],
  caseStudies.skybizz,
];
