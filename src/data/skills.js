import { metrics } from "./metrics.js";

const bc = metrics.buildcalcs;

export const skills = [
  {
    id: "frameworks",
    title: "Full-Stack Development",
    evidence: "Used to build BuildCalcs (live public product) and SchoolOS AI (pilot in preparation).",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "FastAPI"],
  },
  {
    id: "databases",
    title: "Data & Cloud",
    evidence: "Multi-school PostgreSQL Row-Level Security on Supabase, plus static/edge delivery on Cloudflare.",
    items: ["Supabase", "PostgreSQL", "Row-Level Security", "Cloudflare D1", "SQL & Normalization", "Vercel", "Cloudflare Pages"],
  },
  {
    id: "quality",
    title: "Quality, Performance & SEO",
    evidence: `BuildCalcs runs ${bc.unitTestsFormatted} Vitest unit tests and ${bc.e2eTests} Playwright E2E tests across ${bc.calculators} calculators and ${bc.guides} guides, with ${bc.axeViolations} axe violations, Mobile Lighthouse Performance ${bc.lighthouseMobilePerfRange}, and Accessibility, Best Practices, and SEO ${bc.lighthouseMobileOtherScore} (${bc.lighthouseAuditDate} audit).`,
    items: ["Vitest", "Playwright", "Accessibility (WCAG, axe)", "Lighthouse & Core Web Vitals", "Technical SEO", "Structured Data"],
  },
  {
    id: "professional",
    title: "Product, AI & Languages",
    evidence: "Product lead for SkyBizz Desktop and SkyBizz Cloud, plus AI features grounded in real business data.",
    items: ["Product Strategy & Discovery", "Workflow & Rules Design", "Requirements Engineering", "AI Assistants (Gemini, Claude)", "DistilBERT", "Python", "C++", "SQL"],
  },
];

export const marquee = [
  "Next.js",
  "TypeScript",
  "React",
  "Supabase",
  "PostgreSQL",
  "Cloudflare",
  "Vercel",
  "Playwright",
  "Vitest",
  "Product Strategy",
  "Technical SEO",
  "AI Assistants",
  "Python",
  "FastAPI",
];
