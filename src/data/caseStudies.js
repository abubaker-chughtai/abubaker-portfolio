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
    resultsKicker: "Engineering Verification",
    resultsTitle: "Verified engineering & quality metrics",
    resultsTocLabel: "Engineering verification",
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
      { label: `Lighthouse (${bc.lighthouseAuditDate})`, value: `Mobile Perf ${bc.lighthouseMobilePerfRange} · A11y/BP/SEO ${bc.lighthouseMobileOtherScore}` },
    ],
    executiveSummary: [
      {
        label: "Problem",
        value: "Homeowners guess material quantities or rely on generic unit converters that ignore retail bag yields, dressed lumber sizes, and waste.",
      },
      {
        label: "My contribution",
        value: `Built ${bc.calculators} TypeScript calculators, ${bc.guides} guides, dual ft-in/metric inputs, worked diagrams, and ${bc.unitTestsFormatted} unit + ${bc.e2eTests} E2E tests.`,
      },
      {
        label: "Verified status",
        value: `Live at buildcalcs.app; Mobile Lighthouse Perf ${bc.lighthouseMobilePerfRange}, A11y/BP/SEO ${bc.lighthouseMobileOtherScore} (${bc.lighthouseAuditDate}), ${bc.gscIndexedUrls} indexed URLs (${bc.gscAuditDate}).`,
      },
    ],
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
        alt: "BuildCalcs public homepage at 1280 by 800 showing the hero search, 20 by 10 ft concrete slab preview, and the first row of category cards for Decking, Concrete and Masonry, and Flooring",
        caption: "BuildCalcs homepage (buildcalcs.app) — search, live concrete slab preview, and category index.",
      },
      detail: {
        avif: "/images/work/buildcalcs-calculator-desktop.avif",
        webp: "/images/work/buildcalcs-calculator-desktop.webp",
        width: 1280,
        height: 800,
        alt: "BuildCalcs Concrete Slab Calculator showing dimension inputs in feet and inches, Feet/Meters toggle, and a shopping list of 123 80-lb bags or 2.72 cubic yards",
        caption: "Concrete Slab Calculator — feet/meters toggle, preset sizes, bag-size breakdown, and printable shopping list.",
      },
      diagram: {
        avif: "/images/work/buildcalcs-diagram-desktop.avif",
        webp: "/images/work/buildcalcs-diagram-desktop.webp",
        width: 1280,
        height: 800,
        alt: "BuildCalcs Tile Calculator worked-example diagram showing a to-scale 12 by 10 ft room floor plan with 12 by 12 inch tiles, 1/8 inch grout joints, and shaded perimeter cut edges requiring 130 tiles or 9 boxes",
        caption: "Tile Calculator worked-example diagram — generated directly from the formula engine with automated label and glyph checks.",
      },
      mobile: {
        avif: "/images/work/buildcalcs-mobile.avif",
        webp: "/images/work/buildcalcs-mobile.webp",
        width: 540,
        height: 1168,
        alt: "BuildCalcs Concrete Slab Calculator on mobile showing Feet/Meters toggle, length/width/thickness inputs, and sticky 123 bags shopping list bar",
        caption: "Mobile calculator view designed for phones in a hardware store aisle.",
      },
    },
    problem: [
      "Homeowners planning concrete, decking, fencing, flooring, painting, or landscaping work usually guess how much material to buy—or use generic online unit converters that treat construction materials like abstract geometry.",
      "Ignoring real-world sizing (such as actual dressed lumber coverage, buried post displacement in concrete holes, rebar lap splices, or standard 60 lb and 80 lb pre-mixed bag yields) leads to under-ordering and making a second trip to the store mid-project, or over-buying heavy materials.",
    ],
    myRole: [
      `Sole creator and full-stack engineer: researched construction standards and manufacturer technical data sheets, engineered all ${bc.calculators} calculator modules and ${bc.guides} MDX guides (${bc.categoryHubs} category hubs, ${bc.staticPages} exported static pages) in TypeScript, and designed the mobile-first interface.`,
      "Built dual-unit inputs supporting US feet-and-inches (ft-in) and metric measurements, dimension or total-area modes, preset sizes, worked-example diagrams, and store-ready shopping lists with print, copy, and share actions.",
      `Wrote ${bc.unitTestsFormatted} Vitest unit tests across ${bc.unitTestFiles} test files (including guide-to-calculator parity, cross-calculator consistency, and frozen default baselines) and ${bc.e2eTests} Playwright end-to-end tests with automated axe accessibility checks, and configured edge delivery on Cloudflare Pages and Cloudflare D1.`,
      `Extracted and published a separate, standalone zero-dependency JavaScript library, ${npmPkg.packageName} (v${npmPkg.version}) on npm, adapting ${npmPkg.estimatorCount} core US-customary estimators (concrete, paint, tile, drywall, flooring, bulk material, roofing, and fence) for developer reuse outside the main web app.`,
    ],
    decisions: [
      {
        title: "One TypeScript formula engine driving calculators, guides, and diagrams",
        detail:
          "Rather than duplicating numbers across calculators, quick answers, worked examples, diagrams, and guides, every figure on the web platform comes from one TypeScript formula engine checked against manufacturer data sheets and published building standards (such as PS 20 and AWC DCA 6).",
      },
      {
        title: "Edge-delivered static pages on Cloudflare Pages + D1 with zero sign-up gate",
        detail:
          `Someone standing in a hardware store aisle will bounce from a slow login wall. Deploying static-first Next.js pages to Cloudflare Pages with lightweight Cloudflare D1 storage keeps interactions fast, recording Mobile Lighthouse Performance ${bc.lighthouseMobilePerfRange} and Accessibility, Best Practices, and SEO ${bc.lighthouseMobileOtherScore} across ${bc.lighthouseTestedRoutes} tested routes in the ${bc.lighthouseAuditDate} audit.`,
      },
      {
        title: "Retail packaging outputs instead of raw decimal volumes",
        detail:
          "Returning '2.72 cubic yards or 123 bags (80 lb)'—plus 60 lb bag alternatives—requires maintaining yield data per product category, but directly answers what the user needs to load onto a cart or order from a truck.",
      },
    ],
    diagramType: "buildcalcs",
    challenges: [
      {
        title: `Keeping ${bc.calculators} calculators, ${bc.guides} guides, and ${bc.calculators} diagrams in sync`,
        detail:
          "When one material assumption lives in six places on a site, manual copy drifts fast. Guide-to-calculator parity tests, cross-calculator consistency tests, frozen default baselines, and pre-rasterization SVG label checks ensure a mismatch fails the build immediately.",
      },
      {
        title: "Rounding stability across feet-inches and metric mode",
        detail:
          `Converting between fractional feet-and-inches, metric dimensions, waste percentages, and whole retail bags or boxes can introduce rounding drift. Pure estimator functions backed by ${bc.unitTestsFormatted} unit tests lock boundary and edge-case inputs across every tool.`,
      },
      {
        title: `Maintaining Mobile Perf ${bc.lighthouseMobilePerfRange}, A11y/BP/SEO ${bc.lighthouseMobileOtherScore}, and ${bc.axeViolations} axe violations`,
        detail:
          `Scaling to ${bc.calculators} calculators and ${bc.guides} guides without bundle bloat or accessibility regressions required static rendering, keyboard-friendly composite inputs, and ${bc.e2eTests} Playwright + axe end-to-end checks.`,
      },
    ],
    results: [
      `Live public product at buildcalcs.app with ${bc.calculators} calculators, ${bc.guides} guides, ${bc.categoryHubs} category hubs, and ${bc.staticPages} exported static pages.`,
      `Automated QA (${metrics.verifiedDateLabel} release): ${bc.unitTestsFormatted} Vitest unit tests across ${bc.unitTestFiles} test files, ${bc.e2eTests} Playwright end-to-end tests, 0 content-audit hard failures, and ${bc.axeViolations} axe violations.`,
      `Independent math verification (${bc.formulaAuditDate} audit): all ${bc.calculators} default scenarios independently recomputed from first principles and matched across live results, quick answers, worked examples, and diagram labels.`,
      `Mobile Lighthouse (${bc.lighthouseAuditDate} audit across ${bc.lighthouseTestedRoutes} tested routes on the static export): Performance ${bc.lighthouseMobilePerfRange} (CLS 0), Accessibility ${bc.lighthouseMobileOtherScore}, Best Practices ${bc.lighthouseMobileOtherScore}, SEO ${bc.lighthouseMobileOtherScore} (not rerun for Dec 16 content/OG edits).`,
      `Google Search Console indexing snapshot (${bc.gscAuditDate}): ${bc.gscIndexedUrls} indexed URLs (${bc.gscSitemapUrls} sitemap URLs read by Google on ${bc.gscSitemapReadDate}; indexing status only, no user-adoption or traffic volume claimed).`,
      `Published ${npmPkg.packageName} (v${npmPkg.version}) on npm and GitHub as a separate, standalone zero-dependency JavaScript package adapting ${npmPkg.estimatorCount} core US-customary estimators.`,
    ],
    relatedNote: {
      title: "How 1,100+ Tests Keep 48 Calculators Honest",
      route: "/notes/how-tests-keep-48-calculators-honest/",
    },
    whatsNextTitle: "What I would do differently & what is next",
    whatsNext: [
      "What I would do differently: define the shared retail-packaging and multi-unit input schema before building the first 10 calculators, which would have avoided an early consolidation pass as the catalog grew toward 48 tools.",
      "What is next: continuing content accuracy refinements, adding requested remodeling calculators and guides, and deciding separately whether to expand the standalone buildcalcs npm package beyond its initial 8 estimators.",
    ],
  },

  "schoolos-ai": {
    slug: "schoolos-ai",
    route: "/work/schoolos-ai/",
    index: "02",
    name: "SchoolOS AI",
    headline: "SchoolOS AI — School Management Platform",
    subtitle:
      "A multi-school management platform built for private schools in Pakistan—unifying PKR fees, attendance, academics, family portals, and a trilingual AI assistant in one browser workspace.",
    seoTitle: "SchoolOS AI Case Study — Abubaker Chughtai",
    seoDescription:
      "How I built SchoolOS AI: multi-school SaaS in Next.js, TypeScript, and Supabase PostgreSQL with RLS, PKR challans, and an Urdu/English AI assistant.",
    ogImage: "https://abubakerchughtai.me/og/work-schoolos-ai.png",
    role: metrics.schoolos.role,
    periodLine: `${metrics.schoolos.role} · Aug 2026 — Present`,
    year: "Aug 2026 — Present",
    timeline: "Aug 2026 — Present",
    status: metrics.schoolos.status,
    statusTone: "pilot",
    windowLabel: "schoolosai.com",
    resultsKicker: "Current Status",
    resultsTitle: "Current status & readiness",
    resultsTocLabel: "Current status",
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
      "Private schools in Pakistan still run admissions, attendance, and PKR fee challans across paper registers and spreadsheets. As Technical Lead, I architected the multi-school SaaS platform and trilingual AI assistant, now preparing its first school pilot.",
    cardEvidence: [
      { label: "Architecture", value: "Multi-school PostgreSQL RLS & RBAC" },
      { label: "Operations", value: "6 portals · biometric sync · PKR challans" },
      { label: "Assistant", value: "English, Urdu & Roman Urdu" },
    ],
    executiveSummary: [
      {
        label: "Problem",
        value: "Private schools track admissions, biometric attendance, and PKR fee challans across disconnected paper registers and spreadsheets.",
      },
      {
        label: "My contribution",
        value: "Lead technical architecture, database security (PostgreSQL RLS), automated isolation tests, biometric integration, and deployment.",
      },
      {
        label: "Current status",
        value: "Public site live at schoolosai.com; browser platform built with nightly backups and monitoring, preparing its first school pilot.",
      },
    ],
    links: [
      { label: "Visit schoolosai.com", href: "https://www.schoolosai.com", primary: true },
    ],
    screenshots: {
      hero: {
        avif: "/images/work/schoolos-desktop.avif",
        webp: "/images/work/schoolos-desktop.webp",
        width: 1280,
        height: 800,
        alt: "SchoolOS AI public homepage in light mode showing fictional sample overview and assistant preview",
        caption: "SchoolOS AI public site (schoolosai.com) — built for Pakistani schools with sample fictional preview data.",
      },
      detail: {
        avif: "/images/work/schoolos-modules-desktop.avif",
        webp: "/images/work/schoolos-modules-desktop.webp",
        width: 1280,
        height: 800,
        alt: "SchoolOS AI assistant public overview showing role-based operational prompts for owners, principals, and accountants",
        caption: "SchoolOS assistant section — plain-language questions grounded in a school's own records.",
      },
      mobile: {
        avif: "/images/work/schoolos-mobile.avif",
        webp: "/images/work/schoolos-mobile.webp",
        width: 540,
        height: 1168,
        alt: "SchoolOS AI mobile public interface highlighting PKR fees, separate school data, and Urdu and English support",
        caption: "Runs in the browser on phones and can be added to a phone's home screen.",
      },
    },
    problem: [
      "Private schools in Pakistan routinely manage admissions, attendance, and PKR fee collection across paper registers, disconnected spreadsheets, manual challan books, and separate messaging apps.",
      "Because attendance, academics, and fee ledgers sit in separate places, school owners struggle to see the full picture, accountants spend days reconciling balances, and parents lack a reliable view of their child's records.",
    ],
    roleLeadIntro: {
      prefix: "I lead the technical architecture, engineering, database security, testing, and deployment of SchoolOS AI, working closely with Co-Founder & Product Lead ",
      linkText: "Muhammad Aazib Shahbaz",
      linkHref: "https://aazibshahbaz.me",
      suffix: ", who leads product vision, school research, role workflows, and release verification.",
    },
    myRole: [
      "Architected and built the multi-school platform across admissions, inquiries, students, teachers, staff and student attendance (including fingerprint biometric device integration), timetable, class diary, calendar, PKR fees and challans, online payments, expenses, exams and results, report cards, communications, Action Center, reports, and school performance.",
      "Built separate role-scoped workspaces for owners, principals, accountants, office admins, and teachers alongside dedicated parent and student portals and a platform Super Admin console.",
      "Engineered the SchoolOS assistant so staff can ask questions in English, Urdu, and Roman Urdu and get answers grounded in their school's records with sources shown and role access respected.",
      "Configured Supabase PostgreSQL Row-Level Security policies scoping authenticated queries by school and role, paired with audit history for fee updates, result publishing, and staff accounts, 30-minute idle sign-out for staff, automated isolation tests, nightly encrypted backups, and error monitoring.",
    ],
    decisions: [
      {
        title: "Shared PostgreSQL schema enforced by Row-Level Security (RLS)",
        detail:
          "Provisioning a separate database per school adds heavy migration and backup overhead. Storing multi-school data in one PostgreSQL schema with Supabase Row-Level Security enforces tenant and role boundaries at the database layer for authenticated queries—while still requiring policy discipline on new tables, automated isolation tests, and strict control of privileged service-role server paths.",
      },
      {
        title: "Grounded trilingual AI assistant (English, Urdu, Roman Urdu)",
        detail:
          "School staff naturally mix English, Urdu script, and Roman Urdu. Scoping assistant queries to the signed-in user's role and citing the underlying school record helps staff verify figures without bypassing role boundaries.",
      },
      {
        title: "Per-school configuration and browser-first delivery",
        detail:
          "Fee due dates, timetables, and grading rules live in per-school settings rather than hardcoded constants, and the platform runs directly in the browser (and installs to a phone's home screen) without requiring an app-store rollout.",
      },
    ],
    diagramType: "schoolos",
    challenges: [
      {
        title: "Database-enforced boundaries across school and family roles",
        detail:
          "Owners, principals, accountants, office admins, teachers, parents, and students all touch overlapping student and fee entities. Writing and testing granular PostgreSQL RLS policies directly against the database enforces parent-to-child and staff role boundaries on authenticated queries while audit history tracks fee, result, and account changes; every schema migration and server route still requires verification so policies are not bypassed.",
      },
      {
        title: "Verifiable answers across three language forms",
        detail:
          "Supporting English, Urdu script, and Roman Urdu queries against live operational tables required strict read-only query scoping and visible source attribution so staff can verify numbers in one click.",
      },
      {
        title: "Bridging school hardware and Pakistani fee workflows",
        detail:
          "Integrating fingerprint attendance terminals alongside PKR fee challans required resilient data ingestion that reconciles cleanly with classroom registers and family balances.",
      },
    ],
    results: [
      "Public product site live at schoolosai.com, with the browser application and phone home-screen support built and preparing for its first school pilot.",
      "Unified admissions, biometric attendance, timetable, diary, PKR fees and challans, expenses, exams, results, parent and student portals, a Super Admin console, and the trilingual SchoolOS assistant.",
      "Implemented PostgreSQL Row-Level Security policies, role-based access control, automated isolation tests, 30-minute staff idle sign-out, nightly encrypted backups, and production error monitoring ahead of live school onboarding (no live school adoption metrics claimed prior to pilot rollout).",
    ],
    relatedNote: {
      title: "Keeping Every School's Data Separate in SchoolOS AI",
      route: "/notes/keeping-every-schools-data-separate/",
    },
    whatsNextTitle: "What I would do differently & what is next",
    whatsNext: [
      "What I would do differently: generate automated RLS policy test matrices directly from role-permission specs earlier in the build instead of writing early role-isolation tests module by module.",
      "What is next: launching and supporting the first private school pilot in Pakistan, migrating live student and PKR fee ledgers safely, and tightening daily workflows from real staff use.",
    ],
  },

  skybizz: {
    slug: "skybizz",
    route: "/work/skybizz/",
    index: "03",
    name: "SkyBizz",
    headline: "SkyBizz · ERP for trading businesses",
    cardTitle: "SkyBizz — ERP for Trading Businesses",
    subtitle:
      "Commercial Windows ERP on sale and in use with multiple trading businesses, paired with a multi-business cloud ERP in active development for distributors, wholesalers, and retailers.",
    seoTitle: "SkyBizz Case Study — Abubaker Chughtai",
    seoDescription:
      "Product case study for SkyBizz Desktop and SkyBizz Cloud: Windows and cloud ERP for distributors, wholesalers, and retailers.",
    ogImage: "https://abubakerchughtai.me/og/work-skybizz.png",
    role: metrics.skybizz.role,
    periodLine: `${metrics.skybizz.role} · Aug 2026 — Present`,
    year: "Aug 2026 — Present",
    timeline: "Aug 2026 — Present",
    status: metrics.skybizz.status,
    statusTone: "commercial",
    windowLabel: "SkyBizz Desktop · Windows",
    resultsKicker: "Product Status",
    resultsTitle: "Current product status",
    resultsTocLabel: "Product status",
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
      "Distributors, wholesalers, and shops need fast billing, stock, and khata tracking without complex enterprise ERP clutter. As Product Lead, I shaped SkyBizz Desktop (commercial Windows ERP on sale and in use with multiple businesses) and lead product scope for SkyBizz Cloud (in active development).",
    cardEvidence: [
      { label: "Desktop", value: "Commercial Windows ERP · multiple businesses" },
      { label: "Workflows", value: "Bills, khata ledger, GRN & owner rules" },
      { label: "Cloud", value: "Multi-tenant web ERP in development" },
    ],
    executiveSummary: [
      {
        label: "Problem",
        value: "Trading businesses rely on paper registers or single-PC tools while distributors, wholesalers, and retailers need clear stock and khata ledgers.",
      },
      {
        label: "My contribution",
        value: "Lead requirements discovery, trader terminology/workflows, owner-first pricing and credit rules, Cloud scope register, and release verification.",
      },
      {
        label: "Product status",
        value: "SkyBizz Desktop is on sale with a one-time license and in use with multiple businesses; SkyBizz Cloud is in active development.",
      },
    ],
    diagramType: "skybizz",
    links: [],
    ctaDemo: { label: "Ask for a demo", href: "/#contact" },
    screenshots: null,
    cardScreenshot: {
      avif: "/images/work/skybizz-desktop-dashboard.avif",
      webp: "/images/work/skybizz-desktop-dashboard.webp",
      width: 1280,
      height: 681,
      preserveAspect: true,
      alt: "SkyBizz Desktop Dashboard showing Today Sales, Today Expenses, Low Stock, Cash in hand, and quick-action tiles for New Sale, Receive Payment, Customer Ledger, New GRN, Products, Petty Cash, and Reports",
    },
    problem: [
      "Distributors, wholesalers, and shops buy stock and sell on cash and credit, and need to know at any moment what is in stock, who owes money, and what was sold. Many still keep this across paper registers and spreadsheets.",
      "Desktop software solves local counter speed and keeps data on the business's own machine, but it also ties a business to one computer—while distributors, wholesalers, and retailers work in different ways that make building separate software for each one slow and costly.",
    ],
    products: [
      {
        name: "SkyBizz Desktop",
        badge: "Commercial Windows ERP · One-time license · In use with multiple businesses",
        summary:
          "A commercial Windows ERP any trading business can buy with a one-time license and run on its own computer, already in use with multiple businesses.",
        highlights: [
          "Sales, sales and purchase returns, and goods receiving (GRN) with barcode scanning.",
          "Customer and supplier ledgers with credit limits, payment receipts, expenses, and petty cash.",
          "Inventory valued at weighted average cost, low-stock tracking, product history, reports, and PDF invoices.",
          "Daily backups, keyboard shortcuts for fast billing, and in-place updates designed to back up the local SQLite database before running schema migrations so existing records remain intact and recoverable if an upgrade fails.",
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
        stack: "Electron, React, TypeScript, SQLite",
        screenshots: [
          {
            avif: "/images/work/skybizz-desktop-dashboard.avif",
            webp: "/images/work/skybizz-desktop-dashboard.webp",
            width: 1280,
            height: 681,
            alt: "SkyBizz Desktop Dashboard showing daily sales, expenses, low stock, cash in hand, sidebar modules, and quick actions for billing, customer ledger, GRN, and reports",
            caption: "Dashboard — SkyBizz Desktop, sample screen.",
          },
          {
            avif: "/images/work/skybizz-desktop-new-sale.avif",
            webp: "/images/work/skybizz-desktop-new-sale.webp",
            width: 1280,
            height: 681,
            alt: "SkyBizz Desktop New Sale billing screen with barcode scan input, Walk-in or Select Customer toggle, Credit, Cash, and Bank payment modes, and F2 and F10 keyboard shortcuts",
            caption: "New Sale (billing) — SkyBizz Desktop, sample screen.",
          },
          {
            avif: "/images/work/skybizz-desktop-reports.avif",
            webp: "/images/work/skybizz-desktop-reports.webp",
            width: 1280,
            height: 678,
            alt: "SkyBizz Desktop Reports screen showing Sales, Remaining Balance, Expenses, Stock, and Profit & Loss tabs, date range filters, PDF and Excel export, and daily invoice totals",
            caption: "Reports — SkyBizz Desktop, sample screen.",
          },
          {
            avif: "/images/work/skybizz-desktop-new-grn.avif",
            webp: "/images/work/skybizz-desktop-new-grn.webp",
            width: 1280,
            height: 678,
            alt: "SkyBizz Desktop New GRN screen for recording supplier stock receipts by barcode or Excel/CSV import with quantity, cost per piece, trade price, and F10 save shortcut",
            caption: "New GRN (stock receiving) — SkyBizz Desktop, sample screen.",
          },
        ],
      },
      {
        name: "SkyBizz Cloud",
        badge: "Cloud ERP · In active development",
        summary:
          "One multi-business cloud ERP in active development for distributors, wholesalers, and retailers, designed to isolate each business's data on one platform.",
        highlights: [
          "Each business's data scoped with PostgreSQL row-level security, with dedicated sign-in and passwords hashed using Argon2.",
          "Owner, manager, cashier, and accountant roles, with business rules kept in TypeScript domain services.",
          "Billing in cartons and pieces with cash, bank, credit, or split payment, plus held bills, approvals, day close, and foreign-currency purchases.",
          "Excel import and a data converter for onboarding, with business-type packs planned (wholesale and distribution, retail, pharmacy).",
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
          "Next.js, React, TypeScript (strict), PostgreSQL via pg with row-level security, Tailwind CSS, Zod, Argon2, Vitest with fast-check, Playwright with axe-core, ExcelJS, pdf-lib, lucide-react",
      },
    ],
    myRoleTitle: "My role as Product Lead",
    myRole: [
      "Gathered requirements from real trading businesses and turned them into features and screens.",
      "Designed the daily workflows staff use most: bills, the customer ledger (khata), petty cash, GRN and the rate list, using the names staff already use.",
      "Set the business rules: price edits on a bill are owner-only, credit only for owner-approved customers, cost and profit visible to the owner only, and an owner with no staff must be able to run the whole business.",
      "Cut scope to keep the product focused: removed features the business did not use and kept rarely used fields hidden until needed.",
      "Defined the Cloud scope and roadmap: the scope register, an online-first pilot, and business-type packs (wholesale and distribution, retail, pharmacy).",
      "Verified each release against real business use with the Technical Lead before it went to clients, and turned client feedback (for example a purchase return, and product history on double click) into the next release.",
    ],
    decisions: [
      {
        title: "Built for any trader, not one client",
        detail:
          "Business details live in settings rather than hardcoded screens, so a new distributor, wholesaler, or shop can start without custom software work.",
      },
      {
        title: "Owner first",
        detail:
          "Bill price edits, credit approvals, and cost and profit visibility stay restricted to the owner—while an owner with no staff can still run every workflow alone.",
      },
      {
        title: "Simple screens: staff see only what they need",
        detail:
          "Counter and ledger screens show only the actions required for that role, keeping unused options out of the product and rarely used fields hidden until needed.",
      },
      {
        title: "Backup-first desktop updates",
        detail:
          "Desktop updates are designed to create an automatic database backup before running in-place schema migrations, reducing upgrade risk and providing a rollback path—while acknowledging that local desktop storage still relies on regular off-machine backups against hardware failure.",
      },
    ],
    sampleWalkthrough: [
      {
        step: "01 · Purchase (GRN)",
        title: "Goods received once",
        detail: "Supplier delivery posted on a sample GRN in cartons or pieces with purchase rates.",
        sampleNote: "GRN posted · Supplier payable recorded",
      },
      {
        step: "02 · Stock updated at average cost",
        title: "On-hand & weighted cost",
        detail: "Stock quantities increase automatically and weighted average item cost is recalculated.",
        sampleNote: "Stock incremented · Average cost updated",
      },
      {
        step: "03 · Sale (bill)",
        title: "Fast counter or wholesale bill",
        detail: "Barcode or keyboard invoice billed in cartons or pieces on cash, bank, credit, or split payment.",
        sampleNote: "PDF invoice ready · Owner rules enforced",
      },
      {
        step: "04 · Customer ledger balance",
        title: "Khata stays exact",
        detail: "Previous balance plus current bill minus payment received updates the customer ledger immediately.",
        sampleNote: "Credit limit checked · Ledger balanced",
      },
    ],
    results: [
      "SkyBizz Desktop is a commercial Windows ERP on sale with a one-time license and in use with multiple businesses, with client feedback shaping subsequent releases.",
      "SkyBizz Cloud is in active development as a multi-tenant cloud ERP for distributors, wholesalers, and retailers (no production cloud customer metrics claimed yet).",
    ],
    whatsNextTitle: "What I learned",
    whatsNext: [
      "The words staff use matter more than feature count: using familiar trading terms—bills, customer ledger (khata), petty cash, GRN, and rate list—lets counter staff work confidently without a manual.",
      "Every update must protect existing data: traders trust software with their receivables and stock when updates are tested against real business data and create automatic pre-migration backups before touching existing records.",
      "A short, focused scope ships faster than a long feature list: removing unused fields and prioritizing an online-first Cloud core keeps delivery dependable.",
    ],
  },
};

export const caseStudyList = [
  caseStudies.buildcalcs,
  caseStudies["schoolos-ai"],
  caseStudies.skybizz,
];
