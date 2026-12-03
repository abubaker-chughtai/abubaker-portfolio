export const caseStudies = {
  buildcalcs: {
    slug: "buildcalcs",
    route: "/work/buildcalcs/",
    index: "01",
    name: "BuildCalcs",
    headline: "BuildCalcs — Free DIY Material Calculators",
    subtitle:
      "30 home-improvement material calculators with feet-and-inches input, metric mode, and printable store-ready shopping lists—backed by 757 unit tests and 96 end-to-end tests.",
    seoTitle: "BuildCalcs Case Study — Abubaker Chughtai",
    seoDescription:
      "How I built BuildCalcs: 30 free DIY material calculators in Next.js and TypeScript with 757 unit tests, 96 Playwright tests, and Lighthouse 97–100.",
    ogImage: "https://abubakerchughtai.me/og/work-buildcalcs.png",
    role: "Creator & Full-Stack Developer",
    year: "2026 — Present",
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
      "Live site with 757 unit tests, 96 end-to-end tests, zero axe violations, and Lighthouse scores of 97 to 100, plus an open-source npm package.",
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
    whoItIsFor: [
      "US homeowners, remodelers, and DIY builders who want an exact, store-ready material count on their phone or desktop without creating an account.",
      "JavaScript developers who need verified construction estimators without rewriting material math from scratch, served through the companion open-source buildcalcs npm package.",
    ],
    whatIBuilt: [
      "A free web platform launched with 30 home-improvement calculators across concrete and masonry, decking, fencing, flooring, roofing, walls and drywall, insulation, painting, and landscaping.",
      "Dual-unit inputs supporting US feet-and-inches (ft-in) and metric measurements, dimension or total-area modes, and preset project sizes.",
      "Purchasable retail outputs—such as 80 lb vs. 60 lb concrete bag counts alongside ready-mix cubic yards, paint gallons with door and window deductions, and 20-ft rebar bar counts—paired with one-click print, copy, and share shopping lists.",
      "A zero-dependency open-source JavaScript library published on npm as buildcalcs (v0.1.1) containing concrete, paint, tile, drywall, flooring, mulch, roofing, and fence estimators.",
    ],
    decisions: [
      {
        title: "Standalone TypeScript estimator modules checked against maker data",
        detail:
          "Rather than embedding math inside React event handlers, every calculator's logic lives in pure TypeScript modules checked against manufacturer data sheets and published building standards (such as PS 20 and AWC DCA 6). That took longer upfront per tool, but made deterministic unit testing and extracting the zero-dependency npm package straightforward.",
      },
      {
        title: "Edge-delivered static pages on Cloudflare Pages + D1 with zero sign-up gate",
        detail:
          "Someone standing in a hardware store aisle will bounce from a slow login wall. Deploying static-first Next.js pages to Cloudflare Pages with lightweight Cloudflare D1 storage keeps interactions instantaneous while maintaining Lighthouse scores of 97 to 100.",
      },
      {
        title: "Retail packaging outputs instead of raw decimal volumes",
        detail:
          "Returning '2.72 cubic yards or 123 bags (80 lb)'—plus 60 lb bag alternatives—requires maintaining yield data per product category, but directly answers what the user needs to put on a cart or order from a truck.",
      },
    ],
    diagramType: "buildcalcs",
    quality: [
      "757 automated unit tests in Vitest covering estimator formulas, imperial/metric conversions, waste factors, and boundary inputs.",
      "96 end-to-end tests in Playwright verifying interactive calculator flows, shopping list outputs, and navigation across devices.",
      "Zero accessibility violations verified with axe (WCAG), keyboard-navigable controls, and clear form labels.",
      "Lighthouse scores of 97 to 100, strict Content Security Policy headers, and structured data markup across calculators.",
    ],
    results: [
      "Shipped and live at buildcalcs.app with free, no-account access across desktop and mobile.",
      "Published the open-source companion library buildcalcs (v0.1.1) on npm and GitHub with Node.js test runner coverage.",
      "Maintained 757 unit tests, 96 Playwright E2E tests, zero axe accessibility violations, and 97–100 Lighthouse performance.",
    ],
    whatsNext: [
      "Continuing to expand calculator coverage across remodeling trades while checking every new formula against manufacturer labels and building codes.",
      "Syncing additional verified estimators from the web platform into future releases of the open-source buildcalcs npm package.",
    ],
  },

  "schoolos-ai": {
    slug: "schoolos-ai",
    route: "/work/schoolos-ai/",
    index: "02",
    name: "SchoolOS AI",
    headline: "SchoolOS AI — School Management Platform",
    subtitle:
      "A multi-school management platform built for private schools in Pakistan—unifying PKR fees, biometric attendance, academics, family portals, and a trilingual AI assistant.",
    seoTitle: "SchoolOS AI Case Study — Abubaker Chughtai",
    seoDescription:
      "How I architected and built SchoolOS AI: multi-school SaaS in Next.js, TypeScript, and Supabase PostgreSQL with RLS, PKR challans, and an Urdu/English AI assistant.",
    ogImage: "https://abubakerchughtai.me/og/work-schoolos-ai.png",
    role: "Co-Founder & Technical Lead",
    year: "2026 — Present",
    timeline: "Aug 2026 — Present",
    status: "Pilot in preparation",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL (RLS)",
      "Vercel",
      "AI Assistant",
    ],
    outcomeOneLiner:
      "Multi-school platform with role-based access, PostgreSQL row-level security, automated tests, nightly backups, and an English/Urdu/Roman Urdu AI assistant, now preparing its first school pilot.",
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
        caption: "Responsive mobile view for school staff and families on phones.",
      },
    },
    problem: [
      "Private schools in Pakistan routinely run daily operations across paper attendance registers, disconnected Excel fee sheets, manual challan books, and separate WhatsApp threads.",
      "Because admissions, attendance, and fee ledgers live in separate places, principals cannot see today's attendance and pending PKR fee follow-ups together, accountants spend days reconciling balances, and parents lack a reliable view of their child's records.",
    ],
    whoItIsFor: [
      "Private schools in Pakistan, designed around six distinct roles that share the school day: owners, principals, accountants, teachers, parents, and students.",
      "Shaped directly by real school registration, BISE Lahore affiliation, admissions, and academy accounting workflows experienced across partner institutions in Lahore.",
    ],
    whatIBuilt: [
      "Core school operations in one workspace: admissions, attendance integrated with fingerprint biometric devices, timetable, class diary, fees and challans in PKR, expenses, exams and results, and school notices.",
      "Dedicated, role-scoped parent and student portals alongside a platform-level Super Admin console.",
      "The SchoolOS assistant: an AI helper for owners, principals, accountants, and teachers that answers operational questions in English, Urdu, and Roman Urdu from the school's own records.",
      "Multi-school data isolation on Supabase PostgreSQL using role-based access control, row-level security (RLS), automated testing, nightly backups, and error monitoring.",
    ],
    decisions: [
      {
        title: "Shared PostgreSQL cluster enforced by Row-Level Security (RLS)",
        detail:
          "Provisioning a separate database per school adds heavy migration and backup overhead for a small team. Instead, SchoolOS AI stores multi-school data in one PostgreSQL schema where tenant and role boundaries are enforced in Supabase Row-Level Security policies—guaranteeing isolation even if an application query omits a filter.",
      },
      {
        title: "Trilingual AI assistant (English, Urdu, Roman Urdu) grounded in live records",
        detail:
          "School staff in Lahore naturally mix English, Urdu script, and Roman Urdu when asking operational questions. Grounding the assistant strictly in scoped database queries with visible source attribution keeps financial and attendance answers verifiable rather than open-ended.",
      },
      {
        title: "PKR challans and hardware attendance built in from day one",
        detail:
          "Generic Western school software misses local realities like PKR fee challans and fingerprint attendance terminals. Designing the schema around Pakistani school workflows first avoided awkward workarounds before pilot onboarding.",
      },
    ],
    diagramType: "schoolos",
    quality: [
      "Database-level tenant and role isolation through PostgreSQL Row-Level Security (RLS) and role-based access control across all six school roles plus Super Admin.",
      "Automated test coverage, nightly database backups, and production error monitoring configured before onboarding live schools.",
      "Strict Content Security Policy (CSP) headers and accessible, mobile-ready interfaces across public and portal surfaces.",
    ],
    results: [
      "Co-founded SchoolOS AI and shipped the full multi-school platform and public product site at schoolosai.com.",
      "Integrated admissions, biometric attendance, timetable, diary, PKR fees/challans, expenses, results, notices, parent/student portals, Super Admin console, and the trilingual SchoolOS assistant.",
      "Currently preparing the platform's first school pilot in Pakistan.",
    ],
    whatsNext: [
      "Running the first private school pilot, migrating initial student and PKR fee records safely, and refining daily workflows directly with principals, accountants, and teachers.",
      "Expanding guided onboarding and automated regression checks as pilot feedback comes in.",
    ],
  },
};

export const caseStudyList = [caseStudies.buildcalcs, caseStudies["schoolos-ai"]];
