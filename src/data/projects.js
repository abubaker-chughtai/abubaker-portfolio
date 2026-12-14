export const projects = [
  {
    id: "schoolos",
    featured: true,
    title: "SchoolOS AI — School Management Platform",
    category: "SaaS · Co-Founder & Technical Lead",
    challenge: "Private schools in Pakistan run admissions, fees and attendance on paper, Excel and separate apps.",
    contribution:
      "Lead technical architecture, development, testing and deployment: admissions, attendance with fingerprint devices, timetable, fees and challans in PKR, results, notices, a Super Admin console and an AI assistant in English, Urdu and Roman Urdu.",
    outcome:
      "A multi-school platform with role-based access, row-level security, automated tests and nightly backups, now preparing its first school pilot.",
    description:
      "One workspace for the whole school day, from admission to fee challans, for owners, principals, accountants, teachers, parents and students.",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel", "AI Assistant"],
    liveUrl: "https://www.schoolosai.com",
    liveLabel: "Visit schoolosai.com",
    githubUrl: null,
    note: "Pilot in preparation",
    visual: "school",
  },
  {
    id: "buildcalcs",
    featured: true,
    title: "BuildCalcs — Free DIY Material Calculators",
    category: "Full-Stack Product",
    challenge: "Homeowners guess how much material to buy and end up making two trips to the store.",
    contribution:
      "48 free calculators and 41 how-to guides with ft-in input, metric mode and shopping lists, checked against maker data.",
    outcome:
      "Live site with 48 free calculators and 41 how-to guides, 1,129 unit tests, 147 end-to-end tests, 2,330 Google search impressions in 28 days (Nov 15 to Dec 12, 2026), every default result independently recomputed and matched in the Dec 2026 audit, mobile Lighthouse 96 to 100, and 0 axe violations, plus an open-source npm package.",
    description:
      "A free website with 48 home-improvement calculators and 41 how-to guides for concrete, decks, fences, flooring, paint and landscaping. Each calculator shows the exact amount to buy, with a printable shopping list.",
    tech: ["Next.js", "TypeScript", "Cloudflare Pages", "Cloudflare D1", "Vitest", "Playwright"],
    liveUrl: "https://buildcalcs.app",
    liveLabel: "Visit buildcalcs.app",
    githubUrl: null,
    note: "Live product",
    visual: "calc",
  },
  {
    id: "skybizz",
    featured: true,
    title: "SkyBizz — ERP for Trading Businesses",
    category: "Co-Founder & Product Lead",
    challenge:
      "Distributors, wholesalers and shops track stock, sales and credit across registers and spreadsheets, or get tied to one desktop PC.",
    contribution:
      "Lead product discovery, trader workflows (bills, khata, petty cash, GRN, rate list), owner-first business rules, Cloud scope register, and release verification.",
    outcome:
      "SkyBizz Desktop, a Windows ERP on sale with a one-time license and in use with multiple businesses, and SkyBizz Cloud, a multi-business cloud ERP in development, for distributors, wholesalers and retailers.",
    description:
      "Commercial Windows ERP on sale and multi-tenant cloud ERP in active development for trading businesses.",
    tech: ["Product Strategy", "Requirements", "Workflow Design", "Electron", "Next.js", "PostgreSQL (RLS)"],
    liveUrl: null,
    liveLabel: null,
    githubUrl: null,
    note: "Desktop on sale · Cloud in development",
    visual: "erp",
  },
  {
    id: "buildcalcs-js",
    featured: false,
    title: "buildcalcs — Open-Source npm Package",
    category: "Open Source",
    challenge: "Developers who need material estimates have to rewrite the same construction math again and again.",
    contribution: "Packaged the core estimators as a zero-dependency JavaScript library with tests and documentation.",
    outcome:
      "Published on npm as buildcalcs (v0.1.1) with concrete, paint, tile, drywall, flooring, mulch, roofing and fence estimators.",
    description:
      "Zero-dependency home-improvement estimators for JavaScript, published on npm and linked to the BuildCalcs website.",
    tech: ["JavaScript", "npm", "Node.js test runner"],
    liveUrl: "https://www.npmjs.com/package/buildcalcs",
    liveLabel: "View on npm",
    githubUrl: "https://github.com/abubaker-chughtai/buildcalcs-js",
    note: null,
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
    challenge: "Turn free-form movie reviews into clear sentiment predictions through a usable interface.",
    contribution: "Connected DistilBERT inference to a FastAPI service and a browser-based frontend.",
    outcome: "An end-to-end ML delivery project covering model serving, API design and user interaction.",
    description:
      "Movie review sentiment classifier powered by DistilBERT, served through a FastAPI backend and a clean HTML frontend.",
    tech: ["Python", "FastAPI", "DistilBERT", "HTML"],
    liveUrl: null,
    githubUrl: null,
    note: "Course project",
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
    challenge: "Model books, members, circulation and library rules without duplicated data.",
    contribution: "Created the EER model, normalized the schema through 3NF and designed stored procedures.",
    outcome: "A structured relational foundation for consistent library operations and reporting.",
    description:
      "Online library system with EER diagrams, a schema normalized through 3NF, and stored procedures for core operations.",
    tech: ["SQL", "Database Design", "Stored Procedures"],
    liveUrl: null,
    githubUrl: null,
    note: "Course project",
    visual: "library",
  },
];
