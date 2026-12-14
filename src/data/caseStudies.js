export const caseStudies = {
  "schoolos-ai": {
    slug: "schoolos-ai",
    route: "/work/schoolos-ai/",
    index: "01",
    name: "SchoolOS AI",
    headline: "SchoolOS AI — School Management Platform",
    subtitle:
      "A multi-school management platform built for private schools in Pakistan—unifying PKR fees, attendance, academics, family portals, and a trilingual AI assistant in one browser workspace.",
    seoTitle: "SchoolOS AI Case Study — Abubaker Chughtai",
    seoDescription:
      "How I built SchoolOS AI: multi-school SaaS in Next.js, TypeScript, and Supabase PostgreSQL with RLS, PKR challans, and an Urdu/English AI assistant.",
    ogImage: "https://abubakerchughtai.me/og/work-schoolos-ai.png",
    role: "Co-Founder & Technical Lead",
    periodLine: "Co-Founder & Technical Lead · Aug 2026 — Present",
    year: "Aug 2026 — Present",
    timeline: "Aug 2026 — Present",
    status: "Live product",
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
      "Live multi-school platform with role-based workspaces, PostgreSQL row-level security, automated tests, nightly encrypted backups, and an English, Urdu, and Roman Urdu AI assistant.",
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
      "Built separate role-scoped workspaces for owners, principals, accountants, and teachers alongside dedicated parent and student portals and a platform Super Admin console.",
      "Engineered the SchoolOS assistant so owners, principals, accountants, and teachers can ask questions in English, Urdu, and Roman Urdu and get answers grounded in their school's records with sources shown and role access respected.",
      "Configured Supabase PostgreSQL row-level security (every record belongs to one school; one school never sees another), change history for fee updates, result publishing, and staff accounts, 30-minute idle sign-out, automated tests, nightly encrypted backups, and error monitoring.",
    ],
    decisions: [
      {
        title: "Shared PostgreSQL cluster enforced by Row-Level Security (RLS)",
        detail:
          "Provisioning a separate database per school adds heavy migration and backup overhead. Storing multi-school data in one PostgreSQL schema enforced by Supabase Row-Level Security guarantees tenant and role isolation at the database layer.",
      },
      {
        title: "Grounded trilingual AI assistant (English, Urdu, Roman Urdu)",
        detail:
          "School staff naturally mix English, Urdu script, and Roman Urdu. Scoping every assistant query to the signed-in user's role and citing the underlying school record builds staff trust without risking cross-role leaks.",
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
        title: "Database-enforced boundaries across six school roles",
        detail:
          "Owners, principals, accountants, teachers, parents, and students all touch overlapping student and fee entities. Writing and testing granular PostgreSQL RLS policies ensured parents only ever read their own child's records while audit history tracks sensitive fee, result, and account changes.",
      },
      {
        title: "Verifiable answers across three language forms",
        detail:
          "Supporting English, Urdu script, and Roman Urdu queries against live operational tables required strict read-only query scoping and visible source attribution so principals and accountants can verify numbers in one click.",
      },
      {
        title: "Bridging school hardware and Pakistani fee workflows",
        detail:
          "Integrating fingerprint attendance terminals alongside multi-scenario PKR fee challans required resilient data ingestion that reconciles cleanly with classroom registers and family balances.",
      },
    ],
    results: [
      "Live platform and public site shipped at schoolosai.com, running in the browser with phone home-screen support.",
      "18 integrated school modules spanning admissions, inquiries, attendance, timetable, diary, PKR fees & challans, exams, report cards, Action Center, and performance.",
      "6 distinct school and family role views plus a Super Admin console, isolated on 1 multi-tenant PostgreSQL database with Row-Level Security.",
      "3-language AI assistant (English, Urdu, and Roman Urdu) with source citations, paired with nightly encrypted backups, audit trails, and 30-minute idle sign-out.",
    ],
    whatsNextTitle: "What I would do differently & what is next",
    whatsNext: [
      "What I would do differently: generate automated RLS policy test matrices directly from role-permission specs earlier in the build instead of writing early role-isolation tests module by module.",
      "What is next: onboarding and supporting our first private school deployments in Lahore, migrating live student and PKR fee ledgers safely, and tightening daily workflows from real staff use.",
    ],
  },

  buildcalcs: {
    slug: "buildcalcs",
    route: "/work/buildcalcs/",
    index: "02",
    name: "BuildCalcs",
    headline: "BuildCalcs — Free DIY Material Calculators",
    subtitle:
      "48 free home-improvement material calculators with feet-and-inches input, metric mode, and printable store-ready shopping lists—backed by 1,116 unit tests and 147 end-to-end tests.",
    seoTitle: "BuildCalcs Case Study — Abubaker Chughtai",
    seoDescription:
      "How I built BuildCalcs: 48 free DIY material calculators in Next.js and TypeScript with 1,116 unit tests, 147 Playwright tests, and mobile Lighthouse 96–100.",
    ogImage: "https://abubakerchughtai.me/og/work-buildcalcs.png",
    role: "Creator & Full-Stack Developer",
    periodLine: "Creator & Full-Stack Developer · Nov 2026 — Present",
    year: "Nov 2026 — Present",
    timeline: "Nov 2026 — Present",
    status: "Live product",
    stack: [
      "Next.js",
      "TypeScript",
      "Cloudflare Pages",
      "Cloudflare D1",
      "Vitest",
      "Playwright",
    ],
    outcomeOneLiner:
      "Live site with 48 free calculators, 1,116 unit tests, 147 end-to-end tests, mobile Lighthouse 96 to 100, and 0 axe violations, plus an open-source npm package.",
    links: [
      { label: "Visit buildcalcs.app", href: "https://buildcalcs.app", primary: true },
      { label: "npm package (v0.1.1)", href: "https://www.npmjs.com/package/buildcalcs" },
      { label: "GitHub (buildcalcs-js)", href: "https://github.com/abubaker-chughtai/buildcalcs-js" },
    ],
    screenshots: {
      hero: {
        avif: "/images/work/buildcalcs-desktop.avif",
        webp: "/images/work/buildcalcs-desktop.webp",
        width: 1280,
        height: 800,
        alt: "BuildCalcs public homepage in light mode showing search and the 20 by 10 ft concrete slab shopping list preview",
        caption: "BuildCalcs homepage (buildcalcs.app) — instant search and live concrete slab shopping list preview.",
      },
      detail: {
        avif: "/images/work/buildcalcs-calculator-desktop.avif",
        webp: "/images/work/buildcalcs-calculator-desktop.webp",
        width: 1280,
        height: 800,
        alt: "BuildCalcs Concrete Slab Calculator showing dimension inputs in feet and inches alongside a printable shopping list of 123 80-lb bags",
        caption: "Concrete Slab Calculator — feet/meters toggle, preset sizes, bag-size breakdown, and printable shopping list.",
      },
      mobile: {
        avif: "/images/work/buildcalcs-mobile.avif",
        webp: "/images/work/buildcalcs-mobile.webp",
        width: 540,
        height: 1168,
        alt: "BuildCalcs mobile view designed for one-handed use in a hardware store aisle",
        caption: "Mobile view optimized for phones in a lumberyard or hardware store aisle.",
      },
    },
    problem: [
      "Homeowners planning concrete, decking, fencing, flooring, painting, or landscaping work usually guess how much material to buy—or use generic online unit converters that treat construction materials like abstract geometry.",
      "Ignoring real-world sizing (such as actual dressed lumber coverage, buried post displacement in concrete holes, rebar lap splices, or standard 60 lb and 80 lb pre-mixed bag yields) leads to under-ordering and making a second trip to the store mid-project, or over-buying heavy materials.",
    ],
    myRole: [
      "Sole creator and full-stack engineer: researched construction standards and manufacturer technical data sheets, engineered all 48 calculator modules in TypeScript, and designed the mobile-first interface.",
      "Built dual-unit inputs supporting US feet-and-inches (ft-in) and metric measurements, dimension or total-area modes, preset sizes, and store-ready shopping lists with print, copy, and share actions.",
      "Wrote 1,116 Vitest unit tests and 147 Playwright end-to-end tests with automated axe accessibility checks, and configured edge delivery on Cloudflare Pages and Cloudflare D1.",
      "Extracted and published the zero-dependency open-source JavaScript library buildcalcs (v0.1.1) on npm covering concrete, paint, tile, drywall, flooring, mulch, roofing, and fence estimators.",
    ],
    decisions: [
      {
        title: "Standalone TypeScript estimator modules checked against maker data",
        detail:
          "Rather than embedding math inside React event handlers, every calculator's logic lives in pure TypeScript modules checked against manufacturer data sheets and published building standards (such as PS 20 and AWC DCA 6). That made deterministic unit testing and extracting the zero-dependency npm package straightforward.",
      },
      {
        title: "Edge-delivered static pages on Cloudflare Pages + D1 with zero sign-up gate",
        detail:
          "Someone standing in a hardware store aisle will bounce from a slow login wall. Deploying static-first Next.js pages to Cloudflare Pages with lightweight Cloudflare D1 storage keeps interactions instant while achieving mobile Lighthouse scores of 96 to 100.",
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
        title: "Real trade dimensions vs. textbook geometry",
        detail:
          "Nominal lumber and masonry sizes differ from actual coverage (for example, a nominal 5/4×6 deck board covers 5.5 inches, and fence-post concrete must subtract the buried post's displaced volume). Encoding published US standards and manufacturer coverage tables prevented systematic under- and over-estimates.",
      },
      {
        title: "Rounding stability across feet-inches and metric mode",
        detail:
          "Converting between fractional feet-and-inches, metric dimensions, waste percentages, and whole retail bags or cans can introduce rounding drift. Pure estimator functions backed by 1,116 unit tests lock boundary values across every tool.",
      },
      {
        title: "Maintaining 96–100 mobile Lighthouse and 0 axe violations at scale",
        detail:
          "Scaling to 48 calculators without bundle bloat or accessibility regressions required strict static rendering, keyboard-friendly composite inputs, and 147 Playwright + axe end-to-end checks.",
      },
    ],
    results: [
      "48 free home-improvement calculators live at buildcalcs.app across concrete, decking, fencing, flooring, roofing, drywall, insulation, painting, and landscaping.",
      "1,116 automated unit tests in Vitest and 147 end-to-end tests in Playwright.",
      "96 to 100 mobile Lighthouse scores and 0 axe accessibility violations.",
      "Published open-source companion library buildcalcs (v0.1.1) on npm and GitHub with zero runtime dependencies.",
    ],
    whatsNextTitle: "What I would do differently & what is next",
    whatsNext: [
      "What I would do differently: define the shared retail-packaging and multi-unit input schema before building the first 10 calculators, which would have avoided an early consolidation pass as the catalog grew toward 48 tools.",
      "What is next: expanding calculator coverage across additional remodeling trades and syncing more verified estimators from the web platform into future releases of the buildcalcs npm package.",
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
    role: "Co-Founder & Product Lead",
    periodLine: "Co-Founder & Product Lead · Aug 2026 — Present",
    year: "Aug 2026 — Present",
    timeline: "Aug 2026 — Present",
    status: "Desktop on sale, Cloud in development",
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
      "SkyBizz Desktop, a Windows ERP on sale with a one-time license and in use with multiple businesses, and SkyBizz Cloud, a multi-business cloud ERP in development, for distributors, wholesalers and retailers.",
    links: [],
    ctaDemo: { label: "Ask for a demo", href: "/#contact" },
    screenshots: null,
    problem: [
      "Distributors, wholesalers, and shops buy stock and sell on cash and credit, and need to know at any moment what is in stock, who owes money, and what was sold. Many still keep this across paper registers and spreadsheets.",
      "Desktop software solves local counter speed and keeps data on the business's own machine, but it also ties a business to one computer—while distributors, wholesalers, and retailers work in different ways that make building separate software for each one slow and costly.",
    ],
    products: [
      {
        name: "SkyBizz Desktop",
        badge: "Windows ERP · One-time license · In use with multiple businesses",
        summary:
          "A Windows ERP any trading business can buy with a one-time license and run on its own computer, already in use with multiple businesses.",
        highlights: [
          "Sales, sales and purchase returns, and goods receiving (GRN) with barcode scanning.",
          "Customer and supplier ledgers with credit limits, payment receipts, expenses, and petty cash.",
          "Inventory valued at weighted average cost, low-stock tracking, product history, reports, and PDF invoices.",
          "Daily backup, keyboard shortcuts for fast billing, and updates that run database migrations in place with an automatic backup first—installing over the old version and keeping every record.",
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
      },
      {
        name: "SkyBizz Cloud",
        badge: "Cloud ERP · In active development",
        summary:
          "One multi-business cloud ERP in development for distributors, wholesalers, and retailers, with each business's data isolated on one platform.",
        highlights: [
          "Each business's data isolated with PostgreSQL row-level security, with dedicated sign-in and passwords hashed using Argon2.",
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
        title: "Safe updates that keep every record",
        detail:
          "Every Desktop update backs up the database first and installs cleanly over the previous version in place so no invoice, stock count, or ledger entry is ever lost.",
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
      "SkyBizz Desktop is on sale with a one-time license and in use with multiple businesses, with real client feedback shaping each release.",
      "SkyBizz Cloud is in active development as a single multi-tenant ERP for distributors, wholesalers, and retailers.",
    ],
    whatsNextTitle: "What I learned",
    whatsNext: [
      "The words staff use matter more than feature count: using familiar trading terms—bills, customer ledger (khata), petty cash, GRN, and rate list—lets counter staff work confidently without a manual.",
      "Every update must protect existing data: traders trust software with their receivables and stock only when upgrades preserve every historical record automatically.",
      "A short, focused scope ships faster than a long feature list: removing unused fields and prioritizing an online-first Cloud core keeps delivery dependable.",
    ],
  },
};

export const caseStudyList = [
  caseStudies["schoolos-ai"],
  caseStudies.buildcalcs,
  caseStudies.skybizz,
];
