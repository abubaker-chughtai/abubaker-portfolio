import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BUILD_TIME = new Date().toISOString().replace(/\.\d{3}Z$/, "+00:00");
const DIST_DIR = path.resolve(__dirname, "../dist");
const METRICS = JSON.parse(
  await readFile(path.resolve(__dirname, "../src/data/metrics.json"), "utf8"),
);
const bc = METRICS.buildcalcs;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHeadMarkup(meta) {
  const preloadTag = meta.preloadImage
    ? `\n    <link rel="preload" as="image" href="${escapeHtml(meta.preloadImage.href)}" type="${escapeHtml(meta.preloadImage.type)}" fetchpriority="high" />`
    : "";

  const robotsTag = `\n    <meta name="robots" content="${escapeHtml(meta.robots || "index, follow, max-image-preview:large")}" />`;

  const socialAndCanonicalTags = meta.canonical
    ? `\n    <link rel="canonical" href="${escapeHtml(meta.canonical)}" />
    <link rel="alternate" hreflang="en" href="${escapeHtml(meta.canonical)}" />
    <link rel="alternate" hreflang="x-default" href="${escapeHtml(meta.canonical)}" />
    <meta property="og:title" content="${escapeHtml(meta.title)}" />
    <meta property="og:description" content="${escapeHtml(meta.description)}" />
    <meta property="og:type" content="${escapeHtml(meta.ogType)}" />
    <meta property="og:locale" content="en_PK" />
    <meta property="og:site_name" content="Abubaker Chughtai" />
    <meta property="og:url" content="${escapeHtml(meta.canonical)}" />
    <meta property="og:image" content="${escapeHtml(meta.ogImage)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(meta.ogAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />
    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />
    <meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(meta.ogAlt)}" />`
    : "";

  const jsonLdTag = meta.jsonLd
    ? `\n    <script type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`
    : "";

  return `<!--HEAD_START-->
    <title>${escapeHtml(meta.title)}</title>${robotsTag}
    <meta name="description" content="${escapeHtml(meta.description)}" />${preloadTag}${socialAndCanonicalTags}${jsonLdTag}
    <!--HEAD_END-->`;
}

const ROUTES = [
  {
    route: "/",
    outFile: path.join(DIST_DIR, "index.html"),
    meta: {
      title: "Abubaker Chughtai — Full-Stack Engineer & Product Builder",
      description:
        "Full-Stack Engineer & Product Builder in Lahore. Creator of BuildCalcs, Co-Founder & Technical Lead at SchoolOS AI, and Product Lead at SkyBizz.",
      canonical: "https://abubakerchughtai.me/",
      ogType: "website",
      ogImage: "https://abubakerchughtai.me/og/home.png",
      ogAlt: "Abubaker Chughtai — Full-Stack Engineer & Product Builder",
      preloadImage: { href: "/abubaker-profile.webp", type: "image/webp" },
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ProfilePage",
            "@id": "https://abubakerchughtai.me/#profile-page",
            url: "https://abubakerchughtai.me/",
            name: "Abubaker Chughtai — Full-Stack Engineer & Product Builder",
            description:
              "Full-Stack Engineer & Product Builder in Lahore. Creator of BuildCalcs, Co-Founder & Technical Lead at SchoolOS AI, and Product Lead at SkyBizz.",
            inLanguage: "en-PK",
            dateModified: BUILD_TIME,
            mainEntity: { "@id": "https://abubakerchughtai.me/#person" },
            isPartOf: { "@id": "https://abubakerchughtai.me/#website" },
          },
          {
            "@type": "WebSite",
            "@id": "https://abubakerchughtai.me/#website",
            url: "https://abubakerchughtai.me/",
            name: "Abubaker Chughtai",
            alternateName: "Hafiz Muhammad Abubakar Chughtai",
            inLanguage: "en-PK",
            publisher: { "@id": "https://abubakerchughtai.me/#person" },
          },
          {
            "@type": "Person",
            "@id": "https://abubakerchughtai.me/#person",
            name: "Abubaker Chughtai",
            alternateName: "Hafiz Muhammad Abubakar Chughtai",
            url: "https://abubakerchughtai.me/",
            image: {
              "@type": "ImageObject",
              url: "https://abubakerchughtai.me/abubaker-profile.webp",
              width: 1024,
              height: 1024,
            },
            jobTitle:
              "Full-Stack Engineer & Product Builder · Co-Founder & Technical Lead, SchoolOS AI · Co-Founder & Product Lead, SkyBizz Technologies",
            description:
              "Full-Stack Engineer & Product Builder in Lahore. Creator of BuildCalcs, Co-Founder & Technical Lead of SchoolOS AI, Co-Founder & Product Lead of SkyBizz Technologies, currently pursuing a BS in Software Engineering at UMT Lahore.",
            email: "mailto:mabubakerchughtai120@gmail.com",
            telephone: "+92-323-1011927",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Lahore",
              addressRegion: "Punjab",
              addressCountry: "PK",
            },
            affiliation: {
              "@type": "CollegeOrUniversity",
              name: "University of Management and Technology",
              alternateName: "UMT Lahore",
              url: "https://www.umt.edu.pk/",
              description: "Currently enrolled — BS Software Engineering (Oct 2024 – Present)",
            },
            worksFor: [
              {
                "@type": "Organization",
                name: "SchoolOS AI",
                url: "https://www.schoolosai.com",
              },
              {
                "@type": "Organization",
                name: "SkyBizz Technologies",
              },
            ],
            knowsAbout: [
              "Next.js",
              "TypeScript",
              "React",
              "Supabase",
              "PostgreSQL",
              "Row-Level Security",
              "Product Strategy",
              "ERP Workflow Design",
              "Cloudflare Pages",
              "Cloudflare D1",
              "Vitest",
              "Playwright",
              "Technical SEO",
            ],
            sameAs: [
              "https://www.linkedin.com/in/abubaker-chughtai-a386aa337",
              "https://github.com/abubaker-chughtai",
              "https://buildcalcs.app/author/abubaker-chughtai/",
              "https://www.npmjs.com/package/buildcalcs",
              "https://www.facebook.com/share/18eg42Yd5H/",
              "https://www.instagram.com/abubakerchughtai07",
            ],
          },
        ],
      },
    },
  },
  {
    route: "/work/schoolos-ai/",
    outFile: path.join(DIST_DIR, "work/schoolos-ai/index.html"),
    meta: {
      title: "SchoolOS AI Case Study — Abubaker Chughtai",
      description:
        "How I built SchoolOS AI: multi-school SaaS in Next.js, TypeScript, and Supabase PostgreSQL with RLS, PKR challans, and an Urdu/English AI assistant.",
      canonical: "https://abubakerchughtai.me/work/schoolos-ai/",
      ogType: "article",
      ogImage: "https://abubakerchughtai.me/og/work-schoolos-ai.png",
      ogAlt: "SchoolOS AI Case Study by Abubaker Chughtai",
      preloadImage: { href: "/images/work/schoolos-desktop.avif", type: "image/avif" },
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CreativeWork",
            "@id": "https://abubakerchughtai.me/work/schoolos-ai/#case-study",
            url: "https://abubakerchughtai.me/work/schoolos-ai/",
            name: "SchoolOS AI — School Management Platform (Case Study)",
            headline: "SchoolOS AI — School Management Platform",
            description:
              "Technical case study of SchoolOS AI: multi-school management platform for private schools in Pakistan built with Next.js, TypeScript, and Supabase PostgreSQL with Row-Level Security.",
            dateModified: BUILD_TIME,
            inLanguage: "en-PK",
            author: {
              "@type": "Person",
              "@id": "https://abubakerchughtai.me/#person",
              name: "Abubaker Chughtai",
              url: "https://abubakerchughtai.me/",
            },
            about: { "@id": "https://www.schoolosai.com/#software" },
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.schoolosai.com/#software",
            name: "SchoolOS AI",
            url: "https://www.schoolosai.com",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
              "Multi-school management platform for private schools in Pakistan covering admissions, attendance, PKR fee challans, portals, and an English, Urdu, and Roman Urdu AI assistant.",
            creator: [
              {
                "@type": "Person",
                name: "Abubaker Chughtai",
                url: "https://abubakerchughtai.me/",
              },
              {
                "@type": "Person",
                name: "Muhammad Aazib Shahbaz",
                url: "https://aazibshahbaz.me/",
              },
            ],
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://abubakerchughtai.me/work/schoolos-ai/#breadcrumb",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://abubakerchughtai.me/" },
              { "@type": "ListItem", position: 2, name: "Selected Work", item: "https://abubakerchughtai.me/#work" },
              { "@type": "ListItem", position: 3, name: "SchoolOS AI", item: "https://abubakerchughtai.me/work/schoolos-ai/" },
            ],
          },
        ],
      },
    },
  },
  {
    route: "/work/buildcalcs/",
    outFile: path.join(DIST_DIR, "work/buildcalcs/index.html"),
    meta: {
      title: "BuildCalcs Case Study — Abubaker Chughtai",
      description:
        `How I built BuildCalcs: ${bc.calculators} calculators & ${bc.guides} guides in Next.js and TypeScript with ${bc.unitTestsFormatted} unit tests and ${bc.e2eTests} E2E tests.`,
      canonical: "https://abubakerchughtai.me/work/buildcalcs/",
      ogType: "article",
      ogImage: "https://abubakerchughtai.me/og/work-buildcalcs.png",
      ogAlt: "BuildCalcs Case Study by Abubaker Chughtai",
      preloadImage: { href: "/images/work/buildcalcs-desktop.avif", type: "image/avif" },
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CreativeWork",
            "@id": "https://abubakerchughtai.me/work/buildcalcs/#case-study",
            url: "https://abubakerchughtai.me/work/buildcalcs/",
            name: "BuildCalcs — Free DIY Material Calculators (Case Study)",
            headline: "BuildCalcs — Free DIY Material Calculators",
            description:
              `Engineering case study of BuildCalcs: ${bc.calculators} home-improvement material calculators and ${bc.guides} guides built with Next.js, TypeScript, Cloudflare Pages and D1, ${bc.unitTestsFormatted} unit tests, and ${bc.e2eTests} Playwright tests.`,
            dateModified: BUILD_TIME,
            inLanguage: "en-PK",
            author: {
              "@type": "Person",
              "@id": "https://abubakerchughtai.me/#person",
              name: "Abubaker Chughtai",
              url: "https://abubakerchughtai.me/",
            },
            about: { "@id": "https://buildcalcs.app/#software" },
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://buildcalcs.app/#software",
            name: "BuildCalcs",
            url: "https://buildcalcs.app",
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Web",
            description:
              `Free website with ${bc.calculators} home-improvement calculators and ${bc.guides} guides with feet-and-inches input, metric mode, and printable shopping lists.`,
            author: {
              "@type": "Person",
              name: "Abubaker Chughtai",
              url: "https://abubakerchughtai.me/",
            },
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
          },
          {
            "@type": "SoftwareSourceCode",
            "@id": "https://abubakerchughtai.me/work/buildcalcs/#source-code",
            name: `${METRICS.buildcalcsNpm.packageName} (npm v${METRICS.buildcalcsNpm.version})`,
            codeRepository: "https://github.com/abubaker-chughtai/buildcalcs-js",
            url: "https://www.npmjs.com/package/buildcalcs",
            programmingLanguage: "JavaScript",
            author: { "@id": "https://abubakerchughtai.me/#person" },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://abubakerchughtai.me/work/buildcalcs/#breadcrumb",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://abubakerchughtai.me/" },
              { "@type": "ListItem", position: 2, name: "Selected Work", item: "https://abubakerchughtai.me/#work" },
              { "@type": "ListItem", position: 3, name: "BuildCalcs", item: "https://abubakerchughtai.me/work/buildcalcs/" },
            ],
          },
        ],
      },
    },
  },
  {
    route: "/work/skybizz/",
    outFile: path.join(DIST_DIR, "work/skybizz/index.html"),
    meta: {
      title: "SkyBizz Case Study — Abubaker Chughtai",
      description:
        "Product case study for SkyBizz Desktop and SkyBizz Cloud: Windows and cloud ERP for distributors, wholesalers, and retailers in Pakistan.",
      canonical: "https://abubakerchughtai.me/work/skybizz/",
      ogType: "article",
      ogImage: "https://abubakerchughtai.me/og/work-skybizz.png",
      ogAlt: "SkyBizz ERP Case Study by Abubaker Chughtai",
      preloadImage: { href: "/images/work/skybizz-desktop-dashboard.avif", type: "image/avif" },
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CreativeWork",
            "@id": "https://abubakerchughtai.me/work/skybizz/#case-study",
            url: "https://abubakerchughtai.me/work/skybizz/",
            name: "SkyBizz · ERP for trading businesses (Case Study)",
            headline: "SkyBizz · ERP for trading businesses",
            description:
              "Product case study covering SkyBizz Desktop (Windows ERP on sale with a one-time license and in use with multiple businesses) and SkyBizz Cloud (multi-business cloud ERP in development).",
            dateModified: BUILD_TIME,
            inLanguage: "en-PK",
            author: {
              "@type": "Person",
              "@id": "https://abubakerchughtai.me/#person",
              name: "Abubaker Chughtai",
              url: "https://abubakerchughtai.me/",
            },
            about: [
              { "@id": "https://abubakerchughtai.me/work/skybizz/#skybizz-desktop" },
              { "@id": "https://abubakerchughtai.me/work/skybizz/#skybizz-cloud" },
            ],
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://abubakerchughtai.me/work/skybizz/#skybizz-desktop",
            name: "SkyBizz Desktop",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Windows",
            description:
              "Windows ERP with a one-time license for trading businesses: sales, returns, GRN with barcode scanning, customer and supplier ledgers, weighted average inventory costing, expenses, petty cash, and PDF invoices.",
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://abubakerchughtai.me/work/skybizz/#skybizz-cloud",
            name: "SkyBizz Cloud",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
              "Multi-business cloud ERP in development for distributors, wholesalers, and retailers with PostgreSQL row-level security and role-based workflows.",
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://abubakerchughtai.me/work/skybizz/#breadcrumb",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://abubakerchughtai.me/" },
              { "@type": "ListItem", position: 2, name: "Selected Work", item: "https://abubakerchughtai.me/#work" },
              { "@type": "ListItem", position: 3, name: "SkyBizz", item: "https://abubakerchughtai.me/work/skybizz/" },
            ],
          },
        ],
      },
    },
  },
  {
    route: "/notes/",
    outFile: path.join(DIST_DIR, "notes/index.html"),
    meta: {
      title: "Engineering Notes — Abubaker Chughtai",
      description:
        "Engineering notes by Abubaker Chughtai on formula testing across BuildCalcs and multi-school PostgreSQL Row-Level Security isolation in SchoolOS AI.",
      canonical: "https://abubakerchughtai.me/notes/",
      ogType: "website",
      ogImage: "https://abubakerchughtai.me/og/notes.png",
      ogAlt: "Engineering Notes by Abubaker Chughtai",
      preloadImage: null,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            "@id": "https://abubakerchughtai.me/notes/#collection",
            url: "https://abubakerchughtai.me/notes/",
            name: "Engineering Notes — Abubaker Chughtai",
            description:
              "Technical notes on formula integrity across BuildCalcs and multi-school PostgreSQL Row-Level Security isolation in SchoolOS AI.",
            inLanguage: "en",
            author: {
              "@type": "Person",
              "@id": "https://abubakerchughtai.me/#person",
              name: "Abubaker Chughtai",
              url: "https://abubakerchughtai.me/",
            },
            hasPart: [
              {
                "@type": "Article",
                headline: "How 1,100+ Tests Keep 48 Calculators Honest",
                url: "https://abubakerchughtai.me/notes/how-tests-keep-48-calculators-honest/",
                datePublished: "2026-12-14",
              },
              {
                "@type": "Article",
                headline: "Keeping Every School's Data Separate in SchoolOS AI",
                url: "https://abubakerchughtai.me/notes/keeping-every-schools-data-separate/",
                datePublished: "2026-12-14",
              },
            ],
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://abubakerchughtai.me/notes/#breadcrumb",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://abubakerchughtai.me/" },
              { "@type": "ListItem", position: 2, name: "Engineering Notes", item: "https://abubakerchughtai.me/notes/" },
            ],
          },
        ],
      },
    },
  },
  {
    route: "/notes/how-tests-keep-48-calculators-honest/",
    outFile: path.join(DIST_DIR, "notes/how-tests-keep-48-calculators-honest/index.html"),
    meta: {
      title: "How 1,100+ Tests Keep 48 Calculators Honest",
      description:
        "How BuildCalcs locks every calculator, guide and diagram to one formula engine, so automated parity tests catch drift between pages before release.",
      canonical: "https://abubakerchughtai.me/notes/how-tests-keep-48-calculators-honest/",
      ogType: "article",
      ogImage: "https://abubakerchughtai.me/og/notes-how-tests-keep-48-calculators-honest.png",
      ogAlt: "How 1,100+ Tests Keep 48 Calculators Honest by Abubaker Chughtai",
      preloadImage: null,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "@id": "https://abubakerchughtai.me/notes/how-tests-keep-48-calculators-honest/#article",
            mainEntityOfPage: "https://abubakerchughtai.me/notes/how-tests-keep-48-calculators-honest/",
            url: "https://abubakerchughtai.me/notes/how-tests-keep-48-calculators-honest/",
            headline: "How 1,100+ Tests Keep 48 Calculators Honest",
            description:
              "How BuildCalcs locks every calculator, guide and diagram to one formula engine, so automated parity tests catch drift between pages before release.",
            image: "https://abubakerchughtai.me/og/notes-how-tests-keep-48-calculators-honest.png",
            datePublished: "2026-12-14",
            dateModified: "2026-12-17",
            inLanguage: "en",
            author: {
              "@type": "Person",
              "@id": "https://abubakerchughtai.me/#person",
              name: "Abubaker Chughtai",
              url: "https://abubakerchughtai.me/",
            },
            publisher: { "@id": "https://abubakerchughtai.me/#person" },
            about: { "@id": "https://buildcalcs.app/#software" },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://abubakerchughtai.me/notes/how-tests-keep-48-calculators-honest/#breadcrumb",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://abubakerchughtai.me/" },
              { "@type": "ListItem", position: 2, name: "Engineering Notes", item: "https://abubakerchughtai.me/notes/" },
              { "@type": "ListItem", position: 3, name: "How 1,100+ Tests Keep 48 Calculators Honest", item: "https://abubakerchughtai.me/notes/how-tests-keep-48-calculators-honest/" },
            ],
          },
        ],
      },
    },
  },
  {
    route: "/notes/keeping-every-schools-data-separate/",
    outFile: path.join(DIST_DIR, "notes/keeping-every-schools-data-separate/index.html"),
    meta: {
      title: "Keeping Every School's Data Separate in SchoolOS AI",
      description:
        "How SchoolOS AI scopes each school's records inside one shared PostgreSQL database with RLS, role checks, and pilot-readiness safeguards.",
      canonical: "https://abubakerchughtai.me/notes/keeping-every-schools-data-separate/",
      ogType: "article",
      ogImage: "https://abubakerchughtai.me/og/notes-keeping-every-schools-data-separate.png",
      ogAlt: "Keeping Every School's Data Separate in SchoolOS AI by Abubaker Chughtai",
      preloadImage: null,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "@id": "https://abubakerchughtai.me/notes/keeping-every-schools-data-separate/#article",
            mainEntityOfPage: "https://abubakerchughtai.me/notes/keeping-every-schools-data-separate/",
            url: "https://abubakerchughtai.me/notes/keeping-every-schools-data-separate/",
            headline: "Keeping Every School's Data Separate in SchoolOS AI",
            description:
              "How SchoolOS AI scopes each school's records inside one shared PostgreSQL database with RLS, role checks, and pilot-readiness safeguards.",
            image: "https://abubakerchughtai.me/og/notes-keeping-every-schools-data-separate.png",
            datePublished: "2026-12-14",
            dateModified: "2026-12-17",
            inLanguage: "en",
            author: {
              "@type": "Person",
              "@id": "https://abubakerchughtai.me/#person",
              name: "Abubaker Chughtai",
              url: "https://abubakerchughtai.me/",
            },
            publisher: { "@id": "https://abubakerchughtai.me/#person" },
            about: { "@id": "https://www.schoolosai.com/#software" },
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://abubakerchughtai.me/notes/keeping-every-schools-data-separate/#breadcrumb",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://abubakerchughtai.me/" },
              { "@type": "ListItem", position: 2, name: "Engineering Notes", item: "https://abubakerchughtai.me/notes/" },
              { "@type": "ListItem", position: 3, name: "Keeping Every School's Data Separate in SchoolOS AI", item: "https://abubakerchughtai.me/notes/keeping-every-schools-data-separate/" },
            ],
          },
        ],
      },
    },
  },
  {
    route: "/404/",
    outFile: path.join(DIST_DIR, "404.html"),
    meta: {
      title: "Page Not Found — Abubaker Chughtai",
      description:
        "The page you requested could not be found on Abubaker Chughtai's developer portfolio.",
      robots: "noindex",
      canonical: null,
      preloadImage: null,
      jsonLd: null,
    },
  },
];

const server = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
});

try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  const baseTemplate = await readFile(path.join(DIST_DIR, "index.html"), "utf8");

  if (!baseTemplate.includes('<div id="root"></div>')) {
    throw new Error('Prerender target <div id="root"></div> was not found in dist/index.html');
  }

  const headBlockRegex = /<!--HEAD_START-->[\s\S]*?<!--HEAD_END-->/;
  if (!headBlockRegex.test(baseTemplate)) {
    throw new Error("HEAD_START / HEAD_END markers were not found in dist/index.html");
  }

  for (const item of ROUTES) {
    const appHtml = renderToString(createElement(App, { initialPath: item.route }));
    const headHtml = buildHeadMarkup(item.meta);

    const finalHtml = baseTemplate
      .replace(headBlockRegex, headHtml)
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    await mkdir(path.dirname(item.outFile), { recursive: true });
    await writeFile(item.outFile, finalHtml, "utf8");
    console.log(`Prerendered ${item.route} -> ${path.relative(DIST_DIR, item.outFile)}`);
  }
} finally {
  await server.close();
}
