import { metrics } from "./metrics.js";

const m = metrics.buildcalcs;
const npmMeta = metrics.buildcalcsNpm;

export const projects = [
  {
    id: "buildcalcs",
    featured: true,
    title: "BuildCalcs — Free DIY Material Calculators",
    category: `${m.role} · ${m.status}`,
    challenge:
      "Homeowners often misestimate construction materials with generic unit converters and end up making repeat trips to the store.",
    contribution:
      `Sole creator and full-stack engineer: built ${m.calculators} free calculators, ${m.guides} guides, ${m.categoryHubs} category hubs, ft-in/metric unit switching, and printable shopping lists verified against manufacturer data.`,
    outcome:
      `Live public product with ${m.calculators} calculators, ${m.guides} guides (${m.staticPages} static pages), ${m.unitTestsFormatted} Vitest unit tests across ${m.unitTestFiles} files, ${m.e2eTests} Playwright E2E tests, ${m.axeViolations} axe violations, Mobile Lighthouse Performance ${m.lighthouseMobilePerfRange} and Accessibility, Best Practices, and SEO ${m.lighthouseMobileOtherScore} across ${m.lighthouseTestedRoutes} tested routes in the ${m.lighthouseAuditDate} audit, all ${m.calculators} defaults independently recomputed and matched (${m.formulaAuditDate} audit), and ${m.gscIndexedUrls} indexed URLs (${m.gscAuditDate} Google Search Console snapshot — indexing status only, not user traffic).`,
    description:
      `A free website with ${m.calculators} home-improvement calculators and ${m.guides} guides for concrete, decks, fences, flooring, paint, and landscaping, with printable shopping lists.`,
    tech: ["Next.js", "TypeScript", "Cloudflare Pages", "Cloudflare D1", "Vitest", "Playwright"],
    liveUrl: "https://buildcalcs.app",
    liveLabel: "Visit buildcalcs.app",
    githubUrl: null,
    note: m.status,
    visual: "calc",
  },
  {
    id: "schoolos",
    featured: true,
    title: "SchoolOS AI — School Management Platform",
    category: `SaaS · ${metrics.schoolos.role}`,
    challenge:
      "Private schools in Pakistan routinely run admissions, attendance, and PKR fee collection across paper registers, Excel sheets, and disconnected messaging apps.",
    contribution:
      "Lead technical architecture, development, database security setup, testing, and deployment: admissions, fingerprint attendance sync, timetable, PKR fees and challans, results, notices, parent/student portals, a Super Admin console, and a role-scoped assistant in English, Urdu, and Roman Urdu.",
    outcome:
      `Multi-school platform with role-based access, PostgreSQL Row-Level Security policies on authenticated queries, automated isolation tests, nightly encrypted backups, and error monitoring—currently ${metrics.schoolos.status.toLowerCase()} (public site live at schoolosai.com).`,
    description:
      "One workspace for school administration, PKR fee challans, attendance, academics, and family portals across owners, principals, accountants, teachers, parents, and students.",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel", "AI Assistant"],
    liveUrl: "https://www.schoolosai.com",
    liveLabel: "Visit schoolosai.com",
    githubUrl: null,
    note: metrics.schoolos.status,
    visual: "school",
  },
  {
    id: "skybizz",
    featured: true,
    title: "SkyBizz — ERP for Trading Businesses",
    category: `${metrics.skybizz.role} · ${metrics.skybizz.status}`,
    challenge:
      "Distributors, wholesalers, and shops track stock, sales, and credit across paper registers and spreadsheets, or rely on single-PC tools that make team workflows and multi-branch growth difficult.",
    contribution:
      "Lead product discovery, trader workflows (bills, customer khata ledger, petty cash, GRN, rate list), owner-first business rules, Cloud scope register, and pre-release verification against real business operations.",
    outcome:
      "SkyBizz Desktop is a commercial Windows ERP on sale with a one-time license and in use with multiple businesses; SkyBizz Cloud is a multi-tenant cloud ERP in active development for distributors, wholesalers, and retailers.",
    description:
      "Commercial Windows ERP on sale and multi-tenant cloud ERP in active development for trading businesses.",
    tech: ["Product Strategy", "Requirements", "Workflow Design", "Electron", "Next.js", "PostgreSQL (RLS)"],
    liveUrl: null,
    liveLabel: null,
    githubUrl: null,
    note: metrics.skybizz.status,
    visual: "erp",
  },
  {
    id: "buildcalcs-js",
    featured: false,
    title: "buildcalcs — Open-Source npm Package",
    category: "Open Source",
    challenge:
      "Developers needing material math in their own scripts often rewrite common US-customary construction estimates from scratch.",
    contribution:
      `Built and published a separate, standalone zero-dependency JavaScript library adapting ${npmMeta.estimatorCount} core US-customary estimators from BuildCalcs, with Node.js unit tests and documentation.`,
    outcome:
      `Published independently on npm as ${npmMeta.packageName} (v${npmMeta.version}), providing ${npmMeta.estimatorCount} standalone estimators (concreteSlab, paint, tile, drywall, flooring, bulkMaterial, roofing, and fence) maintained separately from the ${m.calculators}-calculator TypeScript web application.`,
    description:
      `Standalone zero-dependency JavaScript library on npm (v${npmMeta.version}) adapting ${npmMeta.estimatorCount} core home-improvement estimators from BuildCalcs.`,
    tech: ["JavaScript", "npm", "Node.js test runner"],
    liveUrl: "https://www.npmjs.com/package/buildcalcs",
    liveLabel: "View on npm",
    githubUrl: "https://github.com/abubaker-chughtai/buildcalcs-js",
    note: npmMeta.status,
    visual: "npm",
  },
  {
    id: "sentiment",
    featured: false,
    title: "Full-Stack Sentiment Analysis",
    category: "AI Engineering",
    year: "2025",
    oneLiner:
      "Movie review sentiment classifier powered by DistilBERT, served through a FastAPI backend and a browser-based HTML frontend.",
    challenge: "Turn free-form movie reviews into sentiment predictions through a straightforward web interface.",
    contribution: "Connected DistilBERT model inference to a FastAPI API endpoint and an HTML frontend.",
    outcome: "Completed end-to-end university coursework project covering model serving, API handling, and browser UI.",
    description:
      "Movie review sentiment classifier powered by DistilBERT, served through a FastAPI backend and a clean HTML frontend.",
    tech: ["Python", "FastAPI", "DistilBERT", "HTML"],
    liveUrl: null,
    githubUrl: null,
    note: "Academic coursework · UMT",
    visual: "neural",
  },
  {
    id: "libtrack",
    featured: false,
    title: "LibTrack — Library Management Database",
    category: "Database Systems",
    year: "2025",
    oneLiner:
      "Online library database with EER diagrams, a relational schema normalized through 3NF, and stored procedures for core circulation.",
    challenge: "Model books, members, borrowing rules, and circulation records without update anomalies or duplicated data.",
    contribution: "Designed the EER diagram, normalized the relational schema through 3NF, and implemented stored procedures in SQL.",
    outcome: "Completed university database coursework delivering a structured relational foundation for circulation workflows.",
    description:
      "Online library system with EER diagrams, a schema normalized through 3NF, and stored procedures for core operations.",
    tech: ["SQL", "Database Design", "Stored Procedures"],
    liveUrl: null,
    githubUrl: null,
    note: "Academic coursework · UMT",
    visual: "library",
  },
];
