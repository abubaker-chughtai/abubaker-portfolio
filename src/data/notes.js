import { metrics } from "./metrics.js";

const bc = metrics.buildcalcs;

export const notes = [
  {
    slug: "how-tests-keep-48-calculators-honest",
    route: "/notes/how-tests-keep-48-calculators-honest/",
    index: "01",
    title: "How 1,100+ Tests Keep 48 Calculators Honest",
    seoTitle: "How 1,100+ Tests Keep 48 Calculators Honest",
    description:
      "How BuildCalcs locks every calculator, guide and diagram to one formula engine, so automated parity tests catch drift between pages before release.",
    published: "2026-12-14",
    publishedLabel: "Dec 14, 2026",
    readTime: "4 min read",
    ogImage: "https://abubakerchughtai.me/og/notes-how-tests-keep-48-calculators-honest.png",
    relatedStudy: {
      label: "Read the BuildCalcs case study",
      route: "/work/buildcalcs/",
      name: "BuildCalcs",
    },
    intro: [
      "A material calculator has one job: tell you how many bags, boards or boxes to buy. If it is wrong, someone makes a second trip to the hardware store, or wastes money on material they cannot return.",
      "On BuildCalcs, that number now shows up in many places at once: the calculator result, the quick answer at the top of the page, the worked example, the diagram, the guide that explains it and the common questions. The real risk is not one bad formula. It is two pages that quietly disagree.",
      "So I built the site around one rule: every number comes from one formula engine, and automated tests fail the moment any page says something different.",
    ],
    sections: [
      {
        heading: "One engine, many pages",
        paragraphs: [
          "Each calculator has its own TypeScript module with its own unit tests. Guides and quick answers do not type numbers by hand. They are generated from the same engine with the same default inputs.",
          "A guide-to-calculator parity test checks that every number in a guide matches what the calculator returns for the same inputs.",
        ],
      },
      {
        heading: "Shared facts are checked once, everywhere",
        paragraphs: [
          "Some facts are used by many calculators: 27 cubic feet in a cubic yard, how much an 80 lb or 60 lb bag of concrete yields, how much a ton of gravel covers.",
          "A cross-calculator consistency test checks that every calculator uses the same values. If the tile calculator and the grout calculator ever disagree on grout for the same floor, the build fails.",
        ],
      },
      {
        heading: "Default results are frozen",
        paragraphs: [
          "Every calculator's default result is saved in a baseline file. If a code change moves any default by even one unit, a test fails and names the calculator.",
          "When a formula really needs to change, the change is listed with its old and new value, so nothing else can drift with it.",
        ],
      },
      {
        heading: "A second, independent check",
        paragraphs: [
          `In the ${bc.formulaAuditDate} audit, every default scenario was recomputed from first principles in a separate script that did not import the app's code. All ${bc.calculators} matched the live result, the quick answer, the worked example, and the diagram labels. Since then, the automated suite has grown to ${bc.unitTestsFormatted} Vitest unit tests across ${bc.unitTestFiles} files and ${bc.e2eTests} Playwright end-to-end tests covering all ${bc.calculators} calculators and ${bc.guides} guides.`,
        ],
      },
      {
        heading: "Diagrams are tested too",
        paragraphs: [
          "Each calculator has a diagram drawn from the same numbers. An automated check measures every label with the real font to catch text that overflows its box, characters that would render as empty squares, repeated words and inconsistent borders.",
          "Each image URL carries a short content hash, so when a diagram changes, browsers and search engines load the new one instead of an old cached copy.",
        ],
      },
      {
        heading: "Bad input should never become a number",
        paragraphs: [
          "Edge-case tests feed every calculator zero, negative numbers, blanks and very large values, and switch units in the middle of typing. None of them may produce NaN, Infinity or a silent wrong answer. They must show a clear message instead.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "Tests are not only for code. On a content-heavy site, the most valuable tests protect the promises the content makes. The question is not \"does this function work?\" but \"does every page that shows this number still agree?\"",
        ],
      },
    ],
  },
  {
    slug: "keeping-every-schools-data-separate",
    route: "/notes/keeping-every-schools-data-separate/",
    index: "02",
    title: "Keeping Every School's Data Separate in SchoolOS AI",
    seoTitle: "Keeping Every School's Data Separate in SchoolOS AI",
    description:
      "How SchoolOS AI scopes each school's records inside one shared PostgreSQL database with RLS, role checks, and pilot-readiness safeguards.",
    published: "2026-12-14",
    publishedLabel: "Dec 14, 2026",
    readTime: "4 min read",
    ogImage: "https://abubakerchughtai.me/og/notes-keeping-every-schools-data-separate.png",
    relatedStudy: {
      label: "Read the SchoolOS AI case study",
      route: "/work/schoolos-ai/",
      name: "SchoolOS AI",
    },
    intro: [
      "SchoolOS AI runs many schools on one platform. A principal in one school must never see a student, a fee or an attendance record from another school, even by accident and even if there is a bug in a page.",
      "I am the Technical Lead, and this was the first rule we designed for, together with our Product Lead, Muhammad Aazib Shahbaz.",
    ],
    sections: [
      {
        heading: "Why one shared database",
        paragraphs: [
          "Giving every school its own database is simple to explain but hard to run: every update, backup and fix has to happen many times. We chose one shared PostgreSQL database on Supabase, and made the database itself enforce which school's data a user can reach.",
        ],
      },
      {
        heading: "Row-Level Security does the gatekeeping",
        paragraphs: [
          "PostgreSQL Row-Level Security (RLS) attaches rules to the data itself. A request only gets the rows that belong to the signed-in user's school, and only what that user's role is allowed to see.",
          "Because this check runs inside PostgreSQL for authenticated user queries, a missing filter in a UI query returns no cross-school rows. That safeguard still depends on keeping RLS enabled on every tenant table, writing accurate policies, and keeping privileged service-role server code tightly controlled.",
        ],
      },
      {
        heading: "Roles are part of the rule",
        paragraphs: [
          "Owners, principals, teachers, accountants, office admins, parents and students do different jobs, so they see different things. A teacher sees their own classes. A parent sees their own child. Platform staff work through a separate Super Admin console.",
          "Access is decided by role and school together, not by hiding buttons in the interface.",
        ],
      },
      {
        heading: "The assistant follows the same rules",
        paragraphs: [
          "The SchoolOS assistant answers in English, Urdu and Roman Urdu. It reads records for staff through the same access rules as the signed-in user, so it can only answer from data that user is already allowed to see, and it shows where its answer came from.",
        ],
      },
      {
        heading: "Habits that protect real schools",
        paragraphs: [
          "School offices often share one computer, so staff sessions end after 30 minutes without activity. Nightly encrypted backups run automatically. Errors are monitored in production.",
          "Before onboarding any pilot school, we tested the isolation rules directly against the database, not only through the screens.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "Security that lives only in the interface is easy to bypass with a missing filter. Enforcing tenant and role policies in PostgreSQL adds a much stronger database-level safeguard, provided every table has RLS enabled, service-role code stays tightly controlled, and isolation tests run whenever the schema changes.",
        ],
      },
    ],
  },
];

export const notesBySlug = Object.fromEntries(notes.map((n) => [n.slug, n]));
